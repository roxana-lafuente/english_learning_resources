"""
Public A/B experiment endpoints.

POST /api/v1/experiments/assign  -- deterministic variant assignment
POST /api/v1/experiments/event   -- track a conversion event

Both endpoints are intentionally graceful: they never return 4xx/5xx for
business-logic reasons (unknown slug, stopped experiment, etc.) so callers
can fire-and-forget without try/catch.
"""

import hashlib
from typing import Optional

from fastapi import APIRouter, Depends
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy import exc as sa_exc
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.experiment import (
    Experiment,
    ExperimentAssignment,
    ExperimentEvent,
    ExperimentStatus,
    ExperimentUserContext,
    ExperimentVariant,
)
from app.models.user import User

router = APIRouter(prefix="/api/v1/experiments", tags=["experiments"])

# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------


class AssignRequest(BaseModel):
    experiment_slug: str
    anon_id: Optional[str] = None


class AssignResponse(BaseModel):
    variant_name: str


class EventRequest(BaseModel):
    experiment_slug: str
    event_type: str
    anon_id: Optional[str] = None


class GlobalEventRequest(BaseModel):
    event_type: str
    anon_id: Optional[str] = None


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

_FALLBACK_CONTROL = AssignResponse(variant_name="control")


def _pick_variant(
    variants: list[ExperimentVariant],
    identity: str,
    experiment_id: str,
) -> ExperimentVariant:
    """Deterministically pick a variant using MD5 hash bucketing."""
    total_weight = sum(v.weight for v in variants)
    if total_weight == 0:
        return _control_variant(variants) or variants[0]
    hex_digest = hashlib.md5(f"{experiment_id}:{identity}".encode()).hexdigest()
    bucket = int(hex_digest, 16) % total_weight
    accumulated = 0
    for variant in variants:
        accumulated += variant.weight
        if bucket < accumulated:
            return variant
    # Should never reach here; return last variant as safety net.
    return variants[-1]


def _control_variant(
    variants: list[ExperimentVariant],
) -> Optional[ExperimentVariant]:
    for v in variants:
        if v.is_control:
            return v
    # Fall back to first variant if none is marked as control.
    return variants[0] if variants else None


def _winner_variant(
    variants: list[ExperimentVariant],
) -> Optional[ExperimentVariant]:
    for v in variants:
        if v.is_winner:
            return v
    return None


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------


@router.post("/assign", response_model=AssignResponse)
def assign_variant(
    body: AssignRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> AssignResponse:
    """Return the variant name for the given experiment and identity.

    Returns 200 with variant_name="control" on any business-logic failure
    (unknown slug, no variants, etc.) so callers never need to handle errors.
    """
    experiment = (
        db.query(Experiment).filter(Experiment.slug == body.experiment_slug).first()
    )
    if experiment is None:
        return _FALLBACK_CONTROL

    variants: list[ExperimentVariant] = list(experiment.variants)
    if not variants:
        return _FALLBACK_CONTROL

    # Context gate: return control silently when the user's identity does not
    # match the experiment's intended audience.
    if (
        experiment.user_context == ExperimentUserContext.LOGGED_IN
        and current_user is None
    ):
        return _FALLBACK_CONTROL
    if (
        experiment.user_context == ExperimentUserContext.LOGGED_OUT
        and current_user is not None
    ):
        return _FALLBACK_CONTROL

    # Stopped experiments always return control.
    if experiment.status == ExperimentStatus.STOPPED:
        v = _control_variant(variants)
        return AssignResponse(variant_name=v.name if v else "control")

    # Winner-picked experiments always return the winner.
    if experiment.status == ExperimentStatus.WINNER_PICKED:
        v = _winner_variant(variants)
        return AssignResponse(variant_name=v.name if v else "control")

    # Resolve identity string: prefer authenticated user_id, fall back to anon_id.
    user_id = current_user.id if current_user else None
    anon_id = body.anon_id
    if user_id is None and anon_id is None:
        return _FALLBACK_CONTROL
    identity: str = str(user_id) if user_id else anon_id  # type: ignore[assignment]

    # Check for an existing assignment (idempotency).
    existing: Optional[ExperimentAssignment] = None
    if user_id is not None:
        existing = (
            db.query(ExperimentAssignment)
            .filter(
                ExperimentAssignment.experiment_id == experiment.id,
                ExperimentAssignment.user_id == user_id,
            )
            .first()
        )
    if existing is None and anon_id is not None:
        existing = (
            db.query(ExperimentAssignment)
            .filter(
                ExperimentAssignment.experiment_id == experiment.id,
                ExperimentAssignment.anon_id == anon_id,
            )
            .first()
        )

    if existing is not None:
        return AssignResponse(variant_name=existing.variant.name)

    # New assignment: deterministic hash bucketing.
    chosen = _pick_variant(variants, identity, str(experiment.id))
    assignment = ExperimentAssignment(
        experiment_id=experiment.id,
        variant_id=chosen.id,
        user_id=user_id,
        anon_id=anon_id,
    )
    db.add(assignment)
    try:
        db.commit()
    except sa_exc.IntegrityError:
        db.rollback()
        # Concurrent insert won the race; fetch the row that was committed.
        if user_id is not None:
            existing = (
                db.query(ExperimentAssignment)
                .filter(
                    ExperimentAssignment.experiment_id == experiment.id,
                    ExperimentAssignment.user_id == user_id,
                )
                .first()
            )
        else:
            existing = (
                db.query(ExperimentAssignment)
                .filter(
                    ExperimentAssignment.experiment_id == experiment.id,
                    ExperimentAssignment.anon_id == anon_id,
                )
                .first()
            )
        if existing is not None:
            return AssignResponse(variant_name=existing.variant.name)
        return AssignResponse(variant_name=chosen.name)

    return AssignResponse(variant_name=chosen.name)


@router.post("/event", status_code=204)
def track_event(
    body: EventRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> Response:
    """Record a conversion event.

    Always returns 204, even for unknown experiment slugs, so callers
    can fire-and-forget without try/catch.
    """
    experiment = (
        db.query(Experiment).filter(Experiment.slug == body.experiment_slug).first()
    )
    if experiment is None:
        return Response(status_code=204)

    user_id = current_user.id if current_user else None
    anon_id = body.anon_id

    # Resolve the variant from an existing assignment if present.
    variant_id = None
    if user_id is not None:
        assignment = (
            db.query(ExperimentAssignment)
            .filter(
                ExperimentAssignment.experiment_id == experiment.id,
                ExperimentAssignment.user_id == user_id,
            )
            .first()
        )
        if assignment:
            variant_id = assignment.variant_id
    if variant_id is None and anon_id is not None:
        assignment = (
            db.query(ExperimentAssignment)
            .filter(
                ExperimentAssignment.experiment_id == experiment.id,
                ExperimentAssignment.anon_id == anon_id,
            )
            .first()
        )
        if assignment:
            variant_id = assignment.variant_id

    # No prior assignment: skip the event to avoid misattribution.
    if variant_id is None:
        return Response(status_code=204)

    event = ExperimentEvent(
        experiment_id=experiment.id,
        variant_id=variant_id,
        user_id=user_id,
        anon_id=anon_id,
        event_type=body.event_type,
    )
    db.add(event)
    db.commit()

    return Response(status_code=204)


@router.post("/track", status_code=204)
def track_global_event(
    body: GlobalEventRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> Response:
    """Record an event against every experiment the identity is enrolled in.

    The caller does not need to know which experiments are running — the
    backend finds all assignments for this user/anon_id and records the
    event for each. Always returns 204 so callers can fire-and-forget.
    """
    user_id = current_user.id if current_user else None
    anon_id = body.anon_id

    if user_id is None and anon_id is None:
        return Response(status_code=204)

    assignments: list[ExperimentAssignment] = []
    if user_id is not None:
        assignments = (
            db.query(ExperimentAssignment)
            .filter(ExperimentAssignment.user_id == user_id)
            .all()
        )
    if not assignments and anon_id is not None:
        assignments = (
            db.query(ExperimentAssignment)
            .filter(ExperimentAssignment.anon_id == anon_id)
            .all()
        )

    for assignment in assignments:
        db.add(
            ExperimentEvent(
                experiment_id=assignment.experiment_id,
                variant_id=assignment.variant_id,
                user_id=user_id,
                anon_id=anon_id,
                event_type=body.event_type,
            )
        )

    if assignments:
        db.commit()

    return Response(status_code=204)
