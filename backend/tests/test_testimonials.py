"""Tests for POST /api/v1/testimonials and GET /api/v1/testimonials/me/status."""

import uuid
from datetime import datetime, timedelta, timezone

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.testimonial import Testimonial as TestimonialModel
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.api.v1.testimonials import QUALIFY_ATTEMPTS, REWARD_DAYS, MIN_RATING_FOR_REWARD


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _free_user(db: Session) -> User:
    user = User(
        id=uuid.uuid4(),
        email=f"tmn-{uuid.uuid4()}@example.com",
        subscription_status=SubscriptionStatus.FREE,
    )
    db.add(user)
    db.flush()
    return user


def _client_for(db: Session, user: User) -> TestClient:
    def override_db():
        yield db

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_current_user] = lambda: user
    return TestClient(app)


def _seed_attempts(db: Session, user: User, count: int) -> None:
    """Seed `count` correct attempt rows for the given user."""
    topic = Topic(
        title="Test Topic",
        slug=f"test-topic-{uuid.uuid4()}",
        order_index=1,
        level=CEFRLevel.A1,
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id,
        title="Test Lesson",
        slug=f"test-lesson-{uuid.uuid4()}",
        difficulty_level=1,
    )
    db.add(lesson)
    db.flush()
    for _ in range(count):
        exercise = Exercise(
            lesson_id=lesson.id,
            type=ExerciseType.FILL_GAP,
            question="Test?",
            correct_answer="answer",
        )
        db.add(exercise)
        db.flush()
        db.add(
            Attempt(
                user_id=user.id,
                exercise_id=exercise.id,
                is_correct=True,
                user_answer="answer",
            )
        )
    db.flush()


# ---------------------------------------------------------------------------
# POST /api/v1/testimonials
# ---------------------------------------------------------------------------


class TestSubmitTestimonial:
    def test_high_rating_creates_trial_subscription(self, auth_db: Session) -> None:
        """Rating >= MIN_RATING_FOR_REWARD grants a 30-day TRIAL subscription."""
        user = _free_user(auth_db)
        client = _client_for(auth_db, user)
        before = datetime.now(timezone.utc)

        resp = client.post(
            "/api/v1/testimonials",
            json={
                "rating": MIN_RATING_FOR_REWARD,
                "text": "Great app!",
                "consent": True,
            },
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 201
        data = resp.json()
        assert data["rewarded"] is True
        assert data["reward_days"] == REWARD_DAYS

        # Subscription row created with correct duration
        sub = (
            auth_db.query(Subscription)
            .filter(
                Subscription.user_id == user.id,
                Subscription.status == SubscriptionStatusEnum.TRIAL,
            )
            .first()
        )
        assert sub is not None
        assert sub.provider == "testimonial"
        assert sub.end_date is not None
        expected_end = before + timedelta(days=REWARD_DAYS)
        delta = abs((sub.end_date - expected_end).total_seconds())
        assert delta < 5  # within 5 seconds of expected

        # User status upgraded from FREE to TRIAL
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.TRIAL

    def test_five_star_rating_also_grants_trial(self, auth_db: Session) -> None:
        """Maximum rating also triggers the reward."""
        user = _free_user(auth_db)
        client = _client_for(auth_db, user)

        resp = client.post(
            "/api/v1/testimonials",
            json={"rating": 5, "text": "Love it", "consent": False},
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 201
        assert resp.json()["rewarded"] is True

        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.TRIAL

    def test_low_rating_does_not_grant_trial(self, auth_db: Session) -> None:
        """Rating below MIN_RATING_FOR_REWARD gives no reward."""
        user = _free_user(auth_db)
        client = _client_for(auth_db, user)

        resp = client.post(
            "/api/v1/testimonials",
            json={"rating": MIN_RATING_FOR_REWARD - 1, "text": "Not great"},
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 201
        data = resp.json()
        assert data["rewarded"] is False
        assert data["reward_days"] == 0

        # No subscription created
        sub = (
            auth_db.query(Subscription).filter(Subscription.user_id == user.id).first()
        )
        assert sub is None

        # User stays FREE
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.FREE

    def test_existing_trial_is_extended_not_duplicated(self, auth_db: Session) -> None:
        """When a TRIAL sub already exists, its end_date is extended by REWARD_DAYS."""
        user = _free_user(auth_db)
        now = datetime.now(timezone.utc)
        original_end = now + timedelta(days=10)
        existing_sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.TRIAL,
            provider="registration",
            provider_subscription_id=f"reg-{user.id}",
            start_date=now - timedelta(days=5),
            end_date=original_end,
        )
        auth_db.add(existing_sub)
        auth_db.flush()

        client = _client_for(auth_db, user)
        resp = client.post(
            "/api/v1/testimonials",
            json={"rating": 5, "text": "Amazing"},
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 201

        # Only one TRIAL subscription should exist
        subs = (
            auth_db.query(Subscription)
            .filter(
                Subscription.user_id == user.id,
                Subscription.status == SubscriptionStatusEnum.TRIAL,
            )
            .all()
        )
        assert len(subs) == 1

        auth_db.refresh(existing_sub)
        assert existing_sub.end_date is not None
        expected_end = original_end + timedelta(days=REWARD_DAYS)
        delta = abs((existing_sub.end_date - expected_end).total_seconds())
        assert delta < 5

    def test_paid_user_status_unchanged_after_testimonial(
        self, auth_db: Session
    ) -> None:
        """A PAID user who submits a testimonial stays PAID (not downgraded to TRIAL).

        The user must have an ACTIVE subscription row so that sync_access_level
        derives PAID from the subscriptions table.
        """
        now = datetime.now(timezone.utc)
        user = User(
            id=uuid.uuid4(),
            email=f"paid-{uuid.uuid4()}@example.com",
            subscription_status=SubscriptionStatus.PAID,
        )
        auth_db.add(user)
        auth_db.flush()
        auth_db.add(
            Subscription(
                user_id=user.id,
                status=SubscriptionStatusEnum.ACTIVE,
                provider="paypal",
                provider_subscription_id=f"sub-{user.id}",
                start_date=now - timedelta(days=10),
            )
        )
        auth_db.flush()

        client = _client_for(auth_db, user)
        resp = client.post(
            "/api/v1/testimonials",
            json={"rating": 5, "text": "Excellent"},
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 201
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

    def test_duplicate_submission_returns_409(self, auth_db: Session) -> None:
        """Second submission from the same user is rejected."""
        user = _free_user(auth_db)
        auth_db.add(
            TestimonialModel(
                user_id=user.id,
                rating=5,
                text="Already submitted",
                consent=True,
                is_published=False,
            )
        )
        auth_db.flush()

        client = _client_for(auth_db, user)
        resp = client.post(
            "/api/v1/testimonials",
            json={"rating": 4, "text": "Trying again"},
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 409

    def test_reward_duration_is_exactly_reward_days(self, auth_db: Session) -> None:
        """Trial end_date is exactly now + REWARD_DAYS, not more, not less."""
        user = _free_user(auth_db)
        client = _client_for(auth_db, user)
        before = datetime.now(timezone.utc)

        client.post(
            "/api/v1/testimonials",
            json={"rating": 5, "text": "Perfect"},
            headers={"Authorization": "Bearer fake"},
        )
        after = datetime.now(timezone.utc)
        app.dependency_overrides.clear()

        sub = (
            auth_db.query(Subscription).filter(Subscription.user_id == user.id).first()
        )
        assert sub is not None
        assert sub.end_date is not None
        assert sub.end_date >= before + timedelta(days=REWARD_DAYS)
        assert sub.end_date <= after + timedelta(days=REWARD_DAYS)


# ---------------------------------------------------------------------------
# GET /api/v1/testimonials/me/status
# ---------------------------------------------------------------------------


class TestTestimonialStatus:
    def test_qualifies_after_enough_attempts(self, auth_db: Session) -> None:
        user = _free_user(auth_db)
        _seed_attempts(auth_db, user, QUALIFY_ATTEMPTS)

        client = _client_for(auth_db, user)
        resp = client.get(
            "/api/v1/testimonials/me/status",
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["qualifies"] is True
        assert resp.json()["has_submitted"] is False

    def test_does_not_qualify_below_threshold(self, auth_db: Session) -> None:
        user = _free_user(auth_db)
        _seed_attempts(auth_db, user, QUALIFY_ATTEMPTS - 1)

        client = _client_for(auth_db, user)
        resp = client.get(
            "/api/v1/testimonials/me/status",
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["qualifies"] is False

    def test_has_submitted_true_after_submission(self, auth_db: Session) -> None:
        user = _free_user(auth_db)
        auth_db.add(
            TestimonialModel(
                user_id=user.id,
                rating=4,
                consent=False,
                is_published=False,
            )
        )
        auth_db.flush()

        client = _client_for(auth_db, user)
        resp = client.get(
            "/api/v1/testimonials/me/status",
            headers={"Authorization": "Bearer fake"},
        )
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["has_submitted"] is True
