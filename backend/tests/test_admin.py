"""
Tests for the admin analytics endpoint.

GET /api/v1/admin/analytics

Covers:
- 401 for unauthenticated requests
- 403 for authenticated non-admin users
- 200 + correct response shape for admin users
- Exact metric values computed from precisely seeded data
"""

import uuid
from datetime import datetime, timedelta, timezone
from typing import Generator
from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.payment import Payment, PaymentStatus
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User


# ---------------------------------------------------------------------------
# Mock GA for every admin test by default so they don't hit the network.
# Individual tests can override with their own patch context.
# ---------------------------------------------------------------------------


@pytest.fixture(autouse=True)
def _mock_ga_visitors():
    with (
        patch("app.api.v1.admin.fetch_funnel_visitors", return_value=None) as m,
        patch("app.api.v1.admin.fetch_bounce_rate", return_value=None),
    ):
        yield m


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _make_user(
    db: Session,
    *,
    email: str,
    is_admin: bool = False,
    subscription_status: SubscriptionStatus = SubscriptionStatus.FREE,
    buyer_intent_at: datetime | None = None,
    almost_buyer_at: datetime | None = None,
) -> User:
    u = User(
        id=uuid.uuid4(),
        email=email,
        is_admin=is_admin,
        subscription_status=subscription_status,
        buyer_intent_at=buyer_intent_at,
        almost_buyer_at=almost_buyer_at,
    )
    db.add(u)
    db.flush()
    return u


def _set_created_at(db: Session, user: User, ts: datetime) -> None:
    """Override server_default created_at for a user row."""
    db.execute(
        text("UPDATE users SET created_at = :ts WHERE id = :id"),
        {"ts": ts, "id": str(user.id)},
    )
    db.flush()


def _make_exercise(db: Session) -> Exercise:
    topic = Topic(
        title=f"T-{uuid.uuid4().hex[:6]}",
        slug=f"t-{uuid.uuid4().hex[:8]}",
        order_index=99,
        level=CEFRLevel.A1,
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id,
        title="L",
        slug=f"l-{uuid.uuid4().hex[:8]}",
        difficulty_level=1,
    )
    db.add(lesson)
    db.flush()
    ex = Exercise(
        lesson_id=lesson.id,
        type=ExerciseType.FILL_GAP,
        question="Q?",
        correct_answer="a",
    )
    db.add(ex)
    db.flush()
    return ex


def _make_attempt(db: Session, user: User, ex: Exercise, at: datetime) -> Attempt:
    a = Attempt(
        user_id=user.id,
        exercise_id=ex.id,
        user_answer="a",
        is_correct=True,
        attempted_at=at,
    )
    db.add(a)
    db.flush()
    return a


def _make_payment(
    db: Session,
    user: User,
    amount: float = 9.99,
    paid_at: datetime | None = None,
    status: PaymentStatus = PaymentStatus.COMPLETED,
) -> Payment:
    p = Payment(
        user_id=user.id,
        amount_usd=amount,
        status=status,
        provider_payment_id=f"test-{uuid.uuid4()}",
        paid_at=paid_at or _now(),
    )
    db.add(p)
    db.flush()
    return p


def _make_subscription(
    db: Session,
    user: User,
    status: SubscriptionStatusEnum,
    start_date: datetime | None = None,
    end_date: datetime | None = None,
    updated_at: datetime | None = None,
) -> Subscription:
    sub = Subscription(
        user_id=user.id,
        status=status,
        start_date=start_date or _now(),
        end_date=end_date,
        provider_subscription_id=f"test-{uuid.uuid4()}",
    )
    db.add(sub)
    db.flush()
    if updated_at is not None:
        db.execute(
            text("UPDATE subscriptions SET updated_at = :ts WHERE id = :id"),
            {"ts": updated_at, "id": str(sub.id)},
        )
        db.flush()
    return sub


def _make_client(db: Session, user: User) -> TestClient:
    def override_db() -> Generator[Session, None, None]:
        yield db

    def override_current_user() -> User:
        return user

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_current_user] = override_current_user
    return TestClient(app)


def _clear() -> None:
    app.dependency_overrides.clear()


def _get(db: Session, user: User) -> dict:
    client = _make_client(db, user)
    resp = client.get("/api/v1/admin/analytics")
    _clear()
    assert resp.status_code == 200
    return resp.json()


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------


class TestAdminAnalyticsAuth:
    def test_unauthenticated_returns_401(self, auth_db: Session) -> None:
        app.dependency_overrides[get_db] = lambda: auth_db
        client = TestClient(app)
        resp = client.get("/api/v1/admin/analytics")
        app.dependency_overrides.clear()
        assert resp.status_code == 401

    def test_non_admin_returns_403(self, db: Session) -> None:
        user = _make_user(db, email="regular@test.com", is_admin=False)
        client = _make_client(db, user)
        resp = client.get("/api/v1/admin/analytics")
        _clear()
        assert resp.status_code == 403

    def test_admin_returns_200(self, db: Session) -> None:
        user = _make_user(db, email="admin@test.com", is_admin=True)
        client = _make_client(db, user)
        resp = client.get("/api/v1/admin/analytics")
        _clear()
        assert resp.status_code == 200


# ---------------------------------------------------------------------------
# Shape
# ---------------------------------------------------------------------------


class TestAdminAnalyticsShape:
    @pytest.fixture(autouse=True)
    def setup(self, db: Session) -> Generator[None, None, None]:
        admin = _make_user(db, email="shape_admin@test.com", is_admin=True)
        self.payload = _get(db, admin)
        yield

    def test_has_generated_at(self) -> None:
        assert "generated_at" in self.payload

    def test_engagement_keys_present(self) -> None:
        for key in (
            "total_users",
            "dau",
            "wau",
            "mau",
            "new_users_last_30d",
            "d7_retention_pct",
            "d14_retention_pct",
            "d21_retention_pct",
            "signups_by_day",
            "attempts_by_day",
        ):
            assert key in self.payload, f"missing key: {key}"

    def test_conversion_keys_present(self) -> None:
        for key in (
            "subscription_breakdown",
            "trial_to_paid_pct",
            "clicked_upgrade_not_paid",
            "started_checkout_not_paid",
            "revenue_last_30d_usd",
            "payments_last_30d",
            "revenue_by_day",
            "active_users_pct",
            "active_users_count",
            "cancellations_last_30d",
            "cancellations_last_30d_pct",
            "cancellations_total",
            "cancellations_total_pct",
            "monthly_churn_rate_pct",
            "monthly_retention_rate_pct",
            "avg_subscription_days",
            "arpu_usd",
            "revenue_total_usd",
            "ltv_usd",
            "avg_attempts_per_active_user",
            "median_attempts_per_active_user",
        ):
            assert key in self.payload, f"missing key: {key}"

    def test_subscription_breakdown_has_free_trial_paid(self) -> None:
        assert set(self.payload["subscription_breakdown"].keys()) == {
            "free",
            "trial",
            "paid",
        }

    def test_signups_by_day_is_30_entries(self) -> None:
        assert len(self.payload["signups_by_day"]) == 30

    def test_attempts_by_day_is_30_entries(self) -> None:
        assert len(self.payload["attempts_by_day"]) == 30

    def test_revenue_by_day_is_30_entries(self) -> None:
        assert len(self.payload["revenue_by_day"]) == 30

    def test_daily_count_entry_shape(self) -> None:
        entry = self.payload["signups_by_day"][0]
        assert "date" in entry and "count" in entry

    def test_daily_revenue_entry_shape(self) -> None:
        entry = self.payload["revenue_by_day"][0]
        assert "date" in entry and "revenue_usd" in entry

    def test_ga_funnel_keys_present(self) -> None:
        # GA-sourced fields are null when GA is mocked to None.
        for key in (
            "funnel_index_visitors_30d",
            "funnel_signup_page_visitors_30d",
            "funnel_index_to_signup_page_pct",
            "funnel_signup_page_to_signup_pct",
            "funnel_index_to_signup_pct",
        ):
            assert key in self.payload, f"missing key: {key}"
            assert self.payload[key] is None
        # Activation step is DB-sourced and stays populated. The shape
        # fixture has one admin user with no attempts.
        assert self.payload["funnel_signed_up_and_practiced_30d"] == 0
        assert self.payload["funnel_signup_to_practice_pct"] == 0.0
        # Bounce rate is GA-sourced; null when GA mocked to None.
        assert self.payload["bounce_rate_30d_pct"] is None


# ---------------------------------------------------------------------------
# Exact metric values
# ---------------------------------------------------------------------------


class TestFunnelConversion:
    """Funnel: index page visitors → signup page visitors → DB signups.

    All five funnel fields are null when GA is unavailable. When GA
    returns data, the step-to-step percentages are computed; the
    "overall" index→signup percent uses DB signup count from the same
    30-day window.
    """

    def test_returns_funnel_pcts_when_ga_has_data(self, db: Session) -> None:
        admin = _make_user(db, email="fn1_admin@x.com", is_admin=True)
        # Two more recent signups → 3 signups in window (with admin)
        _make_user(db, email="fn1_u1@x.com")
        _make_user(db, email="fn1_u2@x.com")

        with patch(
            "app.api.v1.admin.fetch_funnel_visitors",
            return_value={"index": 1000, "signup": 200},
        ):
            payload = _get(db, admin)

        assert payload["funnel_index_visitors_30d"] == 1000
        assert payload["funnel_signup_page_visitors_30d"] == 200
        # 200 / 1000 = 20%
        assert payload["funnel_index_to_signup_page_pct"] == 20.0
        # 3 signups / 200 signup-page visitors = 1.5%
        assert payload["funnel_signup_page_to_signup_pct"] == 1.5
        # 3 signups / 1000 index visitors = 0.3%
        assert payload["funnel_index_to_signup_pct"] == 0.3

    def test_all_null_when_ga_unavailable(self, db: Session) -> None:
        admin = _make_user(db, email="fn2_admin@x.com", is_admin=True)
        with patch("app.api.v1.admin.fetch_funnel_visitors", return_value=None):
            payload = _get(db, admin)
        for key in (
            "funnel_index_visitors_30d",
            "funnel_signup_page_visitors_30d",
            "funnel_index_to_signup_page_pct",
            "funnel_signup_page_to_signup_pct",
            "funnel_index_to_signup_pct",
        ):
            assert payload[key] is None, f"expected null for {key}"
        # The activation step is DB-only and stays populated.
        assert payload["funnel_signed_up_and_practiced_30d"] == 0

    def test_signup_step_null_when_no_signup_page_visitors(self, db: Session) -> None:
        """Index visitors > 0 but no signup page visitors → only the
        index→signup_page step is computable; signup_page→signup is null.
        """
        admin = _make_user(db, email="fn3_admin@x.com", is_admin=True)
        with patch(
            "app.api.v1.admin.fetch_funnel_visitors",
            return_value={"index": 500, "signup": 0},
        ):
            payload = _get(db, admin)

        assert payload["funnel_index_visitors_30d"] == 500
        assert payload["funnel_signup_page_visitors_30d"] == 0
        assert payload["funnel_index_to_signup_page_pct"] == 0.0
        assert payload["funnel_signup_page_to_signup_pct"] is None
        # 1 signup (admin) / 500 = 0.2%
        assert payload["funnel_index_to_signup_pct"] == 0.2

    def test_index_steps_null_when_no_index_visitors(self, db: Session) -> None:
        admin = _make_user(db, email="fn4_admin@x.com", is_admin=True)
        with patch(
            "app.api.v1.admin.fetch_funnel_visitors",
            return_value={"index": 0, "signup": 0},
        ):
            payload = _get(db, admin)

        assert payload["funnel_index_visitors_30d"] == 0
        assert payload["funnel_signup_page_visitors_30d"] == 0
        # Can't divide by 0 — these stay null
        assert payload["funnel_index_to_signup_page_pct"] is None
        assert payload["funnel_signup_page_to_signup_pct"] is None
        assert payload["funnel_index_to_signup_pct"] is None

    def test_signup_to_practice_counts_only_authenticated_attempts(
        self, db: Session
    ) -> None:
        """Of the users who signed up in the last 30 days, only those
        with at least one Attempt are counted as 'practiced'. The Attempt
        model is user-scoped, so anonymous A1 sessions are inherently
        excluded.
        """
        admin = _make_user(db, email="fn5_admin@x.com", is_admin=True)
        practiced_a = _make_user(db, email="fn5_practiced_a@x.com")
        practiced_b = _make_user(db, email="fn5_practiced_b@x.com")
        _make_user(db, email="fn5_signed_no_practice@x.com")

        ex = _make_exercise(db)
        _make_attempt(db, practiced_a, ex, _now())
        # Multiple attempts from same user count as one
        _make_attempt(db, practiced_a, ex, _now() - timedelta(hours=1))
        _make_attempt(db, practiced_b, ex, _now())

        payload = _get(db, admin)

        # 4 signups in window (admin + 3 others), 2 of them practiced.
        assert payload["new_users_last_30d"] == 4
        assert payload["funnel_signed_up_and_practiced_30d"] == 2
        # 2 / 4 = 50.0%
        assert payload["funnel_signup_to_practice_pct"] == 50.0

    def test_signup_to_practice_pct_null_when_no_signups(self, db: Session) -> None:
        """If no one signed up in the window, the percentage is null
        (avoid divide-by-zero) and the count is 0."""
        # Admin must exist to make the request, but predate the window.
        admin = _make_user(db, email="fn6_admin@x.com", is_admin=True)
        _set_created_at(db, admin, _now() - timedelta(days=60))

        payload = _get(db, admin)

        assert payload["new_users_last_30d"] == 0
        assert payload["funnel_signed_up_and_practiced_30d"] == 0
        assert payload["funnel_signup_to_practice_pct"] is None

    def test_bounce_rate_passed_through_from_ga(self, db: Session) -> None:
        admin = _make_user(db, email="fn_bounce@x.com", is_admin=True)
        with patch("app.api.v1.admin.fetch_bounce_rate", return_value=42.5):
            payload = _get(db, admin)
        assert payload["bounce_rate_30d_pct"] == 42.5

    def test_signup_to_practice_excludes_pre_window_signups(self, db: Session) -> None:
        """Users who signed up before the 30-day window don't count toward
        the activation rate even if they have attempts."""
        admin = _make_user(db, email="fn7_admin@x.com", is_admin=True)
        old_user = _make_user(db, email="fn7_old@x.com")
        _set_created_at(db, old_user, _now() - timedelta(days=60))

        ex = _make_exercise(db)
        _make_attempt(db, old_user, ex, _now())  # in 30d but user is old

        payload = _get(db, admin)

        assert payload["new_users_last_30d"] == 1  # only admin
        # Admin has no attempts; old_user signed up outside window
        assert payload["funnel_signed_up_and_practiced_30d"] == 0
        assert payload["funnel_signup_to_practice_pct"] == 0.0


class TestAdminMetricsExact:
    """
    Each test seeds exactly the data it needs and asserts exact values.
    Because each test runs in a rolled-back transaction, the DB is empty
    at the start of every test.
    """

    # ---- total_users --------------------------------------------------------

    def test_total_users_exact(self, db: Session) -> None:
        admin = _make_user(db, email="tu_admin@x.com", is_admin=True)
        _make_user(db, email="tu_u1@x.com")
        _make_user(db, email="tu_u2@x.com")
        payload = _get(db, admin)
        assert payload["total_users"] == 3

    # ---- DAU / WAU / MAU ----------------------------------------------------

    def test_dau_only_counts_today(self, db: Session) -> None:
        admin = _make_user(db, email="dau_admin@x.com", is_admin=True)
        u_today = _make_user(db, email="dau_today@x.com")
        u_yesterday = _make_user(db, email="dau_yesterday@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, u_today, ex, _now())
        _make_attempt(db, u_yesterday, ex, _now() - timedelta(days=1))
        payload = _get(db, admin)
        assert payload["dau"] == 1

    def test_wau_counts_last_7_days_only(self, db: Session) -> None:
        admin = _make_user(db, email="wau_admin@x.com", is_admin=True)
        u_in = _make_user(db, email="wau_in@x.com")
        u_out = _make_user(db, email="wau_out@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, u_in, ex, _now() - timedelta(days=6))
        _make_attempt(db, u_out, ex, _now() - timedelta(days=8))
        payload = _get(db, admin)
        assert payload["wau"] == 1

    def test_mau_counts_last_30_days_only(self, db: Session) -> None:
        admin = _make_user(db, email="mau_admin@x.com", is_admin=True)
        u_in = _make_user(db, email="mau_in@x.com")
        u_out = _make_user(db, email="mau_out@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, u_in, ex, _now() - timedelta(days=29))
        _make_attempt(db, u_out, ex, _now() - timedelta(days=31))
        payload = _get(db, admin)
        assert payload["mau"] == 1

    def test_dau_deduplicates_multiple_attempts_same_user(self, db: Session) -> None:
        admin = _make_user(db, email="dau_dedup_admin@x.com", is_admin=True)
        u = _make_user(db, email="dau_dedup@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, u, ex, _now())
        _make_attempt(db, u, ex, _now())
        payload = _get(db, admin)
        assert payload["dau"] == 1

    # ---- new_users_last_30d -------------------------------------------------

    def test_new_users_last_30d_excludes_older_users(self, db: Session) -> None:
        admin = _make_user(db, email="nu_admin@x.com", is_admin=True)
        _make_user(db, email="nu_recent@x.com")
        old = _make_user(db, email="nu_old@x.com")
        _set_created_at(db, old, _now() - timedelta(days=31))
        # admin and recent were created now (within 30d); old is outside
        payload = _get(db, admin)
        assert payload["new_users_last_30d"] == 2  # admin + recent

    # ---- D7 / D14 / D21 retention -------------------------------------------

    def test_d7_retention_pct_exact(self, db: Session) -> None:
        # Cohort: signed up 14–7 days ago. 2 users in cohort, 1 retained.
        admin = _make_user(db, email="d7_admin@x.com", is_admin=True)
        retained = _make_user(db, email="d7_retained@x.com")
        churned = _make_user(db, email="d7_churned@x.com")
        # Place both users in the cohort window (10 days ago → within 14-7 range)
        _set_created_at(db, retained, _now() - timedelta(days=10))
        _set_created_at(db, churned, _now() - timedelta(days=10))
        # Only retained made an attempt in the last 7 days
        ex = _make_exercise(db)
        _make_attempt(db, retained, ex, _now() - timedelta(days=3))
        payload = _get(db, admin)
        assert payload["d7_retention_pct"] == 50.0

    def test_d7_retention_pct_zero_when_no_cohort(self, db: Session) -> None:
        admin = _make_user(db, email="d7z_admin@x.com", is_admin=True)
        payload = _get(db, admin)
        assert payload["d7_retention_pct"] == 0.0

    def test_d14_retention_pct_exact(self, db: Session) -> None:
        # Cohort: signed up 28–14 days ago. 2 users, 1 retained in last 14 days.
        admin = _make_user(db, email="d14_admin@x.com", is_admin=True)
        retained = _make_user(db, email="d14_retained@x.com")
        churned = _make_user(db, email="d14_churned@x.com")
        _set_created_at(db, retained, _now() - timedelta(days=20))
        _set_created_at(db, churned, _now() - timedelta(days=20))
        ex = _make_exercise(db)
        _make_attempt(db, retained, ex, _now() - timedelta(days=10))
        payload = _get(db, admin)
        assert payload["d14_retention_pct"] == 50.0

    def test_d21_retention_pct_exact(self, db: Session) -> None:
        # Cohort: signed up 42–21 days ago. 2 users, 1 retained in last 21 days.
        admin = _make_user(db, email="d21_admin@x.com", is_admin=True)
        retained = _make_user(db, email="d21_retained@x.com")
        churned = _make_user(db, email="d21_churned@x.com")
        _set_created_at(db, retained, _now() - timedelta(days=30))
        _set_created_at(db, churned, _now() - timedelta(days=30))
        ex = _make_exercise(db)
        _make_attempt(db, retained, ex, _now() - timedelta(days=15))
        payload = _get(db, admin)
        assert payload["d21_retention_pct"] == 50.0

    # ---- subscription_breakdown ---------------------------------------------

    def test_subscription_breakdown_exact(self, db: Session) -> None:
        admin = _make_user(db, email="sb_admin@x.com", is_admin=True)
        _make_user(
            db, email="sb_free1@x.com", subscription_status=SubscriptionStatus.FREE
        )
        _make_user(
            db, email="sb_free2@x.com", subscription_status=SubscriptionStatus.FREE
        )
        _make_user(
            db, email="sb_trial@x.com", subscription_status=SubscriptionStatus.TRIAL
        )
        _make_user(
            db, email="sb_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        payload = _get(db, admin)
        sb = payload["subscription_breakdown"]
        # admin counts as free (default)
        assert sb["free"] == 3
        assert sb["trial"] == 1
        assert sb["paid"] == 1

    # ---- trial_to_paid_pct --------------------------------------------------

    def test_trial_to_paid_pct_exact(self, db: Session) -> None:
        # 2 users ever trialled, 1 completed a payment → 50%
        admin = _make_user(db, email="ttp_admin@x.com", is_admin=True)
        u1 = _make_user(db, email="ttp_u1@x.com")
        u2 = _make_user(db, email="ttp_u2@x.com")
        _make_subscription(db, u1, SubscriptionStatusEnum.TRIAL)
        _make_subscription(db, u2, SubscriptionStatusEnum.TRIAL)
        _make_payment(db, u1)
        payload = _get(db, admin)
        assert payload["trial_to_paid_pct"] == 50.0

    def test_trial_to_paid_pct_zero_when_no_trials(self, db: Session) -> None:
        admin = _make_user(db, email="ttp0_admin@x.com", is_admin=True)
        payload = _get(db, admin)
        assert payload["trial_to_paid_pct"] == 0.0

    # ---- clicked upgrade / started checkout --------------------------------

    def test_clicked_upgrade_not_paid_exact(self, db: Session) -> None:
        admin = _make_user(db, email="inp_admin@x.com", is_admin=True)
        _make_user(db, email="inp_buyer@x.com", buyer_intent_at=_now())
        _make_user(db, email="inp_no_intent@x.com")
        # paid user with intent should not count
        _make_user(
            db,
            email="inp_paid@x.com",
            subscription_status=SubscriptionStatus.PAID,
            buyer_intent_at=_now(),
        )
        payload = _get(db, admin)
        assert payload["clicked_upgrade_not_paid"] == 1

    def test_started_checkout_not_paid_exact(self, db: Session) -> None:
        admin = _make_user(db, email="abp_admin@x.com", is_admin=True)
        _make_user(db, email="abp_buyer@x.com", almost_buyer_at=_now())
        _make_user(db, email="abp_none@x.com")
        _make_user(
            db,
            email="abp_paid@x.com",
            subscription_status=SubscriptionStatus.PAID,
            almost_buyer_at=_now(),
        )
        payload = _get(db, admin)
        assert payload["started_checkout_not_paid"] == 1

    # ---- cancellations ------------------------------------------------------

    def test_cancellations_last_30d_exact(self, db: Session) -> None:
        admin = _make_user(db, email="cl30_admin@x.com", is_admin=True)
        u_recent = _make_user(db, email="cl30_recent@x.com")
        u_old = _make_user(db, email="cl30_old@x.com")
        # Recent cancellation (updated_at defaults to now → within 30d)
        _make_subscription(db, u_recent, SubscriptionStatusEnum.CANCELED)
        # Old cancellation (updated_at set to 40 days ago)
        _make_subscription(
            db,
            u_old,
            SubscriptionStatusEnum.CANCELED,
            updated_at=_now() - timedelta(days=40),
        )
        payload = _get(db, admin)
        assert payload["cancellations_last_30d"] == 1

    def test_cancellations_total_exact(self, db: Session) -> None:
        admin = _make_user(db, email="ct_admin@x.com", is_admin=True)
        u1 = _make_user(db, email="ct_u1@x.com")
        u2 = _make_user(db, email="ct_u2@x.com")
        _make_subscription(db, u1, SubscriptionStatusEnum.CANCELED)
        _make_subscription(db, u2, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["cancellations_total"] == 2

    def test_cancellations_pct_of_ever_paid(self, db: Session) -> None:
        # 1 cancellation, 2 ever-paid users → 50%
        admin = _make_user(db, email="cpct_admin@x.com", is_admin=True)
        u1 = _make_user(db, email="cpct_u1@x.com")
        u2 = _make_user(db, email="cpct_u2@x.com")
        _make_payment(db, u1)
        _make_payment(db, u2)
        _make_subscription(db, u1, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["cancellations_total_pct"] == 50.0

    def test_cancellations_pct_zero_when_no_payments(self, db: Session) -> None:
        admin = _make_user(db, email="cpct0_admin@x.com", is_admin=True)
        u = _make_user(db, email="cpct0_u@x.com")
        _make_subscription(db, u, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["cancellations_total_pct"] == 0.0

    # ---- monthly churn / retention ------------------------------------------

    def test_monthly_churn_rate_pct_exact(self, db: Session) -> None:
        # 1 paid user + 1 cancellation in 30d → churn = 1 / (1+1) * 100 = 50%
        admin = _make_user(db, email="mcr_admin@x.com", is_admin=True)
        _make_user(
            db, email="mcr_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        churned = _make_user(db, email="mcr_churned@x.com")
        _make_subscription(db, churned, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["monthly_churn_rate_pct"] == 50.0

    def test_monthly_retention_rate_pct_is_complement_of_churn(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="mrr_admin@x.com", is_admin=True)
        _make_user(
            db, email="mrr_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        churned = _make_user(db, email="mrr_churned@x.com")
        _make_subscription(db, churned, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["monthly_retention_rate_pct"] == round(
            100.0 - payload["monthly_churn_rate_pct"], 1
        )

    def test_monthly_churn_zero_with_no_cancellations(self, db: Session) -> None:
        admin = _make_user(db, email="mcr0_admin@x.com", is_admin=True)
        _make_user(
            db, email="mcr0_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        payload = _get(db, admin)
        assert payload["monthly_churn_rate_pct"] == 0.0
        assert payload["monthly_retention_rate_pct"] == 100.0

    # ---- avg_subscription_days ----------------------------------------------

    def test_avg_subscription_days_exact(self, db: Session) -> None:
        admin = _make_user(db, email="asd_admin@x.com", is_admin=True)
        u = _make_user(db, email="asd_u@x.com")
        start = _now() - timedelta(days=30)
        end = _now() - timedelta(days=10)  # 20 days
        _make_subscription(
            db, u, SubscriptionStatusEnum.CANCELED, start_date=start, end_date=end
        )
        payload = _get(db, admin)
        assert payload["avg_subscription_days"] == 20.0

    def test_avg_subscription_days_zero_when_no_canceled_subs(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="asd0_admin@x.com", is_admin=True)
        payload = _get(db, admin)
        assert payload["avg_subscription_days"] == 0.0

    # ---- revenue metrics ----------------------------------------------------

    def test_revenue_last_30d_includes_only_recent_completed(self, db: Session) -> None:
        admin = _make_user(db, email="rev_admin@x.com", is_admin=True)
        u = _make_user(
            db, email="rev_u@x.com", subscription_status=SubscriptionStatus.PAID
        )
        _make_payment(db, u, amount=10.00, paid_at=_now() - timedelta(days=5))
        _make_payment(db, u, amount=20.00, paid_at=_now() - timedelta(days=40))
        _make_payment(db, u, amount=5.00, status=PaymentStatus.FAILED)
        payload = _get(db, admin)
        assert payload["revenue_last_30d_usd"] == 10.00

    def test_payments_last_30d_exact(self, db: Session) -> None:
        admin = _make_user(db, email="pld_admin@x.com", is_admin=True)
        u = _make_user(db, email="pld_u@x.com")
        _make_payment(db, u, paid_at=_now() - timedelta(days=5))
        _make_payment(db, u, paid_at=_now() - timedelta(days=5))
        _make_payment(db, u, paid_at=_now() - timedelta(days=40))
        payload = _get(db, admin)
        assert payload["payments_last_30d"] == 2

    def test_revenue_total_usd_sums_all_completed(self, db: Session) -> None:
        admin = _make_user(db, email="rtot_admin@x.com", is_admin=True)
        u = _make_user(db, email="rtot_u@x.com")
        _make_payment(db, u, amount=10.00, paid_at=_now() - timedelta(days=5))
        _make_payment(db, u, amount=20.00, paid_at=_now() - timedelta(days=40))
        _make_payment(db, u, amount=5.00, status=PaymentStatus.FAILED)
        payload = _get(db, admin)
        assert payload["revenue_total_usd"] == 30.00

    def test_revenue_by_day_contains_entry_for_today(self, db: Session) -> None:
        admin = _make_user(db, email="rbd_admin@x.com", is_admin=True)
        u = _make_user(db, email="rbd_u@x.com")
        _make_payment(db, u, amount=7.50, paid_at=_now())
        payload = _get(db, admin)
        today_str = datetime.now(timezone.utc).date().isoformat()
        today_entry = next(
            (e for e in payload["revenue_by_day"] if e["date"] == today_str), None
        )
        assert today_entry is not None
        assert today_entry["revenue_usd"] == 7.5

    # ---- ARPU and LTV -------------------------------------------------------

    def test_arpu_usd_exact(self, db: Session) -> None:
        # 2 paid users, $20 revenue in 30d → ARPU = $10
        admin = _make_user(db, email="arpu_admin@x.com", is_admin=True)
        u1 = _make_user(
            db, email="arpu_u1@x.com", subscription_status=SubscriptionStatus.PAID
        )
        u2 = _make_user(
            db, email="arpu_u2@x.com", subscription_status=SubscriptionStatus.PAID
        )
        _make_payment(db, u1, amount=10.00)
        _make_payment(db, u2, amount=10.00)
        payload = _get(db, admin)
        assert payload["arpu_usd"] == 10.00

    def test_arpu_zero_when_no_paid_users(self, db: Session) -> None:
        admin = _make_user(db, email="arpu0_admin@x.com", is_admin=True)
        payload = _get(db, admin)
        assert payload["arpu_usd"] == 0.0

    def test_ltv_usd_exact(self, db: Session) -> None:
        # 1 paid user, $10 revenue → ARPU = $10
        # 1 cancellation in 30d → churn = 1/(1+1)*100 = 50%
        # LTV = 10 / 0.5 = $20
        admin = _make_user(db, email="ltv_admin@x.com", is_admin=True)
        paid = _make_user(
            db, email="ltv_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        churned = _make_user(db, email="ltv_churned@x.com")
        _make_payment(db, paid, amount=10.00)
        _make_subscription(db, churned, SubscriptionStatusEnum.CANCELED)
        payload = _get(db, admin)
        assert payload["ltv_usd"] == 20.00

    def test_ltv_usd_zero_when_no_churn(self, db: Session) -> None:
        admin = _make_user(db, email="ltv0_admin@x.com", is_admin=True)
        paid = _make_user(
            db, email="ltv0_paid@x.com", subscription_status=SubscriptionStatus.PAID
        )
        _make_payment(db, paid, amount=10.00)
        payload = _get(db, admin)
        assert payload["ltv_usd"] == 0.0

    # ---- active users -------------------------------------------------------

    def test_active_users_count_exact(self, db: Session) -> None:
        admin = _make_user(db, email="au_admin@x.com", is_admin=True)
        active = _make_user(db, email="au_active@x.com")
        _make_user(db, email="au_inactive@x.com")
        ex = _make_exercise(db)
        _make_attempt(
            db, active, ex, _now() - timedelta(days=60)
        )  # old but still counts
        payload = _get(db, admin)
        assert payload["active_users_count"] == 1

    def test_active_users_pct_exact(self, db: Session) -> None:
        # 3 total users, 1 active → 33.3%
        admin = _make_user(db, email="aupct_admin@x.com", is_admin=True)
        active = _make_user(db, email="aupct_active@x.com")
        _make_user(db, email="aupct_inactive@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, active, ex, _now())
        payload = _get(db, admin)
        assert payload["active_users_count"] == 1
        assert payload["active_users_pct"] == round(1 / 3 * 100, 1)

    # ---- attempts per active user (mean + median) ---------------------------

    def test_attempts_per_active_user_null_when_no_active_users(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="apu_none_admin@x.com", is_admin=True)
        _make_user(db, email="apu_inactive@x.com")
        payload = _get(db, admin)
        assert payload["avg_attempts_per_active_user"] is None
        assert payload["median_attempts_per_active_user"] is None

    def test_attempts_per_active_user_skews_to_median(self, db: Session) -> None:
        """Three active users with 1, 2, 100 attempts: mean = 34.3,
        median = 2. Demonstrates why both are useful."""
        admin = _make_user(db, email="apu_admin@x.com", is_admin=True)
        u1 = _make_user(db, email="apu_u1@x.com")
        u2 = _make_user(db, email="apu_u2@x.com")
        u3 = _make_user(db, email="apu_u3@x.com")
        # An inactive user must not influence the scope (still 3 active).
        _make_user(db, email="apu_inactive@x.com")

        ex = _make_exercise(db)
        for _ in range(1):
            _make_attempt(db, u1, ex, _now())
        for _ in range(2):
            _make_attempt(db, u2, ex, _now())
        for _ in range(100):
            _make_attempt(db, u3, ex, _now())

        payload = _get(db, admin)
        assert payload["active_users_count"] == 3
        # mean = (1 + 2 + 100) / 3 = 34.333... → 34.3
        assert payload["avg_attempts_per_active_user"] == 34.3
        assert payload["median_attempts_per_active_user"] == 2

    # ---- time-series charts -------------------------------------------------

    def test_signups_by_day_counts_todays_signup(self, db: Session) -> None:
        admin = _make_user(db, email="sbd_admin@x.com", is_admin=True)
        # admin was created today; check today's entry
        today_str = datetime.now(timezone.utc).date().isoformat()
        payload = _get(db, admin)
        today_entry = next(
            (e for e in payload["signups_by_day"] if e["date"] == today_str), None
        )
        assert today_entry is not None
        assert today_entry["count"] >= 1

    def test_attempts_by_day_counts_todays_attempts(self, db: Session) -> None:
        admin = _make_user(db, email="abd_admin@x.com", is_admin=True)
        u = _make_user(db, email="abd_u@x.com")
        ex = _make_exercise(db)
        _make_attempt(db, u, ex, _now())
        _make_attempt(db, u, ex, _now())
        today_str = datetime.now(timezone.utc).date().isoformat()
        payload = _get(db, admin)
        today_entry = next(
            (e for e in payload["attempts_by_day"] if e["date"] == today_str), None
        )
        assert today_entry is not None
        assert today_entry["count"] == 2

    def test_signups_by_day_excludes_old_signups(self, db: Session) -> None:
        admin = _make_user(db, email="sbdold_admin@x.com", is_admin=True)
        old = _make_user(db, email="sbdold_u@x.com")
        _set_created_at(db, old, _now() - timedelta(days=40))
        payload = _get(db, admin)
        total = sum(e["count"] for e in payload["signups_by_day"])
        assert total == 1  # only admin (created today)
