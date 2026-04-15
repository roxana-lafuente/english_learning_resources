"""
Tests for the admin analytics endpoint.

GET /api/v1/admin/analytics

Covers:
- 401 for unauthenticated requests
- 403 for authenticated non-admin users
- 200 + correct response shape for admin users
- Metric values computed from seeded data
"""

import uuid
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


# ---------------------------------------------------------------------------
# Test classes
# ---------------------------------------------------------------------------


class TestAdminAnalyticsAuth:
    """Authentication and authorisation guards."""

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


class TestAdminAnalyticsShape:
    """Response payload has the expected top-level keys and nested shapes."""

    @pytest.fixture(autouse=True)
    def setup(self, db: Session) -> Generator[None, None, None]:
        admin = _make_user(db, email="shape_admin@test.com", is_admin=True)
        client = _make_client(db, admin)
        resp = client.get("/api/v1/admin/analytics")
        _clear()
        assert resp.status_code == 200
        self.payload = resp.json()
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
            "intent_not_paid",
            "almost_buyer_not_paid",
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
        ):
            assert key in self.payload, f"missing key: {key}"

    def test_subscription_breakdown_has_free_trial_paid(self) -> None:
        sb = self.payload["subscription_breakdown"]
        assert set(sb.keys()) == {"free", "trial", "paid"}

    def test_signups_by_day_is_30_entries(self) -> None:
        assert len(self.payload["signups_by_day"]) == 30

    def test_attempts_by_day_is_30_entries(self) -> None:
        assert len(self.payload["attempts_by_day"]) == 30

    def test_revenue_by_day_is_30_entries(self) -> None:
        assert len(self.payload["revenue_by_day"]) == 30

    def test_daily_count_entries_have_date_and_count(self) -> None:
        entry = self.payload["signups_by_day"][0]
        assert "date" in entry
        assert "count" in entry

    def test_daily_revenue_entries_have_date_and_revenue_usd(self) -> None:
        entry = self.payload["revenue_by_day"][0]
        assert "date" in entry
        assert "revenue_usd" in entry


class TestAdminAnalyticsMetrics:
    """Metric values reflect the data seeded in the test database."""

    def test_total_users_counts_all_users(self, db: Session) -> None:
        admin = _make_user(db, email="mu_admin@test.com", is_admin=True)
        _make_user(db, email="mu_u1@test.com")
        _make_user(db, email="mu_u2@test.com")

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/analytics").json()
        _clear()

        # At least 3 users exist (admin + 2); exact count depends on other fixtures
        assert payload["total_users"] >= 3

    def test_subscription_breakdown_counts_match(self, db: Session) -> None:
        admin = _make_user(db, email="sb_admin@test.com", is_admin=True)
        _make_user(
            db,
            email="sb_paid@test.com",
            subscription_status=SubscriptionStatus.PAID,
        )
        _make_user(
            db,
            email="sb_trial@test.com",
            subscription_status=SubscriptionStatus.TRIAL,
        )

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/analytics").json()
        _clear()

        sb = payload["subscription_breakdown"]
        assert sb["paid"] >= 1
        assert sb["trial"] >= 1

    def test_dau_counts_users_who_attempted_today(self, db: Session) -> None:
        from datetime import datetime, timezone

        admin = _make_user(db, email="dau_admin@test.com", is_admin=True)
        user = _make_user(db, email="dau_user@test.com")

        # Create a minimal exercise to attach the attempt to
        topic = Topic(
            title="DAU Topic",
            slug="dau-topic",
            order_index=99,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="DAU Lesson",
            slug="dau-lesson",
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

        attempt = Attempt(
            user_id=user.id,
            exercise_id=exercise.id,
            user_answer="test",
            is_correct=True,
            attempted_at=datetime.now(timezone.utc),
        )
        db.add(attempt)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/analytics").json()
        _clear()

        assert payload["dau"] >= 1

    def test_intent_not_paid_counts_correctly(self, db: Session) -> None:
        from datetime import datetime, timezone

        admin = _make_user(db, email="inp_admin@test.com", is_admin=True)

        # User with buyer_intent_at set but still free
        buyer = User(
            id=uuid.uuid4(),
            email="inp_buyer@test.com",
            is_admin=False,
            subscription_status=SubscriptionStatus.FREE,
            buyer_intent_at=datetime.now(timezone.utc),
        )
        db.add(buyer)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/analytics").json()
        _clear()

        assert payload["intent_not_paid"] >= 1

    def test_revenue_last_30d_includes_completed_payments(self, db: Session) -> None:
        from datetime import datetime, timezone

        admin = _make_user(db, email="rev_admin@test.com", is_admin=True)
        payer = _make_user(
            db,
            email="rev_payer@test.com",
            subscription_status=SubscriptionStatus.PAID,
        )

        payment = Payment(
            user_id=payer.id,
            amount_usd=9.99,
            status=PaymentStatus.COMPLETED,
            provider_payment_id=f"test-{uuid.uuid4()}",
            paid_at=datetime.now(timezone.utc),
        )
        db.add(payment)
        db.flush()

        client = _make_client(db, admin)
        payload = client.get("/api/v1/admin/analytics").json()
        _clear()

        assert payload["revenue_last_30d_usd"] >= 9.99
        assert payload["payments_last_30d"] >= 1
