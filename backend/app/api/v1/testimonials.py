"""Testimonial collection — POST /api/v1/testimonials, GET /api/v1/testimonials/me/status."""

from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.attempt import Attempt
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.testimonial import Testimonial
from app.models.user import SubscriptionStatus, User

REWARD_DAYS = 30
QUALIFY_ATTEMPTS = 10  # minimum attempts before the banner is shown
MIN_RATING_FOR_REWARD = 3


class TestimonialIn(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    text: Optional[str] = None
    consent: bool = False


class TestimonialOut(BaseModel):
    rewarded: bool
    reward_days: int


class TestimonialStatusOut(BaseModel):
    has_submitted: bool
    qualifies: bool  # attempt_count >= QUALIFY_ATTEMPTS


class PublishedTestimonialOut(BaseModel):
    text: str
    author: str
    rating: int


router = APIRouter(prefix="/api/v1/testimonials", tags=["testimonials"])


def _grant_trial(user: User, db: Session) -> None:
    """Extend or create a TRIAL subscription for REWARD_DAYS."""
    now = datetime.now(timezone.utc)

    trial_sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == user.id,
            Subscription.status == SubscriptionStatusEnum.TRIAL,
        )
        .order_by(Subscription.start_date.desc())  # type: ignore[arg-type]
        .first()
    )

    if trial_sub:
        base = max(trial_sub.end_date, now) if trial_sub.end_date else now
        trial_sub.end_date = base + timedelta(days=REWARD_DAYS)
    else:
        db.add(
            Subscription(
                user_id=user.id,
                status=SubscriptionStatusEnum.TRIAL,
                provider="testimonial",
                provider_subscription_id=f"testimonial-{user.id}",
                start_date=now,
                end_date=now + timedelta(days=REWARD_DAYS),
            )
        )

    if user.subscription_status == SubscriptionStatus.FREE:
        user.subscription_status = SubscriptionStatus.TRIAL


@router.get("/published", response_model=list[PublishedTestimonialOut])
def get_published_testimonials(
    db: Session = Depends(get_db),
) -> list[PublishedTestimonialOut]:
    rows = (
        db.query(Testimonial, User)
        .join(User, User.id == Testimonial.user_id)
        .filter(
            Testimonial.is_published.is_(True),
            Testimonial.consent.is_(True),
            Testimonial.text.isnot(None),
        )
        .order_by(Testimonial.created_at.desc())  # type: ignore[arg-type]
        .all()
    )
    return [
        PublishedTestimonialOut(
            text=t.text,  # type: ignore[arg-type]
            author=u.name or u.email.split("@")[0],
            rating=t.rating,
        )
        for t, u in rows
    ]


@router.get("/me/status", response_model=TestimonialStatusOut)
def get_status(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TestimonialStatusOut:
    has_submitted = (
        db.query(Testimonial).filter(Testimonial.user_id == current_user.id).first()
        is not None
    )
    attempt_count = db.query(Attempt).filter(Attempt.user_id == current_user.id).count()
    return TestimonialStatusOut(
        has_submitted=has_submitted,
        qualifies=attempt_count >= QUALIFY_ATTEMPTS,
    )


@router.post("", response_model=TestimonialOut, status_code=status.HTTP_201_CREATED)
def submit_testimonial(
    body: TestimonialIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TestimonialOut:
    existing = (
        db.query(Testimonial).filter(Testimonial.user_id == current_user.id).first()
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Testimonial already submitted",
        )

    db.add(
        Testimonial(
            user_id=current_user.id,
            rating=body.rating,
            text=body.text or None,
            consent=body.consent,
            is_published=False,
        )
    )

    rewarded = body.rating >= MIN_RATING_FOR_REWARD
    if rewarded:
        _grant_trial(current_user, db)

    db.commit()
    return TestimonialOut(rewarded=rewarded, reward_days=REWARD_DAYS if rewarded else 0)
