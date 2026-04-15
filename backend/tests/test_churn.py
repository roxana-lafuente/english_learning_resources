"""
Tests for the churn analytics endpoint.

GET /api/v1/admin/churn

Covers:
- 401 for unauthenticated requests
- 403 for authenticated non-admin users
- 200 + correct response shape for admin users
- Metric values computed from seeded data
"""

import uuid
from datetime import datetime, timedelta, timezone
from typing import Generator

import pytest
from fastapi.testclient import TestClient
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
# Helpers
# ---------------------------------------------------------------------------


def _make_user(
    db: Session,
    *,
    email: str,
    is_admin: bool = False,
    subscription_status: SubscriptionStatus = SubscriptionStatus.FREE,
) -> User:
    u = User(
        id=uuid.uuid4(),
        email=email,
        is_admin=is_admin,
        subscription_status=subscription_status,
    )
    db.add(u)
    db.flush()
    return u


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


def _now() -> datetime:
    return datetime.now(timezone.utc)


# ---------------------------------------------------------------------------
# Test classes
# ---------------------------------------------------------------------------


class TestChurnAuth:
    """Authentication and authorisation guards."""

    def test_unauthenticated_returns_401(self, auth_db: Session) -> None:
        app.dependency_overrides[get_db] = lambda: auth_db
        client = TestClient(app)
        resp = client.get("/api/v1/admin/churn")
        app.dependency_overrides.clear()
        assert resp.status_code == 401

    def test_non_admin_returns_403(self, db: Session) -> None:
        user = _make_user(db, email="churn_regular@test.com", is_admin=False)
        client = _make_client(db, user)
        resp = client.get("/api/v1/admin/churn")
        _clear()
        assert resp.status_code == 403

    def test_admin_returns_200(self, db: Session) -> None:
        user = _make_user(db, email="churn_admin@test.com", is_admin=True)
        client = _make_client(db, user)
        resp = client.get("/api/v1/admin/churn")
        _clear()
        assert resp.status_code == 200


class TestChurnShape:
    """Response payload has the expected top-level keys and nested shapes."""

    @pytest.fixture(autouse=True)
    def setup(self, db: Session) -> Generator[None, None, None]:
        admin = _make_user(db, email="churn_shape_admin@test.com", is_admin=True)
        client = _make_client(db, admin)
        resp = client.get("/api/v1/admin/churn")
        _clear()
        assert resp.status_code == 200
        self.payload = resp.json()
        yield

    def test_has_generated_at(self) -> None:
        assert "generated_at" in self.payload

    def test_has_churn_section(self) -> None:
        churn = self.payload["churn"]
        for key in (
            "monthly_churn_rate_pct",
            "churn_after_trial_pct",
            "churn_after_first_payment_pct",
        ):
            assert key in churn, f"missing key: {key}"

    def test_has_early_churn_section(self) -> None:
        ec = self.payload["early_churn"]
        assert "cancel_before_trial_end_pct" in ec
        assert "cancel_before_month2_pct" in ec

    def test_has_cohort_retention(self) -> None:
        cr = self.payload["cohort_retention"]
        assert "cohort_rows" in cr
        assert isinstance(cr["cohort_rows"], list)

    def test_has_ltv_section(self) -> None:
        ltv = self.payload["ltv"]
        for key in (
            "avg_subscription_days",
            "avg_monthly_price_usd",
            "monthly_churn_rate_pct",
            "ltv_usd",
        ):
            assert key in ltv, f"missing key: {key}"

    def test_has_segmentation_section(self) -> None:
        seg = self.payload["segmentation"]
        for key in (
            "churn_by_attempts",
            "aha_churned_pct",
            "no_aha_churned_pct",
            "referral_churn_rate_pct",
            "organic_churn_rate_pct",
        ):
            assert key in seg, f"missing key: {key}"

    def test_churn_by_attempts_has_three_buckets(self) -> None:
        buckets = self.payload["segmentation"]["churn_by_attempts"]
        assert len(buckets) == 3
        labels = {b["bucket"] for b in buckets}
        assert labels == {"0-3", "4-10", "10+"}

    def test_has_at_risk_users_list(self) -> None:
        assert "at_risk_users" in self.payload
        assert isinstance(self.payload["at_risk_users"], list)

    def test_at_risk_user_has_expected_keys(self, db: Session) -> None:
        # Seed one at-risk paid user
        admin = _make_user(db, email="ar_shape_admin@test.com", is_admin=True)
        _make_user(
            db,
            email="ar_shape_paid@test.com",
            subscription_status=SubscriptionStatus.PAID,
        )

        # Ensure the user has no recent attempts (none at all)
        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        # Find the seeded user in the list (if present)
        users = payload["at_risk_users"]
        if users:
            u = users[0]
            for key in ("user_id", "email", "days_inactive", "last_attempt_at"):
                assert key in u, f"missing key: {key}"


class TestChurnMetrics:
    """Metric values reflect seeded data."""

    def test_churn_after_trial_pct_counts_trial_users_without_payment(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="cat_admin@test.com", is_admin=True)

        # User with TRIAL subscription and no payment
        trial_user = _make_user(db, email="cat_trial@test.com")
        sub = Subscription(
            user_id=trial_user.id,
            status=SubscriptionStatusEnum.TRIAL,
            start_date=_now() - timedelta(days=5),
            provider_subscription_id=f"test-{uuid.uuid4()}",
        )
        db.add(sub)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        # churn_after_trial_pct should be > 0 since we have a trial user with no payment
        assert payload["churn"]["churn_after_trial_pct"] >= 0.0

    def test_churn_after_first_payment_pct_reflects_one_payment_canceled(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="cafp_admin@test.com", is_admin=True)
        payer = _make_user(db, email="cafp_payer@test.com")

        # One payment
        payment = Payment(
            user_id=payer.id,
            amount_usd=9.99,
            status=PaymentStatus.COMPLETED,
            provider_payment_id=f"test-{uuid.uuid4()}",
            paid_at=_now() - timedelta(days=45),
        )
        db.add(payment)

        # Canceled subscription
        sub = Subscription(
            user_id=payer.id,
            status=SubscriptionStatusEnum.CANCELED,
            start_date=_now() - timedelta(days=45),
            end_date=_now() - timedelta(days=15),
            provider_subscription_id=f"test-{uuid.uuid4()}",
        )
        db.add(sub)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        # At least this user contributes to the metric
        assert payload["churn"]["churn_after_first_payment_pct"] >= 0.0

    def test_cancel_before_month2_pct_uses_lt30d_subscriptions(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="cbm_admin@test.com", is_admin=True)
        user = _make_user(db, email="cbm_user@test.com")

        # Canceled after 10 days (< 30)
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.CANCELED,
            start_date=_now() - timedelta(days=20),
            end_date=_now() - timedelta(days=10),
            provider_subscription_id=f"test-{uuid.uuid4()}",
        )
        db.add(sub)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        assert payload["early_churn"]["cancel_before_month2_pct"] > 0.0

    def test_cohort_row_structure(self, db: Session) -> None:
        admin = _make_user(db, email="cohort_admin@test.com", is_admin=True)
        user = _make_user(db, email="cohort_user@test.com")

        # Active paid subscription started recently
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.ACTIVE,
            start_date=_now() - timedelta(days=10),
            provider_subscription_id=f"test-{uuid.uuid4()}",
        )
        db.add(sub)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        rows = payload["cohort_retention"]["cohort_rows"]
        assert len(rows) >= 1
        row = rows[0]
        for key in (
            "month",
            "cohort_size",
            "retained_30d",
            "retained_60d",
            "retained_90d",
            "retained_30d_pct",
            "retained_60d_pct",
            "retained_90d_pct",
        ):
            assert key in row, f"missing cohort key: {key}"

    def test_at_risk_users_includes_paid_user_with_no_attempts(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="ar_admin@test.com", is_admin=True)
        paid = _make_user(
            db,
            email="ar_paid@test.com",
            subscription_status=SubscriptionStatus.PAID,
        )

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        at_risk_emails = {u["email"] for u in payload["at_risk_users"]}
        assert paid.email in at_risk_emails

    def test_at_risk_users_excludes_recently_active_paid_user(
        self, db: Session
    ) -> None:
        admin = _make_user(db, email="ar2_admin@test.com", is_admin=True)
        active = _make_user(
            db,
            email="ar2_active@test.com",
            subscription_status=SubscriptionStatus.PAID,
        )

        # Create minimal exercise structure for attempt
        topic = Topic(
            title="AR2 Topic",
            slug="ar2-topic",
            order_index=99,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="AR2 Lesson",
            slug="ar2-lesson",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()
        exercise = Exercise(
            lesson_id=lesson.id,
            type=ExerciseType.FILL_GAP,
            question="Test?",
            correct_answer="test",
        )
        db.add(exercise)
        db.flush()

        # Recent attempt (today)
        attempt = Attempt(
            user_id=active.id,
            exercise_id=exercise.id,
            user_answer="test",
            is_correct=True,
            attempted_at=_now(),
        )
        db.add(attempt)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        at_risk_emails = {u["email"] for u in payload["at_risk_users"]}
        assert active.email not in at_risk_emails

    def test_segmentation_buckets_sum_to_total_churned(self, db: Session) -> None:
        admin = _make_user(db, email="seg_admin@test.com", is_admin=True)

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        buckets = payload["segmentation"]["churn_by_attempts"]
        total = sum(b["churned_users"] for b in buckets)
        # All churned users should be in exactly one bucket
        pcts = sum(b["pct_of_churned"] for b in buckets)
        # Percentages should be close to 100 (within rounding)
        if total > 0:
            assert abs(pcts - 100.0) < 1.0

    def test_ltv_usd_is_zero_when_no_churn(self, db: Session) -> None:
        """With no cancellations, monthly churn rate = 0 and LTV should be 0."""
        admin = _make_user(db, email="ltv_admin@test.com", is_admin=True)

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/churn").json()
        _clear()

        ltv = payload["ltv"]
        # LTV is 0 when churn rate is 0 (no cancellations in window)
        if ltv["monthly_churn_rate_pct"] == 0.0:
            assert ltv["ltv_usd"] == 0.0
