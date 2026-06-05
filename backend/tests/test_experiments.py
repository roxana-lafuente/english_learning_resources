"""
Tests for A/B experiment endpoints.

Covers:
- POST /api/v1/experiments/assign
  - idempotency (same anon_id always returns same variant)
  - stopped experiment always returns control
  - winner_picked experiment always returns the winner
  - unknown slug returns 200 with variant_name="control"
- POST /api/v1/experiments/event
  - unknown slug returns 204 (no error)
  - repeat event calls do not raise errors
- GET  /api/v1/admin/experiments -- stats
- POST /api/v1/admin/experiments -- create
- PATCH /api/v1/admin/experiments/{slug} -- pick winner
"""

import uuid
from typing import Generator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_admin_user, get_current_user, get_optional_user
from app.main import app
from app.models.experiment import (
    Experiment,
    ExperimentAssignment,
    ExperimentEvent,
    ExperimentStatus,
    ExperimentUserContext,
    ExperimentVariant,
)
from app.models.user import SubscriptionStatus, User

# ---------------------------------------------------------------------------
# Fixtures
# ---------------------------------------------------------------------------


@pytest.fixture
def admin_user(db: Session) -> User:
    u = User(
        id=uuid.uuid4(),
        email="admin-exp@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
        is_admin=True,
    )
    db.add(u)
    db.flush()
    return u


@pytest.fixture
def admin_client(db: Session, admin_user: User) -> Generator[TestClient, None, None]:
    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_current_user() -> User:
        return admin_user

    def override_get_admin_user() -> User:
        return admin_user

    def override_get_optional_user() -> None:
        return None

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user] = override_get_current_user
    app.dependency_overrides[get_admin_user] = override_get_admin_user
    app.dependency_overrides[get_optional_user] = override_get_optional_user
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture
def experiment(db: Session) -> Experiment:
    """A running experiment with control + variant_a at 50/50."""
    exp = Experiment(
        slug="test-exp-running",
        name="Running Experiment",
        status=ExperimentStatus.RUNNING,
    )
    db.add(exp)
    db.flush()
    control = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=50,
    )
    variant_a = ExperimentVariant(
        experiment_id=exp.id,
        name="variant_a",
        is_control=False,
        weight=50,
    )
    db.add(control)
    db.add(variant_a)
    db.flush()
    return exp


@pytest.fixture
def stopped_experiment(db: Session) -> Experiment:
    exp = Experiment(
        slug="test-exp-stopped",
        name="Stopped Experiment",
        status=ExperimentStatus.STOPPED,
    )
    db.add(exp)
    db.flush()
    control = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=50,
    )
    variant_a = ExperimentVariant(
        experiment_id=exp.id,
        name="variant_a",
        is_control=False,
        weight=50,
    )
    db.add(control)
    db.add(variant_a)
    db.flush()
    return exp


@pytest.fixture
def winner_experiment(db: Session) -> Experiment:
    exp = Experiment(
        slug="test-exp-winner",
        name="Winner Experiment",
        status=ExperimentStatus.WINNER_PICKED,
    )
    db.add(exp)
    db.flush()
    control = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=50,
    )
    winner = ExperimentVariant(
        experiment_id=exp.id,
        name="variant_a",
        is_control=False,
        is_winner=True,
        weight=50,
    )
    db.add(control)
    db.add(winner)
    db.flush()
    return exp


# ---------------------------------------------------------------------------
# Assign endpoint
# ---------------------------------------------------------------------------


def test_assign_same_anon_id_returns_same_variant(
    client: TestClient, experiment: Experiment
) -> None:
    """Idempotency: same anon_id always yields the same variant_name."""
    anon_id = "anon-idempotency-test"
    r1 = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": experiment.slug, "anon_id": anon_id},
    )
    r2 = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": experiment.slug, "anon_id": anon_id},
    )
    assert r1.status_code == 200
    assert r2.status_code == 200
    assert r1.json()["variant_name"] == r2.json()["variant_name"]
    assert r1.json()["variant_name"] in {"control", "variant_a"}


def test_assign_stopped_experiment_returns_control(
    client: TestClient, stopped_experiment: Experiment
) -> None:
    """Stopped experiments always return the control variant."""
    r = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": stopped_experiment.slug, "anon_id": "any-anon"},
    )
    assert r.status_code == 200
    assert r.json()["variant_name"] == "control"


def test_assign_winner_picked_returns_winner(
    client: TestClient, winner_experiment: Experiment
) -> None:
    """winner_picked experiments always return the winning variant."""
    r = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": winner_experiment.slug, "anon_id": "any-anon"},
    )
    assert r.status_code == 200
    assert r.json()["variant_name"] == "variant_a"


def test_assign_unknown_slug_returns_control(client: TestClient) -> None:
    """Unknown experiment slug must return 200 with variant_name='control'."""
    r = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": "does-not-exist", "anon_id": "any-anon"},
    )
    assert r.status_code == 200
    assert r.json()["variant_name"] == "control"


def test_assign_no_identity_returns_control(
    client: TestClient, experiment: Experiment
) -> None:
    """When neither user nor anon_id is provided, return control gracefully."""
    r = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": experiment.slug},
    )
    assert r.status_code == 200
    assert r.json()["variant_name"] == "control"


# ---------------------------------------------------------------------------
# Event endpoint
# ---------------------------------------------------------------------------


def test_event_unknown_slug_returns_204(client: TestClient) -> None:
    """Unknown slug must silently return 204."""
    r = client.post(
        "/api/v1/experiments/event",
        json={
            "experiment_slug": "ghost-experiment",
            "event_type": "signup",
            "anon_id": "anon-abc",
        },
    )
    assert r.status_code == 204


def test_event_repeat_calls_no_error(
    client: TestClient, experiment: Experiment
) -> None:
    """Repeat event calls must not error out."""
    payload = {
        "experiment_slug": experiment.slug,
        "event_type": "click",
        "anon_id": "repeat-anon",
    }
    r1 = client.post("/api/v1/experiments/event", json=payload)
    r2 = client.post("/api/v1/experiments/event", json=payload)
    assert r1.status_code == 204
    assert r2.status_code == 204


# ---------------------------------------------------------------------------
# Admin endpoints
# ---------------------------------------------------------------------------


def test_admin_create_experiment(admin_client: TestClient) -> None:
    """POST /admin/experiments creates an experiment with variants."""
    r = admin_client.post(
        "/api/v1/admin/experiments",
        json={
            "slug": "admin-create-test",
            "name": "Admin Create Test",
            "variants": [
                {"name": "control", "is_control": True, "weight": 50},
                {"name": "variant_a", "is_control": False, "weight": 50},
            ],
        },
    )
    assert r.status_code == 201
    data = r.json()
    assert data["slug"] == "admin-create-test"
    assert data["status"] == "stopped"
    assert len(data["variants"]) == 2
    names = {v["variant_name"] for v in data["variants"]}
    assert names == {"control", "variant_a"}


def test_create_experiment_full_response_shape(admin_client: TestClient) -> None:
    """POST /admin/experiments returns all fields the frontend ExperimentItem type expects.

    This test mirrors the exact payload the Nomad create-form sends and asserts
    every field the frontend destructures, so a backend schema change that breaks
    the UI will be caught here first.
    """
    r = admin_client.post(
        "/api/v1/admin/experiments",
        json={
            "slug": "shape-test-exp",
            "name": "Shape Test Experiment",
            "primary_metric": "lesson_complete",
            "user_context": "logged_in",
            "variants": [
                {"name": "control", "is_control": True, "weight": 60},
                {"name": "variant_a", "is_control": False, "weight": 40},
            ],
        },
    )
    assert r.status_code == 201
    data = r.json()

    # Top-level fields required by ExperimentItem type on the frontend
    assert isinstance(data["id"], str) and data["id"]
    assert data["slug"] == "shape-test-exp"
    assert data["name"] == "Shape Test Experiment"
    assert data["status"] == "stopped"
    assert isinstance(data["created_at"], str) and data["created_at"]
    assert data["primary_metric"] == "lesson_complete"
    assert data["user_context"] == "logged_in"

    # Variant sub-fields required by VariantStats type on the frontend
    assert len(data["variants"]) == 2
    for v in data["variants"]:
        assert isinstance(v["variant_id"], str) and v["variant_id"]
        assert isinstance(v["variant_name"], str) and v["variant_name"]
        assert isinstance(v["is_control"], bool)
        assert isinstance(v["is_winner"], bool)
        assert isinstance(v["weight"], int)
        assert isinstance(v["assignment_count"], int)
        assert isinstance(v["event_counts"], dict)
        assert isinstance(v["conversion_rate"], float)

    # Spot-check values for the two variants
    by_name = {v["variant_name"]: v for v in data["variants"]}
    assert by_name["control"]["is_control"] is True
    assert by_name["control"]["weight"] == 60
    assert by_name["variant_a"]["is_control"] is False
    assert by_name["variant_a"]["weight"] == 40
    assert all(v["is_winner"] is False for v in data["variants"])
    assert all(v["assignment_count"] == 0 for v in data["variants"])
    assert all(v["event_counts"] == {} for v in data["variants"])
    assert all(v["conversion_rate"] == 0.0 for v in data["variants"])


def test_start_and_stop_experiment(admin_client: TestClient) -> None:
    """Experiments are created stopped; Start sets running; Stop sets stopped again."""
    r = admin_client.post(
        "/api/v1/admin/experiments",
        json={
            "slug": "start-stop-test",
            "name": "Start Stop Test",
            "variants": [
                {"name": "control", "is_control": True, "weight": 50},
                {"name": "variant_a", "is_control": False, "weight": 50},
            ],
        },
    )
    assert r.status_code == 201
    assert r.json()["status"] == "stopped"

    # Start it
    r = admin_client.patch(
        "/api/v1/admin/experiments/start-stop-test",
        json={"status": "running"},
    )
    assert r.status_code == 200
    assert r.json()["status"] == "running"

    # Stop it again
    r = admin_client.patch(
        "/api/v1/admin/experiments/start-stop-test",
        json={"status": "stopped"},
    )
    assert r.status_code == 200
    assert r.json()["status"] == "stopped"


def test_create_experiment_duplicate_slug_returns_409(
    admin_client: TestClient,
) -> None:
    """Creating two experiments with the same slug returns 409 on the second."""
    payload = {
        "slug": "dup-slug-test",
        "name": "Duplicate Slug Test",
        "variants": [
            {"name": "control", "is_control": True, "weight": 50},
            {"name": "variant_a", "is_control": False, "weight": 50},
        ],
    }
    r1 = admin_client.post("/api/v1/admin/experiments", json=payload)
    assert r1.status_code == 201

    r2 = admin_client.post("/api/v1/admin/experiments", json=payload)
    assert r2.status_code == 409
    assert r2.json()["detail"] == "Slug already in use"


def test_admin_list_experiments_stats(
    admin_client: TestClient,
    db: Session,
    experiment: Experiment,
) -> None:
    """GET /admin/experiments returns correct assignment and event counts."""
    # Seed an assignment and an event on the first variant.
    variant = experiment.variants[0]
    assignment = ExperimentAssignment(
        experiment_id=experiment.id,
        variant_id=variant.id,
        anon_id="stats-anon",
    )
    db.add(assignment)
    event = ExperimentEvent(
        experiment_id=experiment.id,
        variant_id=variant.id,
        anon_id="stats-anon",
        event_type="signup",
    )
    db.add(event)
    db.flush()

    r = admin_client.get("/api/v1/admin/experiments")
    assert r.status_code == 200
    experiments = r.json()
    found = next(e for e in experiments if e["slug"] == experiment.slug)
    variant_stat = next(
        v for v in found["variants"] if v["variant_id"] == str(variant.id)
    )
    assert variant_stat["assignment_count"] == 1
    assert variant_stat["event_counts"].get("signup") == 1
    assert variant_stat["conversion_rate"] == 1.0


def test_admin_patch_pick_winner(
    admin_client: TestClient, db: Session, experiment: Experiment
) -> None:
    """PATCH /admin/experiments/{slug} sets winner and status=winner_picked."""
    # Identify the non-control variant.
    winner_variant = next(v for v in experiment.variants if not v.is_control)

    r = admin_client.patch(
        f"/api/v1/admin/experiments/{experiment.slug}",
        json={"winner_variant_id": str(winner_variant.id)},
    )
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "winner_picked"

    winning = next(v for v in data["variants"] if v["is_winner"])
    assert winning["variant_id"] == str(winner_variant.id)

    non_winners = [v for v in data["variants"] if not v["is_winner"]]
    assert all(not v["is_winner"] for v in non_winners)


def test_admin_patch_not_found(admin_client: TestClient) -> None:
    """PATCH on unknown slug returns 404."""
    r = admin_client.patch(
        "/api/v1/admin/experiments/no-such-slug",
        json={"status": "stopped"},
    )
    assert r.status_code == 404


def test_admin_endpoints_require_admin(client: TestClient) -> None:
    """Non-admin client is rejected with 403 on admin experiment endpoints."""
    r = client.get("/api/v1/admin/experiments")
    assert r.status_code == 403


def test_create_experiment_with_primary_metric(admin_client: TestClient) -> None:
    """POST /admin/experiments with primary_metric returns it in the response."""
    r = admin_client.post(
        "/api/v1/admin/experiments",
        json={
            "slug": "pm-create-test",
            "name": "Primary Metric Create Test",
            "primary_metric": "signup",
            "variants": [
                {"name": "control", "is_control": True, "weight": 50},
                {"name": "variant_a", "is_control": False, "weight": 50},
            ],
        },
    )
    assert r.status_code == 201
    data = r.json()
    assert data["primary_metric"] == "signup"


def test_conversion_rate_uses_primary_metric(
    admin_client: TestClient,
    db: Session,
) -> None:
    """When primary_metric is set, conversion_rate uses only that event type."""
    exp = Experiment(
        slug="pm-rate-test",
        name="PM Rate Test",
        status=ExperimentStatus.RUNNING,
        primary_metric="signup",
    )
    db.add(exp)
    db.flush()
    variant = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=100,
    )
    db.add(variant)
    db.flush()

    assignment = ExperimentAssignment(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="pm-anon-1",
    )
    db.add(assignment)
    signup_event = ExperimentEvent(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="pm-anon-1",
        event_type="signup",
    )
    db.add(signup_event)
    pageview_event = ExperimentEvent(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="pm-anon-1",
        event_type="pageview",
    )
    db.add(pageview_event)
    db.flush()

    r = admin_client.get("/api/v1/admin/experiments")
    assert r.status_code == 200
    experiments = r.json()
    found = next(e for e in experiments if e["slug"] == exp.slug)
    assert found["primary_metric"] == "signup"
    variant_stat = next(
        v for v in found["variants"] if v["variant_id"] == str(variant.id)
    )
    assert variant_stat["assignment_count"] == 1
    # Only the signup event counts; pageview is excluded.
    assert variant_stat["conversion_rate"] == 1.0


def test_conversion_rate_fallback_without_primary_metric(
    admin_client: TestClient,
    db: Session,
) -> None:
    """When primary_metric is None, conversion_rate uses total events."""
    exp = Experiment(
        slug="pm-fallback-test",
        name="PM Fallback Test",
        status=ExperimentStatus.RUNNING,
    )
    db.add(exp)
    db.flush()
    variant = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=100,
    )
    db.add(variant)
    db.flush()

    assignment = ExperimentAssignment(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="fallback-anon-1",
    )
    db.add(assignment)
    event1 = ExperimentEvent(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="fallback-anon-1",
        event_type="signup",
    )
    db.add(event1)
    event2 = ExperimentEvent(
        experiment_id=exp.id,
        variant_id=variant.id,
        anon_id="fallback-anon-1",
        event_type="pageview",
    )
    db.add(event2)
    db.flush()

    r = admin_client.get("/api/v1/admin/experiments")
    assert r.status_code == 200
    experiments = r.json()
    found = next(e for e in experiments if e["slug"] == exp.slug)
    assert found["primary_metric"] is None
    variant_stat = next(
        v for v in found["variants"] if v["variant_id"] == str(variant.id)
    )
    assert variant_stat["assignment_count"] == 1
    # Both events count; total_events = 2.
    assert variant_stat["conversion_rate"] == 2.0


def test_assign_authenticated_user_is_idempotent(
    db: Session, experiment: Experiment
) -> None:
    """Authenticated user always gets the same variant; only one assignment row is created."""
    user_id = uuid.uuid4()
    mock_user = User(
        id=user_id,
        email="auth-user-exp@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
        is_admin=False,
    )
    db.add(mock_user)
    db.flush()

    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_optional_user() -> User:
        return mock_user

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_optional_user] = override_get_optional_user

    try:
        with TestClient(app) as c:
            r1 = c.post(
                "/api/v1/experiments/assign",
                json={"experiment_slug": experiment.slug},
            )
            r2 = c.post(
                "/api/v1/experiments/assign",
                json={"experiment_slug": experiment.slug},
            )
    finally:
        app.dependency_overrides.clear()

    assert r1.status_code == 200
    assert r2.status_code == 200
    assert r1.json()["variant_name"] == r2.json()["variant_name"]
    assert r1.json()["variant_name"] in {"control", "variant_a"}

    assignment_count = (
        db.query(ExperimentAssignment)
        .filter(
            ExperimentAssignment.experiment_id == experiment.id,
            ExperimentAssignment.user_id == user_id,
        )
        .count()
    )
    assert assignment_count == 1


# ---------------------------------------------------------------------------
# user_context gate
# ---------------------------------------------------------------------------


@pytest.fixture
def logged_out_experiment(db: Session) -> Experiment:
    """A running experiment restricted to logged-out (anonymous) users."""
    exp = Experiment(
        slug="test-exp-logged-out",
        name="Logged-out Experiment",
        status=ExperimentStatus.RUNNING,
        user_context=ExperimentUserContext.LOGGED_OUT,
    )
    db.add(exp)
    db.flush()
    control = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=50,
    )
    variant_a = ExperimentVariant(
        experiment_id=exp.id,
        name="variant_a",
        is_control=False,
        weight=50,
    )
    db.add(control)
    db.add(variant_a)
    db.flush()
    return exp


@pytest.fixture
def logged_in_experiment(db: Session) -> Experiment:
    """A running experiment restricted to authenticated users."""
    exp = Experiment(
        slug="test-exp-logged-in",
        name="Logged-in Experiment",
        status=ExperimentStatus.RUNNING,
        user_context=ExperimentUserContext.LOGGED_IN,
    )
    db.add(exp)
    db.flush()
    control = ExperimentVariant(
        experiment_id=exp.id,
        name="control",
        is_control=True,
        weight=50,
    )
    variant_a = ExperimentVariant(
        experiment_id=exp.id,
        name="variant_a",
        is_control=False,
        weight=50,
    )
    db.add(control)
    db.add(variant_a)
    db.flush()
    return exp


def test_logged_out_experiment_returns_control_for_auth_user(
    db: Session, logged_out_experiment: Experiment
) -> None:
    """logged_out experiment must return control for authenticated users without creating an assignment."""
    user_id = uuid.uuid4()
    mock_user = User(
        id=user_id,
        email="auth-ctx-test@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
        is_admin=False,
    )
    db.add(mock_user)
    db.flush()

    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_optional_user() -> User:
        return mock_user

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_optional_user] = override_get_optional_user

    try:
        with TestClient(app) as c:
            r = c.post(
                "/api/v1/experiments/assign",
                json={"experiment_slug": logged_out_experiment.slug},
            )
    finally:
        app.dependency_overrides.clear()

    assert r.status_code == 200
    assert r.json()["variant_name"] == "control"

    # No assignment row must have been created.
    count = (
        db.query(ExperimentAssignment)
        .filter(
            ExperimentAssignment.experiment_id == logged_out_experiment.id,
            ExperimentAssignment.user_id == user_id,
        )
        .count()
    )
    assert count == 0


def test_logged_in_experiment_returns_control_for_anon_user(
    client: TestClient, logged_in_experiment: Experiment, db: Session
) -> None:
    """logged_in experiment must return control for anonymous users without creating an assignment."""
    anon_id = "anon-context-gate-test"
    r = client.post(
        "/api/v1/experiments/assign",
        json={"experiment_slug": logged_in_experiment.slug, "anon_id": anon_id},
    )
    assert r.status_code == 200
    assert r.json()["variant_name"] == "control"

    # No assignment row must have been created.
    count = (
        db.query(ExperimentAssignment)
        .filter(
            ExperimentAssignment.experiment_id == logged_in_experiment.id,
            ExperimentAssignment.anon_id == anon_id,
        )
        .count()
    )
    assert count == 0


def test_user_context_returned_in_list_experiments(
    admin_client: TestClient, db: Session
) -> None:
    """GET /admin/experiments includes user_context on each experiment."""
    exp = Experiment(
        slug="ctx-list-test",
        name="Context List Test",
        status=ExperimentStatus.RUNNING,
        user_context=ExperimentUserContext.LOGGED_IN,
    )
    db.add(exp)
    db.flush()
    db.add(
        ExperimentVariant(
            experiment_id=exp.id, name="control", is_control=True, weight=100
        )
    )
    db.flush()

    r = admin_client.get("/api/v1/admin/experiments")
    assert r.status_code == 200
    found = next(e for e in r.json() if e["slug"] == exp.slug)
    assert found["user_context"] == "logged_in"


def test_delete_experiment_removes_it(admin_client: TestClient, db: Session) -> None:
    """DELETE /admin/experiments/{slug} removes the experiment and its variants."""
    exp = Experiment(
        slug="to-delete",
        name="To Delete",
        status=ExperimentStatus.STOPPED,
        user_context=ExperimentUserContext.ALL,
    )
    db.add(exp)
    db.flush()
    db.add(
        ExperimentVariant(
            experiment_id=exp.id, name="control", is_control=True, weight=100
        )
    )
    db.flush()

    r = admin_client.delete("/api/v1/admin/experiments/to-delete")
    assert r.status_code == 204

    r2 = admin_client.get("/api/v1/admin/experiments")
    slugs = [e["slug"] for e in r2.json()]
    assert "to-delete" not in slugs


def test_delete_experiment_not_found_returns_404(
    admin_client: TestClient,
) -> None:
    """DELETE /admin/experiments/{slug} returns 404 for unknown slugs."""
    r = admin_client.delete("/api/v1/admin/experiments/does-not-exist")
    assert r.status_code == 404
