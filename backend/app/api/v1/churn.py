"""
Admin churn analytics endpoint.

GET /api/v1/admin/churn — churn, retention, LTV, and at-risk user data.
Requires is_admin=True; all others receive 403.
"""

from datetime import datetime, timedelta, timezone
from collections import defaultdict

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import extract, func
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_admin_user
from app.models.attempt import Attempt
from app.models.payment import Payment, PaymentStatus
from app.models.referral import Referral
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


# ---------------------------------------------------------------------------
# Response schemas
# ---------------------------------------------------------------------------


class ChurnMetrics(BaseModel):
    monthly_churn_rate_pct: float
    churn_after_trial_pct: float
    churn_after_first_payment_pct: float


class EarlyChurnMetrics(BaseModel):
    cancel_before_trial_end_pct: float
    cancel_before_month2_pct: float


class CohortRow(BaseModel):
    month: str  # "YYYY-MM"
    cohort_size: int
    retained_30d: int
    retained_60d: int
    retained_90d: int
    retained_30d_pct: float
    retained_60d_pct: float
    retained_90d_pct: float


class CohortRetentionData(BaseModel):
    cohort_rows: list[CohortRow]


class LtvMetrics(BaseModel):
    avg_subscription_days: float
    avg_monthly_price_usd: float
    monthly_churn_rate_pct: float
    ltv_usd: float


class AttemptBucket(BaseModel):
    bucket: str  # "0-3", "4-10", "10+"
    churned_users: int
    pct_of_churned: float


class SegmentationMetrics(BaseModel):
    churn_by_attempts: list[AttemptBucket]
    aha_churned_pct: float
    no_aha_churned_pct: float
    referral_churn_rate_pct: float
    organic_churn_rate_pct: float


class AtRiskUser(BaseModel):
    user_id: str
    email: str
    days_inactive: int
    last_attempt_at: str | None


class ChurnAnalyticsOut(BaseModel):
    generated_at: str
    churn: ChurnMetrics
    early_churn: EarlyChurnMetrics
    cohort_retention: CohortRetentionData
    ltv: LtvMetrics
    segmentation: SegmentationMetrics
    at_risk_users: list[AtRiskUser]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _round(value: float, decimals: int = 1) -> float:
    return round(value, decimals)


def _pct(numerator: int, denominator: int) -> float:
    return _round(numerator / denominator * 100) if denominator else 0.0


# ---------------------------------------------------------------------------
# Endpoint
# ---------------------------------------------------------------------------


@router.get("/churn", response_model=ChurnAnalyticsOut)
def get_churn_analytics(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_admin_user),
) -> ChurnAnalyticsOut:
    now = datetime.now(timezone.utc)
    window_7 = now - timedelta(days=7)
    window_30 = now - timedelta(days=30)
    window_180 = now - timedelta(days=180)

    # ---- Monthly churn rate ------------------------------------------------
    paid_users: int = (
        db.query(func.count(User.id))
        .filter(User.subscription_status == SubscriptionStatus.PAID)
        .scalar()
        or 0
    )
    cancellations_30d: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.updated_at >= window_30,
        )
        .scalar()
        or 0
    )
    churn_denominator = paid_users + cancellations_30d
    monthly_churn_rate_pct = _pct(cancellations_30d, churn_denominator)

    # ---- Churn after trial -------------------------------------------------
    # Users with a TRIAL subscription who have 0 completed payments.
    total_trial_users: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(Subscription.status == SubscriptionStatusEnum.TRIAL)
        .scalar()
        or 0
    )
    trial_no_payment: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(
            Subscription.status == SubscriptionStatusEnum.TRIAL,
            ~Subscription.user_id.in_(
                db.query(Payment.user_id).filter(
                    Payment.status == PaymentStatus.COMPLETED
                )
            ),
        )
        .scalar()
        or 0
    )
    churn_after_trial_pct = _pct(trial_no_payment, total_trial_users)

    # ---- Churn after first payment -----------------------------------------
    # Users who paid exactly once and have a CANCELED subscription.
    payment_counts_sq = (
        db.query(
            Payment.user_id.label("uid"),
            func.count(Payment.id).label("cnt"),
        )
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .group_by(Payment.user_id)
        .subquery()
    )
    one_payment_and_canceled: int = (
        db.query(func.count(func.distinct(Subscription.user_id)))
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.user_id.in_(
                db.query(payment_counts_sq.c.uid).filter(payment_counts_sq.c.cnt == 1)
            ),
        )
        .scalar()
        or 0
    )
    ever_paid_users: int = (
        db.query(func.count(func.distinct(Payment.user_id)))
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .scalar()
        or 0
    )
    churn_after_first_payment_pct = _pct(one_payment_and_canceled, ever_paid_users)

    # ---- Cancel before trial end -------------------------------------------
    # TRIAL subscriptions where end_date is not null (expired / cancelled).
    total_trial_subs: int = (
        db.query(func.count(Subscription.id))
        .filter(Subscription.status == SubscriptionStatusEnum.TRIAL)
        .scalar()
        or 0
    )
    trial_ended: int = (
        db.query(func.count(Subscription.id))
        .filter(
            Subscription.status == SubscriptionStatusEnum.TRIAL,
            Subscription.end_date.isnot(None),
            Subscription.end_date < now,
        )
        .scalar()
        or 0
    )
    cancel_before_trial_end_pct = _pct(trial_ended, total_trial_subs)

    # ---- Cancel before month 2 ---------------------------------------------
    # CANCELED subscriptions where (end_date - start_date) < 30 days.
    total_canceled: int = (
        db.query(func.count(Subscription.id))
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.end_date.isnot(None),
        )
        .scalar()
        or 0
    )
    canceled_lt_30d: int = (
        db.query(func.count(Subscription.id))
        .filter(
            Subscription.status == SubscriptionStatusEnum.CANCELED,
            Subscription.end_date.isnot(None),
            extract("epoch", Subscription.end_date - Subscription.start_date) / 86400
            < 30,
        )
        .scalar()
        or 0
    )
    cancel_before_month2_pct = _pct(canceled_lt_30d, total_canceled)

    # ---- Cohort retention --------------------------------------------------
    # Fetch non-TRIAL subs started in the last 6 months, post-process in Python.
    sub_rows = (
        db.query(
            Subscription.start_date,
            Subscription.end_date,
        )
        .filter(
            Subscription.status != SubscriptionStatusEnum.TRIAL,
            Subscription.start_date >= window_180,
        )
        .all()
    )

    cohort_map: dict[str, list[tuple[datetime, datetime | None]]] = defaultdict(list)
    for start, end in sub_rows:
        key = start.strftime("%Y-%m")
        cohort_map[key].append((start, end))

    cohort_rows: list[CohortRow] = []
    for month_key in sorted(cohort_map.keys()):
        subs = cohort_map[month_key]
        n = len(subs)

        def _retained(days: int) -> int:
            count = 0
            for start, end in subs:
                threshold = start + timedelta(days=days)
                if end is None or end >= threshold:
                    count += 1
            return count

        r30 = _retained(30)
        r60 = _retained(60)
        r90 = _retained(90)
        cohort_rows.append(
            CohortRow(
                month=month_key,
                cohort_size=n,
                retained_30d=r30,
                retained_60d=r60,
                retained_90d=r90,
                retained_30d_pct=_pct(r30, n),
                retained_60d_pct=_pct(r60, n),
                retained_90d_pct=_pct(r90, n),
            )
        )

    # ---- LTV metrics -------------------------------------------------------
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
    avg_subscription_days = _round(float(avg_days_raw), 1) if avg_days_raw else 0.0

    avg_price_raw = (
        db.query(func.avg(Payment.amount_usd))
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .scalar()
    )
    avg_monthly_price_usd = _round(float(avg_price_raw), 2) if avg_price_raw else 0.0

    ltv_usd = (
        _round(avg_monthly_price_usd / (monthly_churn_rate_pct / 100), 2)
        if monthly_churn_rate_pct > 0
        else 0.0
    )

    # ---- Segmentation: churn by exercises completed ------------------------
    churned_user_ids: list = (
        db.query(func.distinct(Subscription.user_id))
        .filter(Subscription.status == SubscriptionStatusEnum.CANCELED)
        .all()
    )
    churned_uid_set = {row[0] for row in churned_user_ids}
    total_churned = len(churned_uid_set)

    attempt_counts: dict = {}
    if churned_uid_set:
        rows = (
            db.query(Attempt.user_id, func.count(Attempt.id).label("cnt"))
            .filter(Attempt.user_id.in_(churned_uid_set))
            .group_by(Attempt.user_id)
            .all()
        )
        attempt_counts = {uid: cnt for uid, cnt in rows}

    bucket_low = sum(1 for uid in churned_uid_set if attempt_counts.get(uid, 0) <= 3)
    bucket_mid = sum(
        1 for uid in churned_uid_set if 4 <= attempt_counts.get(uid, 0) <= 10
    )
    bucket_high = sum(1 for uid in churned_uid_set if attempt_counts.get(uid, 0) > 10)

    churn_by_attempts = [
        AttemptBucket(
            bucket="0-3",
            churned_users=bucket_low,
            pct_of_churned=_pct(bucket_low, total_churned),
        ),
        AttemptBucket(
            bucket="4-10",
            churned_users=bucket_mid,
            pct_of_churned=_pct(bucket_mid, total_churned),
        ),
        AttemptBucket(
            bucket="10+",
            churned_users=bucket_high,
            pct_of_churned=_pct(bucket_high, total_churned),
        ),
    ]

    aha_reached = sum(1 for uid in churned_uid_set if attempt_counts.get(uid, 0) >= 5)
    aha_churned_pct = _pct(aha_reached, total_churned)
    no_aha_churned_pct = _pct(total_churned - aha_reached, total_churned)

    # ---- Segmentation: churn by referral -----------------------------------
    referred_ids: set = {row[0] for row in db.query(Referral.referred_id).all()}

    referred_churned = len(churned_uid_set & referred_ids)
    organic_churned = len(churned_uid_set - referred_ids)

    ever_paid_ids: set = {
        row[0]
        for row in db.query(func.distinct(Payment.user_id))
        .filter(Payment.status == PaymentStatus.COMPLETED)
        .all()
    }
    referred_ever = len(ever_paid_ids & referred_ids)
    organic_ever = len(ever_paid_ids - referred_ids)

    referral_churn_rate_pct = _pct(referred_churned, referred_ever)
    organic_churn_rate_pct = _pct(organic_churned, organic_ever)

    # ---- At-risk users -----------------------------------------------------
    # Performance note: this query benefits from an index on users.subscription_status.
    # Consider: Index("ix_users_subscription_status", "subscription_status") in User.__table_args__
    # The existing index on attempts.user_id covers the LEFT JOIN on attempts.
    at_risk_rows = (
        db.query(
            User.id,
            User.email,
            func.max(Attempt.attempted_at).label("last_at"),
        )
        .outerjoin(Attempt, Attempt.user_id == User.id)
        .filter(User.subscription_status == SubscriptionStatus.PAID)
        .group_by(User.id, User.email)
        .having(
            (func.max(Attempt.attempted_at) < window_7)
            | func.max(Attempt.attempted_at).is_(None)
        )
        .order_by(func.max(Attempt.attempted_at).asc().nullsfirst())
        .limit(50)
        .all()
    )

    at_risk_users = [
        AtRiskUser(
            user_id=str(uid),
            email=email,
            days_inactive=(now - last_at).days if last_at else 999,
            last_attempt_at=last_at.isoformat() if last_at else None,
        )
        for uid, email, last_at in at_risk_rows
    ]

    return ChurnAnalyticsOut(
        generated_at=now.isoformat(),
        churn=ChurnMetrics(
            monthly_churn_rate_pct=monthly_churn_rate_pct,
            churn_after_trial_pct=churn_after_trial_pct,
            churn_after_first_payment_pct=churn_after_first_payment_pct,
        ),
        early_churn=EarlyChurnMetrics(
            cancel_before_trial_end_pct=cancel_before_trial_end_pct,
            cancel_before_month2_pct=cancel_before_month2_pct,
        ),
        cohort_retention=CohortRetentionData(cohort_rows=cohort_rows),
        ltv=LtvMetrics(
            avg_subscription_days=avg_subscription_days,
            avg_monthly_price_usd=avg_monthly_price_usd,
            monthly_churn_rate_pct=monthly_churn_rate_pct,
            ltv_usd=ltv_usd,
        ),
        segmentation=SegmentationMetrics(
            churn_by_attempts=churn_by_attempts,
            aha_churned_pct=aha_churned_pct,
            no_aha_churned_pct=no_aha_churned_pct,
            referral_churn_rate_pct=referral_churn_rate_pct,
            organic_churn_rate_pct=organic_churn_rate_pct,
        ),
        at_risk_users=at_risk_users,
    )
