"""
Admin analytics endpoint.

GET /api/v1/admin/analytics — returns engagement and conversion metrics.
Requires a user with is_admin=True; all others receive 403.
"""

import re
import uuid as _uuid_module
from datetime import date, datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field, field_validator, model_validator
import sqlalchemy as sa
from sqlalchemy import case, exc as sa_exc, extract, func, select as sa_select, union
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_admin_user
from app.models.activity import LoginEvent, PracticeEvent
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.experiment import (
    Experiment,
    ExperimentAssignment,
    ExperimentEvent,
    ExperimentStatus,
    ExperimentUserContext,
    ExperimentVariant,
)
from app.models.anonymous_attempt import AnonymousAttempt
from app.models.feedback import Feedback
from app.models.lesson import Lesson
from app.models.referral import Referral
from app.models.payment import Payment, PaymentStatus
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.testimonial import Testimonial
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.google_analytics import fetch_bounce_rate, fetch_funnel_visitors

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


# ---------------------------------------------------------------------------
# Response schemas
# ---------------------------------------------------------------------------


class DailyCount(BaseModel):
    date: str  # "YYYY-MM-DD"
    count: int


class DailyRevenue(BaseModel):
    date: str  # "YYYY-MM-DD"
    revenue_usd: float


class SubscriptionBreakdown(BaseModel):
    free: int
    trial: int
    paid: int


class AdminAnalyticsOut(BaseModel):
    generated_at: str  # ISO-8601 UTC timestamp

    # --- Learning Engagement ---
    total_users: int
    dau: int  # distinct users who practiced today
    wau: int  # distinct users who practiced in the last 7 days
    mau: int  # distinct users who practiced in the last 30 days
    new_users_last_30d: int
    d7_retention_pct: float  # 0–100, 1 decimal place
    d14_retention_pct: float  # 0–100, 1 decimal place
    d21_retention_pct: float  # 0–100, 1 decimal place

    signups_by_day: list[DailyCount]  # last 30 days
    attempts_by_day: list[DailyCount]  # last 30 days

    # --- Conversion ---
    subscription_breakdown: SubscriptionBreakdown
    trial_to_paid_pct: float  # % of users who ever trialled and then paid
    clicked_upgrade_not_paid: int  # buyer_intent_at set, still free
    started_checkout_not_paid: int  # almost_buyer_at set, still free
    cancellations_last_30d: int  # subscriptions cancelled in the last 30 days
    cancellations_last_30d_pct: float  # as % of ever-paid users
    cancellations_total: int  # all-time cancelled subscriptions (distinct users)
    cancellations_total_pct: float  # as % of ever-paid users

    # --- Churn / Retention / LTV ---
    monthly_churn_rate_pct: float  # cancellations_30d / (paid + cancellations_30d)
    monthly_retention_rate_pct: float  # 100 - monthly_churn_rate_pct
    avg_subscription_days: float  # avg days active for churned subscriptions
    arpu_usd: float  # revenue_last_30d / paid users (monthly ARPU)
    revenue_total_usd: float  # all-time completed payment revenue
    ltv_usd: float  # ARPU / monthly_churn_rate (0 if no churn data)

    revenue_last_30d_usd: float
    payments_last_30d: int
    revenue_by_day: list[DailyRevenue]  # last 30 days

    active_users_count: int  # users with at least one attempt ever
    active_users_pct: float  # users with at least one attempt ever / total_users
    # Engagement among users who have actually tried the product. Null
    # when there are no active users (avoids divide-by-zero / undefined
    # median).
    avg_attempts_per_active_user: float | None
    median_attempts_per_active_user: int | None
    users_by_level: dict[
        str, int
    ]  # CEFR level → count (null level stored as "unknown")

    # --- Top of funnel (from Google Analytics) ---
    # Visitor counts are null if GA isn't configured or the API call
    # fails. GA "unique users" are cookie-based and do not link to DB
    # users, so the ratios are approximate (counts come from independent
    # populations) — directional, not exact.
    funnel_index_visitors_30d: int | None = None
    funnel_signup_page_visitors_30d: int | None = None
    # Distinct users created in the last 30 days who have at least one
    # authenticated Attempt. Anonymous A1 sessions are NOT counted —
    # this is the post-signup activation step.
    funnel_signed_up_and_practiced_30d: int
    # Step-to-step conversion percentages.
    funnel_index_to_signup_page_pct: float | None = None
    funnel_signup_page_to_signup_pct: float | None = None
    funnel_index_to_signup_pct: float | None = None
    funnel_signup_to_practice_pct: float | None = None
    # Site-wide GA4 bounce rate (0–100). Sessions that lasted <10s and
    # had no engagement event. Null if GA isn't configured.
    bounce_rate_30d_pct: float | None = None


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _date_str(d: date) -> str:
    return d.isoformat()


def _fill_days(
    rows: list[tuple[date, int]],
    days: int,
    today: date,
) -> list[DailyCount]:
    """Return a DailyCount list for the last `days` days, filling gaps with 0."""
    lookup = {row[0]: row[1] for row in rows}
    return [
        DailyCount(
            date=_date_str(today - timedelta(days=days - 1 - i)),
            count=lookup.get(today - timedelta(days=days - 1 - i), 0),
        )
        for i in range(days)
    ]


def _fill_revenue_days(
    rows: list[tuple[date, float]],
    days: int,
    today: date,
) -> list[DailyRevenue]:
    lookup = {row[0]: float(row[1]) for row in rows}
    return [
        DailyRevenue(
            date=_date_str(today - timedelta(days=days - 1 - i)),
            revenue_usd=lookup.get(today - timedelta(days=days - 1 - i), 0.0),
        )
        for i in range(days)
    ]


# ---------------------------------------------------------------------------
# Endpoint
# ---------------------------------------------------------------------------


@router.get("/analytics", response_model=AdminAnalyticsOut)
def get_analytics(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> AdminAnalyticsOut:
    now = datetime.now(timezone.utc)
    today = now.date()
    window_30 = now - timedelta(days=30)
    window_7 = now - timedelta(days=7)

    # ---- Total users -------------------------------------------------------
    total_users: int = db.query(func.count(User.id)).scalar() or 0

    # ---- DAU / WAU / MAU (practice-based) ------------------------------------
    # Counts users who completed at least one exercise in the window.
    # Login-only sessions are intentionally excluded — these measure learning
    # activity, not just visits.
    dau: int = (
        db.query(func.count(func.distinct(Attempt.user_id)))
        .filter(func.date(func.timezone("UTC", Attempt.attempted_at)) == today)
        .scalar()
        or 0
    )
    wau: int = (
        db.query(func.count(func.distinct(Attempt.user_id)))
        .filter(Attempt.attempted_at >= window_7)
        .scalar()
        or 0
    )
    mau: int = (
        db.query(func.count(func.distinct(Attempt.user_id)))
        .filter(Attempt.attempted_at >= window_30)
        .scalar()
        or 0
    )

    # ---- New users last 30 days --------------------------------------------
    new_users_last_30d: int = (
        db.query(func.count(User.id)).filter(User.created_at >= window_30).scalar() or 0
    )

    # ---- Retention helper --------------------------------------------------
    # "Active" = logged in OR practiced within the retention window.
    # Union of login_events + practice_events + attempts (for historical data).
    def _retained_count(
        cohort_start: datetime, cohort_end: datetime, since: datetime
    ) -> int:
        """Count users from cohort who were active (login or practice) since `since`."""
        login_ids = sa_select(LoginEvent.user_id).where(
            LoginEvent.logged_in_at >= since
        )
        practice_ids = sa_select(PracticeEvent.user_id).where(
            PracticeEvent.practiced_at >= since
        )
        attempt_ids = sa_select(Attempt.user_id).where(Attempt.attempted_at >= since)
        active_ids = union(login_ids, practice_ids, attempt_ids).subquery()

        return (
            db.query(func.count(func.distinct(User.id)))
            .filter(
                User.created_at >= cohort_start,
                User.created_at < cohort_end,
                User.id.in_(sa_select(active_ids.c.user_id)),
            )
            .scalar()
            or 0
        )

    # ---- D7 retention ------------------------------------------------------
    # Cohort: users who signed up 14–7 days ago.
    # Retained: those who logged in or practiced in the last 7 days.
    cohort_start = now - timedelta(days=14)
    cohort_end = now - timedelta(days=7)
    cohort_size: int = (
        db.query(func.count(User.id))
        .filter(User.created_at >= cohort_start, User.created_at < cohort_end)
        .scalar()
        or 0
    )
    retained = _retained_count(cohort_start, cohort_end, window_7) if cohort_size else 0
    d7_retention_pct = round(retained / cohort_size * 100, 1) if cohort_size else 0.0

    # ---- D14 retention -----------------------------------------------------
    # Cohort: users who signed up 28–14 days ago.
    # Retained: those who logged in or practiced in the last 14 days.
    window_14 = now - timedelta(days=14)
    cohort14_start = now - timedelta(days=28)
    cohort14_size: int = (
        db.query(func.count(User.id))
        .filter(User.created_at >= cohort14_start, User.created_at < window_14)
        .scalar()
        or 0
    )
    retained14 = (
        _retained_count(cohort14_start, window_14, window_14) if cohort14_size else 0
    )
    d14_retention_pct = (
        round(retained14 / cohort14_size * 100, 1) if cohort14_size else 0.0
    )

    # ---- D21 retention -----------------------------------------------------
    # Cohort: users who signed up 42–21 days ago.
    # Retained: those who logged in or practiced in the last 21 days.
    window_21 = now - timedelta(days=21)
    cohort21_start = now - timedelta(days=42)
    cohort21_size: int = (
        db.query(func.count(User.id))
        .filter(User.created_at >= cohort21_start, User.created_at < window_21)
        .scalar()
        or 0
    )
    retained21 = (
        _retained_count(cohort21_start, window_21, window_21) if cohort21_size else 0
    )
    d21_retention_pct = (
        round(retained21 / cohort21_size * 100, 1) if cohort21_size else 0.0
    )

    # ---- Daily signups (last 30 days) --------------------------------------
    signup_rows: list[tuple[date, int]] = (
        db.query(
            func.date(func.timezone("UTC", User.created_at)).label("day"),
            func.count(User.id).label("cnt"),
        )
        .filter(User.created_at >= window_30)
        .group_by(func.date(func.timezone("UTC", User.created_at)))
        .all()
    )
    signups_by_day = _fill_days(signup_rows, 30, today)

    # ---- Daily attempts (last 30 days) -------------------------------------
    attempt_rows: list[tuple[date, int]] = (
        db.query(
            func.date(func.timezone("UTC", Attempt.attempted_at)).label("day"),
            func.count(Attempt.id).label("cnt"),
        )
        .filter(Attempt.attempted_at >= window_30)
        .group_by(func.date(func.timezone("UTC", Attempt.attempted_at)))
        .all()
    )
    attempts_by_day = _fill_days(attempt_rows, 30, today)

    # ---- Subscription breakdown --------------------------------------------
    sub_rows = (
        db.query(User.subscription_status, func.count(User.id))
        .group_by(User.subscription_status)
        .all()
    )
    sub_map = {(s.value if s is not None else "free"): c for s, c in sub_rows}
    breakdown = SubscriptionBreakdown(
        free=sub_map.get("free", 0),
        trial=sub_map.get("trial", 0),
        paid=sub_map.get("paid", 0),
    )

    # ---- Trial → paid conversion -------------------------------------------
    ever_trialled: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(Subscription.status == SubscriptionStatusEnum.TRIAL)
        .scalar()
        or 0
    )
    ever_paid: int = (
        db.query(func.count(func.distinct(Payment.user_id)))
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .scalar()
        or 0
    )
    trial_to_paid_pct = (
        round(ever_paid / ever_trialled * 100, 1) if ever_trialled else 0.0
    )

    # ---- High-intent users not yet converted --------------------------------
    clicked_upgrade_not_paid: int = (
        db.query(func.count(User.id))
        .filter(
            User.buyer_intent_at.isnot(None),
            User.subscription_status == SubscriptionStatus.FREE,
        )
        .scalar()
        or 0
    )
    started_checkout_not_paid: int = (
        db.query(func.count(User.id))
        .filter(
            User.almost_buyer_at.isnot(None),
            User.subscription_status == SubscriptionStatus.FREE,
        )
        .scalar()
        or 0
    )

    # ---- Cancellations -------------------------------------------------------
    cancellations_last_30d: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.updated_at >= window_30,
        )
        .scalar()
        or 0
    )
    cancellations_total: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(Subscription.status == SubscriptionStatusEnum.CANCELED)
        .scalar()
        or 0
    )
    cancellations_last_30d_pct = (
        round(cancellations_last_30d / ever_paid * 100, 1) if ever_paid else 0.0
    )
    cancellations_total_pct = (
        round(cancellations_total / ever_paid * 100, 1) if ever_paid else 0.0
    )

    # ---- Churn / Retention / LTV --------------------------------------------
    paid_users: int = breakdown.paid
    churn_denominator = paid_users + cancellations_last_30d
    monthly_churn_rate_pct = (
        round(cancellations_last_30d / churn_denominator * 100, 1)
        if churn_denominator
        else 0.0
    )
    monthly_retention_rate_pct = round(100.0 - monthly_churn_rate_pct, 1)

    avg_days_raw = (
        db.query(
            func.avg(
                extract("epoch", Subscription.end_date - Subscription.start_date)
                / 86400
            )
        )
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.end_date.isnot(None),
        )
        .scalar()
    )
    avg_subscription_days = round(float(avg_days_raw), 1) if avg_days_raw else 0.0

    rev_total_scalar = (
        db.query(func.coalesce(func.sum(Payment.amount_usd), 0))
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .scalar()
    )
    revenue_total_usd = float(rev_total_scalar or 0)

    # ---- Revenue last 30 days ----------------------------------------------
    rev_scalar = (
        db.query(func.coalesce(func.sum(Payment.amount_usd), 0))
        .filter(
            Payment.status == PaymentStatus.COMPLETED,
            Payment.paid_at >= window_30,
        )
        .scalar()
    )
    revenue_last_30d_usd = float(rev_scalar or 0)
    arpu_usd = round(revenue_last_30d_usd / paid_users, 2) if paid_users else 0.0

    # LTV = ARPU / monthly_churn_rate  (churn expressed as a fraction)
    ltv_usd = (
        round(arpu_usd / (monthly_churn_rate_pct / 100), 2)
        if monthly_churn_rate_pct > 0
        else 0.0
    )

    payments_last_30d: int = (
        db.query(func.count(Payment.id))
        .filter(
            Payment.status == PaymentStatus.COMPLETED,
            Payment.paid_at >= window_30,
        )
        .scalar()
        or 0
    )

    rev_rows: list[tuple[date, float]] = (
        db.query(
            func.date(func.timezone("UTC", Payment.paid_at)).label("day"),
            func.sum(Payment.amount_usd).label("rev"),
        )
        .filter(
            Payment.status == PaymentStatus.COMPLETED,
            Payment.paid_at >= window_30,
        )
        .group_by(func.date(func.timezone("UTC", Payment.paid_at)))
        .all()
    )
    revenue_by_day = _fill_revenue_days(rev_rows, 30, today)

    # ---- Active users (ever attempted at least once) -----------------------
    ever_active: int = (
        db.query(func.count(func.distinct(Attempt.user_id))).scalar() or 0
    )
    active_users_pct = round(ever_active / total_users * 100, 1) if total_users else 0.0

    # ---- Attempts per active user (mean + median) ---------------------------
    # Scoped to users with >=1 attempt so the long tail of never-active
    # signups doesn't bury the signal.
    avg_attempts_per_active_user: float | None
    median_attempts_per_active_user: int | None
    if ever_active > 0:
        attempts_per_user_sq = (
            db.query(func.count(Attempt.id).label("n"))
            .group_by(Attempt.user_id)
            .subquery()
        )
        row = db.query(
            func.avg(attempts_per_user_sq.c.n),
            func.percentile_cont(0.5).within_group(attempts_per_user_sq.c.n.asc()),
        ).one()
        avg_raw, median_raw = row
        avg_attempts_per_active_user = (
            round(float(avg_raw), 1) if avg_raw is not None else None
        )
        median_attempts_per_active_user = (
            int(median_raw) if median_raw is not None else None
        )
    else:
        avg_attempts_per_active_user = None
        median_attempts_per_active_user = None

    # ---- Top of funnel: GA visitor counts ----------------------------------
    funnel = fetch_funnel_visitors(days=30)
    funnel_index_visitors_30d: int | None = None
    funnel_signup_page_visitors_30d: int | None = None
    funnel_index_to_signup_page_pct: float | None = None
    funnel_signup_page_to_signup_pct: float | None = None
    funnel_index_to_signup_pct: float | None = None
    if funnel is not None:
        funnel_index_visitors_30d = funnel.get("index", 0)
        funnel_signup_page_visitors_30d = funnel.get("signup", 0)
        if funnel_index_visitors_30d > 0:
            funnel_index_to_signup_page_pct = round(
                funnel_signup_page_visitors_30d / funnel_index_visitors_30d * 100,
                1,
            )
            funnel_index_to_signup_pct = round(
                new_users_last_30d / funnel_index_visitors_30d * 100, 1
            )
        if funnel_signup_page_visitors_30d > 0:
            funnel_signup_page_to_signup_pct = round(
                new_users_last_30d / funnel_signup_page_visitors_30d * 100,
                1,
            )

    # ---- Activation: signed up AND practiced -------------------------------
    # Distinct users who signed up in the last 30 days and have at least
    # one authenticated Attempt. The Attempt model requires user_id, so
    # anonymous A1 sessions are inherently excluded.
    funnel_signed_up_and_practiced_30d: int = (
        db.query(func.count(func.distinct(User.id)))
        .join(Attempt, Attempt.user_id == User.id)
        .filter(User.created_at >= window_30)
        .scalar()
        or 0
    )
    funnel_signup_to_practice_pct: float | None = (
        round(funnel_signed_up_and_practiced_30d / new_users_last_30d * 100, 1)
        if new_users_last_30d > 0
        else None
    )

    # ---- Bounce rate (GA, site-wide) ---------------------------------------
    bounce_rate_30d_pct = fetch_bounce_rate(days=30)

    # ---- Users by CEFR level -----------------------------------------------
    level_rows = db.query(User.level, func.count(User.id)).group_by(User.level).all()
    all_levels = {lvl.value: 0 for lvl in CEFRLevel}
    all_levels["unknown"] = 0
    for lvl, cnt in level_rows:
        key = lvl.value if lvl is not None else "unknown"
        all_levels[key] = cnt
    users_by_level = {k: v for k, v in all_levels.items() if k == "unknown" or v > 0}

    return AdminAnalyticsOut(
        generated_at=now.isoformat(),
        total_users=total_users,
        active_users_count=ever_active,
        dau=dau,
        wau=wau,
        mau=mau,
        new_users_last_30d=new_users_last_30d,
        d7_retention_pct=d7_retention_pct,
        d14_retention_pct=d14_retention_pct,
        d21_retention_pct=d21_retention_pct,
        signups_by_day=signups_by_day,
        attempts_by_day=attempts_by_day,
        subscription_breakdown=breakdown,
        trial_to_paid_pct=trial_to_paid_pct,
        clicked_upgrade_not_paid=clicked_upgrade_not_paid,
        started_checkout_not_paid=started_checkout_not_paid,
        cancellations_last_30d=cancellations_last_30d,
        cancellations_last_30d_pct=cancellations_last_30d_pct,
        cancellations_total=cancellations_total,
        cancellations_total_pct=cancellations_total_pct,
        monthly_churn_rate_pct=monthly_churn_rate_pct,
        monthly_retention_rate_pct=monthly_retention_rate_pct,
        avg_subscription_days=avg_subscription_days,
        arpu_usd=arpu_usd,
        revenue_total_usd=revenue_total_usd,
        ltv_usd=ltv_usd,
        revenue_last_30d_usd=revenue_last_30d_usd,
        payments_last_30d=payments_last_30d,
        revenue_by_day=revenue_by_day,
        active_users_pct=active_users_pct,
        avg_attempts_per_active_user=avg_attempts_per_active_user,
        median_attempts_per_active_user=median_attempts_per_active_user,
        users_by_level=users_by_level,
        funnel_index_visitors_30d=funnel_index_visitors_30d,
        funnel_signup_page_visitors_30d=funnel_signup_page_visitors_30d,
        funnel_signed_up_and_practiced_30d=funnel_signed_up_and_practiced_30d,
        funnel_index_to_signup_page_pct=funnel_index_to_signup_page_pct,
        funnel_signup_page_to_signup_pct=funnel_signup_page_to_signup_pct,
        funnel_index_to_signup_pct=funnel_index_to_signup_pct,
        funnel_signup_to_practice_pct=funnel_signup_to_practice_pct,
        bounce_rate_30d_pct=bounce_rate_30d_pct,
    )


# ---------------------------------------------------------------------------
# Testimonial moderation
# ---------------------------------------------------------------------------


class TestimonialAdminOut(BaseModel):
    id: str
    user_id: str
    email: str
    rating: int
    text: str | None
    consent: bool
    is_published: bool
    created_at: str


@router.get("/testimonials", response_model=list[TestimonialAdminOut])
def list_testimonials(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> list[TestimonialAdminOut]:
    rows = (
        db.query(Testimonial, User)
        .join(User, User.id == Testimonial.user_id)
        .order_by(Testimonial.is_published.asc(), Testimonial.created_at.desc())  # type: ignore[arg-type]
        .all()
    )
    return [
        TestimonialAdminOut(
            id=str(t.id),
            user_id=str(t.user_id),
            email=u.email,
            rating=t.rating,
            text=t.text,
            consent=t.consent,
            is_published=t.is_published,
            created_at=t.created_at.isoformat(),
        )
        for t, u in rows
    ]


@router.patch("/testimonials/{testimonial_id}/publish")
def publish_testimonial(
    testimonial_id: str,
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> TestimonialAdminOut:
    t = db.query(Testimonial).filter(Testimonial.id == testimonial_id).first()
    if not t:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    t.is_published = True
    db.commit()
    db.refresh(t)
    u = db.query(User).filter(User.id == t.user_id).first()
    return TestimonialAdminOut(
        id=str(t.id),
        user_id=str(t.user_id),
        email=u.email if u else "",
        rating=t.rating,
        text=t.text,
        consent=t.consent,
        is_published=t.is_published,
        created_at=t.created_at.isoformat(),
    )


@router.patch("/testimonials/{testimonial_id}/unpublish")
def unpublish_testimonial(
    testimonial_id: str,
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> TestimonialAdminOut:
    t = db.query(Testimonial).filter(Testimonial.id == testimonial_id).first()
    if not t:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    t.is_published = False
    db.commit()
    db.refresh(t)
    u = db.query(User).filter(User.id == t.user_id).first()
    return TestimonialAdminOut(
        id=str(t.id),
        user_id=str(t.user_id),
        email=u.email if u else "",
        rating=t.rating,
        text=t.text,
        consent=t.consent,
        is_published=t.is_published,
        created_at=t.created_at.isoformat(),
    )


# ---------------------------------------------------------------------------
# Exercise success rate by type
# ---------------------------------------------------------------------------


class ExerciseTypeStatRow(BaseModel):
    exercise_type: str
    total_attempts: int
    correct_attempts: int
    success_rate_pct: float  # 0–100, 1dp


class ExerciseTypeStatsOut(BaseModel):
    rows: list[ExerciseTypeStatRow]  # sorted by success_rate_pct ascending


@router.get("/exercise-type-stats", response_model=ExerciseTypeStatsOut)
def get_exercise_type_stats(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ExerciseTypeStatsOut:
    """Return attempt counts and success rate grouped by exercise type."""
    raw = (
        db.query(
            Exercise.type.label("exercise_type"),
            func.count(Attempt.id).label("total_attempts"),
            func.sum(case((Attempt.is_correct.is_(True), 1), else_=0)).label(
                "correct_attempts"
            ),
        )
        .join(Attempt, Attempt.exercise_id == Exercise.id)
        .group_by(Exercise.type)
        .all()
    )
    rows = sorted(
        [
            ExerciseTypeStatRow(
                exercise_type=r.exercise_type,
                total_attempts=r.total_attempts,
                correct_attempts=int(r.correct_attempts or 0),
                success_rate_pct=round(
                    int(r.correct_attempts or 0) / r.total_attempts * 100, 1
                ),
            )
            for r in raw
        ],
        key=lambda x: x.success_rate_pct,
    )
    return ExerciseTypeStatsOut(rows=rows)


# ---------------------------------------------------------------------------
# Exercise feedback (thumbs up / down)
# ---------------------------------------------------------------------------


class ExerciseFeedbackStat(BaseModel):
    exercise_id: str
    exercise_type: str
    question: str
    thumbs_up: int
    thumbs_down: int


class ExerciseFeedbackOut(BaseModel):
    top_liked: list[ExerciseFeedbackStat]
    top_disliked: list[ExerciseFeedbackStat]


@router.get("/exercise-feedback", response_model=ExerciseFeedbackOut)
def get_exercise_feedback(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ExerciseFeedbackOut:
    """Return the top-10 most liked and top-10 most disliked exercises.

    Likes are feedback rows with rating=5 and source='exercise'.
    Dislikes are feedback rows with rating=1 and source='exercise'.
    """
    thumbs_up_count = func.count(case((Feedback.rating == 5, 1))).label("thumbs_up")
    thumbs_down_count = func.count(case((Feedback.rating == 1, 1))).label("thumbs_down")

    rows = (
        db.query(
            Exercise.id,
            Exercise.type,
            Exercise.question,
            thumbs_up_count,
            thumbs_down_count,
        )
        .join(Feedback, Feedback.exercise_id == Exercise.id)
        .filter(Feedback.source == "exercise", Feedback.exercise_id.isnot(None))
        .group_by(Exercise.id, Exercise.type, Exercise.question)
        .all()
    )

    stats = [
        ExerciseFeedbackStat(
            exercise_id=str(row[0]),
            exercise_type=str(row[1]),
            question=row[2],
            thumbs_up=int(row[3] or 0),
            thumbs_down=int(row[4] or 0),
        )
        for row in rows
    ]

    top_liked = sorted(stats, key=lambda s: s.thumbs_up, reverse=True)[:10]
    top_disliked = sorted(stats, key=lambda s: s.thumbs_down, reverse=True)[:10]

    return ExerciseFeedbackOut(top_liked=top_liked, top_disliked=top_disliked)


# ---------------------------------------------------------------------------
# User feedback (voluntary form submissions)
# ---------------------------------------------------------------------------


class UserFeedbackItem(BaseModel):
    id: str
    user_email: str | None
    rating: int
    missing_features: str | None
    what_didnt_work: str | None
    source: str
    created_at: str


class UserFeedbackOut(BaseModel):
    items: list[UserFeedbackItem]


@router.get("/user-feedback", response_model=UserFeedbackOut)
def get_user_feedback(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> UserFeedbackOut:
    """Return the 10 most recent voluntary feedback submissions."""
    rows = (
        db.query(Feedback, User.email)
        .outerjoin(User, User.id == Feedback.user_id)
        .filter(Feedback.source != "exercise")
        .order_by(Feedback.created_at.desc())
        .limit(10)
        .all()
    )

    return UserFeedbackOut(
        items=[
            UserFeedbackItem(
                id=str(fb.id),
                user_email=email,
                rating=fb.rating,
                missing_features=fb.missing_features,
                what_didnt_work=fb.what_didnt_work,
                source=fb.source,
                created_at=fb.created_at.isoformat(),
            )
            for fb, email in rows
        ]
    )


# ---------------------------------------------------------------------------
# A/B Experiment admin endpoints
# ---------------------------------------------------------------------------


class VariantStatsOut(BaseModel):
    variant_id: str
    variant_name: str
    is_control: bool
    is_winner: bool
    weight: int
    assignment_count: int
    event_counts: dict[str, int]
    conversion_rate: float  # primary_event_count / assignment_count


class ExperimentOut(BaseModel):
    id: str
    slug: str
    name: str
    status: str
    created_at: str
    primary_metric: Optional[str] = None
    user_context: str
    variants: list[VariantStatsOut]


class VariantIn(BaseModel):
    name: str = Field(min_length=1)
    is_control: bool = False
    weight: int = Field(default=50, ge=1)


class ExperimentCreateIn(BaseModel):
    slug: str
    name: str
    primary_metric: Optional[str] = Field(default=None, max_length=255)
    user_context: ExperimentUserContext = ExperimentUserContext.ALL
    variants: list[VariantIn] = Field(min_length=1)

    @field_validator("slug")
    @classmethod
    def slug_format(cls, v: str) -> str:
        if not re.match(r"^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$", v):
            raise ValueError("Slug must be lowercase alphanumeric and hyphens only")
        return v

    @model_validator(mode="after")
    def check_exactly_one_control(self) -> "ExperimentCreateIn":
        controls = [v for v in self.variants if v.is_control]
        if len(controls) != 1:
            raise ValueError("Exactly one variant must have is_control=True")
        return self


class ExperimentPatchIn(BaseModel):
    status: Optional[ExperimentStatus] = None
    winner_variant_id: Optional[str] = None


@router.get("/experiments", response_model=list[ExperimentOut])
def list_experiments(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> list[ExperimentOut]:
    """List all experiments with per-variant assignment and event stats."""
    experiments = db.query(Experiment).order_by(Experiment.created_at.desc()).all()
    result: list[ExperimentOut] = []

    for exp in experiments:
        variants_out: list[VariantStatsOut] = []
        for variant in exp.variants:
            assignment_count: int = (
                db.query(func.count(ExperimentAssignment.id))
                .filter(ExperimentAssignment.variant_id == variant.id)
                .scalar()
                or 0
            )
            # Count events grouped by event_type for this variant.
            event_rows = (
                db.query(
                    ExperimentEvent.event_type,
                    func.count(ExperimentEvent.id),
                )
                .filter(ExperimentEvent.variant_id == variant.id)
                .group_by(ExperimentEvent.event_type)
                .all()
            )
            event_counts: dict[str, int] = {et: cnt for et, cnt in event_rows}
            total_events = sum(event_counts.values())
            primary_count = (
                event_counts.get(exp.primary_metric, 0)
                if exp.primary_metric
                else total_events
            )
            conversion_rate = (
                round(primary_count / assignment_count, 4)
                if assignment_count > 0
                else 0.0
            )
            variants_out.append(
                VariantStatsOut(
                    variant_id=str(variant.id),
                    variant_name=variant.name,
                    is_control=variant.is_control,
                    is_winner=variant.is_winner,
                    weight=variant.weight,
                    assignment_count=assignment_count,
                    event_counts=event_counts,
                    conversion_rate=conversion_rate,
                )
            )
        result.append(
            ExperimentOut(
                id=str(exp.id),
                slug=exp.slug,
                name=exp.name,
                status=exp.status.value,
                created_at=exp.created_at.isoformat(),
                primary_metric=exp.primary_metric,
                user_context=exp.user_context.value,
                variants=variants_out,
            )
        )
    return result


@router.post("/experiments", response_model=ExperimentOut, status_code=201)
def create_experiment(
    body: ExperimentCreateIn,
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ExperimentOut:
    """Create a new experiment with its initial variants."""
    experiment = Experiment(
        slug=body.slug,
        name=body.name,
        status=ExperimentStatus.STOPPED,
        primary_metric=body.primary_metric,
        user_context=body.user_context,
    )
    db.add(experiment)

    try:
        db.flush()
    except sa_exc.IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Slug already in use")

    for v in body.variants:
        variant = ExperimentVariant(
            experiment_id=experiment.id,
            name=v.name,
            is_control=v.is_control,
            weight=v.weight,
        )
        db.add(variant)

    db.commit()
    db.refresh(experiment)

    return ExperimentOut(
        id=str(experiment.id),
        slug=experiment.slug,
        name=experiment.name,
        status=experiment.status.value,
        created_at=experiment.created_at.isoformat(),
        primary_metric=experiment.primary_metric,
        user_context=experiment.user_context.value,
        variants=[
            VariantStatsOut(
                variant_id=str(v.id),
                variant_name=v.name,
                is_control=v.is_control,
                is_winner=v.is_winner,
                weight=v.weight,
                assignment_count=0,
                event_counts={},
                conversion_rate=0.0,
            )
            for v in experiment.variants
        ],
    )


@router.patch("/experiments/{slug}", response_model=ExperimentOut)
def update_experiment(
    slug: str,
    body: ExperimentPatchIn,
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ExperimentOut:
    """Update experiment status and/or pick a winner variant."""
    experiment = db.query(Experiment).filter(Experiment.slug == slug).first()
    if experiment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Experiment '{slug}' not found",
        )

    winner_was_set = False
    if body.winner_variant_id is not None:
        winner_uuid = _uuid_module.UUID(body.winner_variant_id)
        variant_ids = {v.id for v in experiment.variants}
        if winner_uuid not in variant_ids:
            raise HTTPException(
                status_code=422,
                detail="winner_variant_id does not belong to this experiment",
            )
        for variant in experiment.variants:
            variant.is_winner = variant.id == winner_uuid
        experiment.status = ExperimentStatus.WINNER_PICKED
        winner_was_set = True

    if body.status is not None and not winner_was_set:
        experiment.status = body.status

    db.commit()
    db.refresh(experiment)

    variants_out: list[VariantStatsOut] = []
    for variant in experiment.variants:
        assignment_count: int = (
            db.query(func.count(ExperimentAssignment.id))
            .filter(ExperimentAssignment.variant_id == variant.id)
            .scalar()
            or 0
        )
        event_rows = (
            db.query(
                ExperimentEvent.event_type,
                func.count(ExperimentEvent.id),
            )
            .filter(ExperimentEvent.variant_id == variant.id)
            .group_by(ExperimentEvent.event_type)
            .all()
        )
        event_counts: dict[str, int] = {et: cnt for et, cnt in event_rows}
        total_events = sum(event_counts.values())
        primary_count = (
            event_counts.get(experiment.primary_metric, 0)
            if experiment.primary_metric
            else total_events
        )
        conversion_rate = (
            round(primary_count / assignment_count, 4) if assignment_count > 0 else 0.0
        )
        variants_out.append(
            VariantStatsOut(
                variant_id=str(variant.id),
                variant_name=variant.name,
                is_control=variant.is_control,
                is_winner=variant.is_winner,
                weight=variant.weight,
                assignment_count=assignment_count,
                event_counts=event_counts,
                conversion_rate=conversion_rate,
            )
        )

    return ExperimentOut(
        id=str(experiment.id),
        slug=experiment.slug,
        name=experiment.name,
        status=experiment.status.value,
        created_at=experiment.created_at.isoformat(),
        primary_metric=experiment.primary_metric,
        user_context=experiment.user_context.value,
        variants=variants_out,
    )


@router.delete("/experiments/{slug}", status_code=204)
def delete_experiment(
    slug: str,
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> None:
    """Delete an experiment and all its variants, assignments, and events."""
    experiment = db.query(Experiment).filter(Experiment.slug == slug).first()
    if experiment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Experiment '{slug}' not found",
        )
    db.delete(experiment)
    db.commit()


# ---------------------------------------------------------------------------
# Traffic
# ---------------------------------------------------------------------------


class TrafficSourceRow(BaseModel):
    source: str
    count: int


class AnonSessionDay(BaseModel):
    date: str  # "YYYY-MM-DD"
    sessions: int


class TrafficOut(BaseModel):
    sources: list[TrafficSourceRow]
    total_users: int
    users_by_language: dict[str, int]  # "es" | "en" | "unknown" → count
    # Anonymous (pre-signup) activity
    anon_sessions_total: int
    anon_sessions_last_30d: int
    anon_attempts_last_30d: int
    anon_avg_attempts_per_session: float | None  # null if no sessions
    anon_correct_rate_pct: float | None  # null if no attempts
    anon_sessions_by_day: list[AnonSessionDay]  # last 30 days


@router.get("/traffic", response_model=TrafficOut)
def get_traffic(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> TrafficOut:
    """Return user counts grouped by utm_source, sorted descending."""
    now = datetime.now(timezone.utc)
    today = now.date()
    window_30 = now - timedelta(days=30)

    total_users: int = db.query(func.count(User.id)).scalar() or 0

    source_expr = func.coalesce(User.utm_source, "direct").label("source")
    rows = (
        db.query(source_expr, func.count(User.id).label("user_count"))
        .group_by(source_expr)
        .order_by(func.count(User.id).desc())
        .all()
    )

    # ---- UI language breakdown (native_language field) ---------------------
    lang_rows = (
        db.query(User.native_language, func.count(User.id))
        .group_by(User.native_language)
        .all()
    )
    users_by_language: dict[str, int] = {"es": 0, "en": 0, "unknown": 0}
    for lang, cnt in lang_rows:
        key = lang.value if lang is not None else "unknown"
        users_by_language[key] = users_by_language.get(key, 0) + cnt

    # ---- Anonymous (pre-signup) session metrics ----------------------------
    anon_sessions_total: int = (
        db.query(func.count(func.distinct(AnonymousAttempt.session_id))).scalar() or 0
    )

    anon_30_row = (
        db.query(
            func.count(func.distinct(AnonymousAttempt.session_id)).label("sessions"),
            func.count(AnonymousAttempt.id).label("attempts"),
            func.sum(case((AnonymousAttempt.is_correct.is_(True), 1), else_=0)).label(
                "correct"
            ),
        )
        .filter(AnonymousAttempt.attempted_at >= window_30)
        .one()
    )
    anon_sessions_last_30d: int = int(anon_30_row.sessions or 0)
    anon_attempts_last_30d: int = int(anon_30_row.attempts or 0)
    anon_correct_last_30d: int = int(anon_30_row.correct or 0)

    anon_avg_attempts_per_session: float | None = (
        round(anon_attempts_last_30d / anon_sessions_last_30d, 1)
        if anon_sessions_last_30d
        else None
    )
    anon_correct_rate_pct: float | None = (
        round(anon_correct_last_30d / anon_attempts_last_30d * 100, 1)
        if anon_attempts_last_30d
        else None
    )

    # Daily distinct anonymous sessions for the last 30 days
    anon_day_rows = (
        db.query(
            func.date(func.timezone("UTC", AnonymousAttempt.attempted_at)).label("day"),
            func.count(func.distinct(AnonymousAttempt.session_id)).label("sessions"),
        )
        .filter(AnonymousAttempt.attempted_at >= window_30)
        .group_by(func.date(func.timezone("UTC", AnonymousAttempt.attempted_at)))
        .all()
    )
    anon_day_lookup = {r.day: r.sessions for r in anon_day_rows}
    anon_sessions_by_day = [
        AnonSessionDay(
            date=_date_str(today - timedelta(days=29 - i)),
            sessions=anon_day_lookup.get(today - timedelta(days=29 - i), 0),
        )
        for i in range(30)
    ]

    return TrafficOut(
        sources=[TrafficSourceRow(source=r.source, count=r.user_count) for r in rows],
        total_users=total_users,
        users_by_language=users_by_language,
        anon_sessions_total=anon_sessions_total,
        anon_sessions_last_30d=anon_sessions_last_30d,
        anon_attempts_last_30d=anon_attempts_last_30d,
        anon_avg_attempts_per_session=anon_avg_attempts_per_session,
        anon_correct_rate_pct=anon_correct_rate_pct,
        anon_sessions_by_day=anon_sessions_by_day,
    )


# ---------------------------------------------------------------------------
# Lesson / topic completion
# ---------------------------------------------------------------------------


class TopicCompletionRow(BaseModel):
    topic_title: str
    level: str | None
    is_premium: bool
    lessons_total: int
    lessons_started: int  # distinct lessons with at least one progress row
    lessons_completed: int  # distinct lessons with completed=True
    completion_pct: float  # 0–100
    avg_score: float | None  # average score across completed lessons, or null


class CompletionOut(BaseModel):
    overall_started: int  # total lesson-starts across all users
    overall_completed: int  # total lesson-completions across all users
    overall_completion_pct: float
    topics: list[TopicCompletionRow]


class ReferralWeekRow(BaseModel):
    week: str  # "YYYY-WW" ISO week label
    count: int


class TopReferrerRow(BaseModel):
    email: str
    referral_count: int
    rewarded_count: int


class ReferralOut(BaseModel):
    total_referrers: int
    total_referrals: int
    referral_rate_pct: float  # total_referrers / total_users * 100, 1dp
    rewarded_count: int
    reward_redemption_rate_pct: float  # rewarded / total_referrals * 100, 1dp
    referrals_by_week: list[ReferralWeekRow]  # last 8 calendar weeks, ascending
    top_referrers: list[TopReferrerRow]  # top 10 by referral_count


@router.get("/completion", response_model=CompletionOut)
def get_completion(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> CompletionOut:
    """Return lesson/topic completion rates derived from attempts."""

    # Step 1: exercise IDs that have at least one correct attempt
    correct_ex_ids_sq = (
        sa_select(Attempt.exercise_id)
        .where(Attempt.is_correct.is_(True))
        .distinct()
        .subquery()
    )

    # Step 2: for each lesson, count total exercises and how many are "correct"
    lesson_ex_counts = (
        db.query(
            Exercise.lesson_id.label("lesson_id"),
            func.count(Exercise.id).label("total_ex"),
            func.sum(
                case(
                    (Exercise.id.in_(sa_select(correct_ex_ids_sq.c.exercise_id)), 1),
                    else_=0,
                )
            ).label("correct_ex"),
        )
        .group_by(Exercise.lesson_id)
        .subquery()
    )

    # Step 3: started = any attempt exists; completed = all exercises correct
    started_lessons_sq = (
        sa_select(Exercise.lesson_id)
        .join(Attempt, Attempt.exercise_id == Exercise.id)
        .distinct()
        .subquery()
    )

    completed_lessons_sq = (
        sa_select(lesson_ex_counts.c.lesson_id)
        .where(lesson_ex_counts.c.correct_ex == lesson_ex_counts.c.total_ex)
        .where(lesson_ex_counts.c.total_ex > 0)
        .subquery()
    )

    # Step 4: per-topic aggregation (with Topic.id for avg_score lookup)
    topic_rows_with_id = (
        db.query(
            Topic.id.label("topic_id"),
            Topic.title.label("topic_title"),
            Topic.level.label("level"),
            Topic.is_premium.label("is_premium"),
            func.count(func.distinct(Lesson.id)).label("lessons_total"),
            func.count(
                func.distinct(
                    case(
                        (
                            Lesson.id.in_(sa_select(started_lessons_sq.c.lesson_id)),
                            Lesson.id,
                        ),
                        else_=None,
                    )
                )
            ).label("lessons_started"),
            func.count(
                func.distinct(
                    case(
                        (
                            Lesson.id.in_(sa_select(completed_lessons_sq.c.lesson_id)),
                            Lesson.id,
                        ),
                        else_=None,
                    )
                )
            ).label("lessons_completed"),
        )
        .join(Lesson, Lesson.topic_id == Topic.id)
        .group_by(
            Topic.id, Topic.title, Topic.level, Topic.is_premium, Topic.order_index
        )
        .order_by(Topic.order_index)
        .all()
    )

    # Step 5: avg_score per topic — for started lessons (any attempt), score = correct_ex/total_ex * 100.
    # Using started (not completed) avoids the trivially-100% result that comes from
    # filtering to lessons where correct_ex == total_ex.
    started_lesson_scores = (
        db.query(
            Lesson.topic_id.label("topic_id"),
            (
                func.cast(lesson_ex_counts.c.correct_ex, sa.Float)
                / func.cast(lesson_ex_counts.c.total_ex, sa.Float)
                * 100
            ).label("score"),
        )
        .join(lesson_ex_counts, lesson_ex_counts.c.lesson_id == Lesson.id)
        .filter(Lesson.id.in_(sa_select(started_lessons_sq.c.lesson_id)))
        .filter(lesson_ex_counts.c.total_ex > 0)
        .subquery()
    )
    avg_score_rows = (
        db.query(
            started_lesson_scores.c.topic_id,
            func.avg(started_lesson_scores.c.score).label("avg_score"),
        )
        .group_by(started_lesson_scores.c.topic_id)
        .all()
    )
    avg_score_by_topic = {r.topic_id: float(r.avg_score) for r in avg_score_rows}

    # Step 6: overall stats
    overall_started = sum(r.lessons_started or 0 for r in topic_rows_with_id)
    overall_completed = sum(r.lessons_completed or 0 for r in topic_rows_with_id)
    overall_completion_pct = (
        round(overall_completed / overall_started * 100, 1) if overall_started else 0.0
    )

    # Step 7: assemble response
    topics = []
    for row in topic_rows_with_id:
        started: int = row.lessons_started or 0
        completed: int = row.lessons_completed or 0
        pct = round(completed / started * 100, 1) if started else 0.0
        raw_avg = avg_score_by_topic.get(row.topic_id)
        avg_score = round(raw_avg, 1) if raw_avg is not None else None
        topics.append(
            TopicCompletionRow(
                topic_title=row.topic_title,
                level=row.level.value if row.level else None,
                is_premium=row.is_premium,
                lessons_total=row.lessons_total or 0,
                lessons_started=started,
                lessons_completed=completed,
                completion_pct=pct,
                avg_score=avg_score,
            )
        )

    return CompletionOut(
        overall_started=overall_started,
        overall_completed=overall_completed,
        overall_completion_pct=overall_completion_pct,
        topics=topics,
    )


@router.get("/referral", response_model=ReferralOut)
def get_referral(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ReferralOut:
    """Return referral programme metrics."""
    now = datetime.now(tz=timezone.utc)

    total_users: int = db.query(func.count(User.id)).scalar() or 0
    total_referrals: int = db.query(func.count(Referral.id)).scalar() or 0
    total_referrers: int = (
        db.query(func.count(func.distinct(Referral.referrer_id))).scalar() or 0
    )
    rewarded_count: int = (
        db.query(func.count(Referral.id))
        .filter(Referral.rewarded_at.isnot(None))
        .scalar()
        or 0
    )

    referral_rate_pct = (
        round(total_referrers / total_users * 100, 1) if total_users else 0.0
    )
    reward_redemption_rate_pct = (
        round(rewarded_count / total_referrals * 100, 1) if total_referrals else 0.0
    )

    # Referrals per ISO week — last 8 calendar weeks
    cutoff = now - timedelta(weeks=8)
    week_rows = (
        db.query(
            func.to_char(Referral.created_at, "IYYY-IW").label("week"),
            func.count(Referral.id).label("count"),
        )
        .filter(Referral.created_at >= cutoff)
        .group_by(func.to_char(Referral.created_at, "IYYY-IW"))
        .order_by(func.to_char(Referral.created_at, "IYYY-IW"))
        .all()
    )
    week_lookup = {r.week: r.count for r in week_rows}

    # Build the last 8 ISO weeks in ascending order, filling gaps with 0.
    referrals_by_week: list[ReferralWeekRow] = []
    for weeks_ago in range(7, -1, -1):
        week_dt = now - timedelta(weeks=weeks_ago)
        iso_year, iso_week, _ = week_dt.isocalendar()
        label = f"{iso_year}-{iso_week:02d}"
        referrals_by_week.append(
            ReferralWeekRow(week=label, count=week_lookup.get(label, 0))
        )

    # Top 10 referrers by referral count
    top_rows = (
        db.query(
            User.email.label("email"),
            func.count(Referral.id).label("referral_count"),
            func.sum(case((Referral.rewarded_at.isnot(None), 1), else_=0)).label(
                "rewarded_count"
            ),
        )
        .join(User, Referral.referrer_id == User.id)
        .group_by(User.email)
        .order_by(func.count(Referral.id).desc())
        .limit(10)
        .all()
    )
    top_referrers = [
        TopReferrerRow(
            email=r.email,
            referral_count=r.referral_count,
            rewarded_count=int(r.rewarded_count or 0),
        )
        for r in top_rows
    ]

    return ReferralOut(
        total_referrers=total_referrers,
        total_referrals=total_referrals,
        referral_rate_pct=referral_rate_pct,
        rewarded_count=rewarded_count,
        reward_redemption_rate_pct=reward_redemption_rate_pct,
        referrals_by_week=referrals_by_week,
        top_referrers=top_referrers,
    )
