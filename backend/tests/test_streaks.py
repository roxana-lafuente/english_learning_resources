"""Streak endpoint and optional-auth dependency tests."""

from datetime import date, datetime, timedelta, timezone

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.auth import create_access_token


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _make_user(db: Session) -> tuple[User, str]:
    user = User(
        email=f"streak-{id(db)}@example.com",
        subscription_status=SubscriptionStatus.PAID,
        level=CEFRLevel.A1,
    )
    db.add(user)
    db.flush()
    token = create_access_token({"sub": str(user.id)})
    return user, token


def _make_exercise(db: Session) -> Exercise:
    topic = Topic(
        title="Streak Topic",
        slug=f"streak-topic-{id(db)}",
        order_index=88,
        level=CEFRLevel.A1,
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id,
        title="Streak Lesson",
        slug=f"streak-lesson-{id(db)}",
        difficulty_level=1,
    )
    db.add(lesson)
    db.flush()
    ex = Exercise(
        lesson_id=lesson.id,
        question="Q?",
        correct_answer="A",
        type=ExerciseType.FILL_GAP,
    )
    db.add(ex)
    db.flush()
    return ex


def _attempt_on(db: Session, user: User, exercise: Exercise, days_ago: int = 0) -> None:
    ts = datetime.now(timezone.utc) - timedelta(days=days_ago)
    db.add(
        Attempt(
            user_id=user.id,
            exercise_id=exercise.id,
            user_answer="A",
            is_correct=True,
            attempted_at=ts,
        )
    )
    db.flush()


def _auth_client(db: Session, token: str) -> TestClient:
    app.dependency_overrides[get_db] = lambda: (yield db)
    return TestClient(app, headers={"Authorization": f"Bearer {token}"})


# ---------------------------------------------------------------------------
# GET /api/v1/streaks/me
# ---------------------------------------------------------------------------


class TestStreakEndpoint:
    def test_no_attempts_returns_zero_streak(self, auth_db: Session) -> None:
        user, token = _make_user(auth_db)
        auth_db.commit()

        client = _auth_client(auth_db, token)
        try:
            resp = client.get("/api/v1/streaks/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["current_streak"] == 0
        assert data["practiced_today"] is False
        assert len(data["week_practiced"]) == 7
        assert all(v is False for v in data["week_practiced"])
        assert data["fl_score"] == 0
        assert data["rank"] >= 1

    def test_attempt_today_sets_practiced_today(self, auth_db: Session) -> None:
        user, token = _make_user(auth_db)
        exercise = _make_exercise(auth_db)
        _attempt_on(auth_db, user, exercise, days_ago=0)
        auth_db.commit()

        client = _auth_client(auth_db, token)
        try:
            resp = client.get("/api/v1/streaks/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["practiced_today"] is True
        # Today's weekday index must be True in week_practiced
        today_idx = datetime.now(timezone.utc).date().weekday()
        assert data["week_practiced"][today_idx] is True

    def test_consecutive_days_build_streak(self, auth_db: Session) -> None:
        user, token = _make_user(auth_db)
        exercise = _make_exercise(auth_db)
        for days_ago in (0, 1, 2):
            _attempt_on(auth_db, user, exercise, days_ago=days_ago)
        auth_db.commit()

        client = _auth_client(auth_db, token)
        try:
            resp = client.get("/api/v1/streaks/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["current_streak"] >= 3

    def test_gap_in_days_breaks_streak(self, auth_db: Session) -> None:
        user, token = _make_user(auth_db)
        exercise = _make_exercise(auth_db)
        # practiced today and 5 days ago — gap of 4 days
        _attempt_on(auth_db, user, exercise, days_ago=0)
        _attempt_on(auth_db, user, exercise, days_ago=5)
        auth_db.commit()

        client = _auth_client(auth_db, token)
        try:
            resp = client.get("/api/v1/streaks/me")
        finally:
            app.dependency_overrides.clear()

        data = resp.json()
        # Only the today run counts; the 5-day-ago attempt is isolated
        assert data["current_streak"] == 1

    def test_week_practiced_reflects_current_week_only(self, auth_db: Session) -> None:
        user, token = _make_user(auth_db)
        exercise = _make_exercise(auth_db)
        # Practice 10 days ago — outside the current ISO week for most weekdays
        _attempt_on(auth_db, user, exercise, days_ago=10)
        auth_db.commit()

        client = _auth_client(auth_db, token)
        try:
            resp = client.get("/api/v1/streaks/me")
        finally:
            app.dependency_overrides.clear()

        data = resp.json()
        # 10 days ago is definitely not in the current Mon–Sun week
        # (current week started at most 6 days ago)
        today = date.today()
        monday = today - timedelta(days=today.weekday())
        past = today - timedelta(days=10)
        if past < monday:
            assert all(v is False for v in data["week_practiced"])


# ---------------------------------------------------------------------------
# get_optional_user dependency
# ---------------------------------------------------------------------------


class TestGetOptionalUser:
    def test_no_token_returns_unauthenticated_response(self, db: Session) -> None:
        """Endpoints using get_optional_user must work without a token."""
        from app.models.topic import Topic as TopicModel

        topic = TopicModel(
            title="Opt Topic",
            slug="opt-topic-uniq",
            order_index=77,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="Opt Lesson",
            slug="opt-lesson-uniq",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()

        app.dependency_overrides[get_db] = lambda: (yield db)
        try:
            client = TestClient(app)
            resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        finally:
            app.dependency_overrides.clear()

        # 200 with no auth — optional user resolves to None
        assert resp.status_code == 200

    def test_invalid_token_resolves_to_none(self, db: Session) -> None:
        """An invalid bearer token on an optional-auth endpoint must not crash."""
        from app.models.topic import Topic as TopicModel

        topic = TopicModel(
            title="Opt Topic 2",
            slug="opt-topic-uniq-2",
            order_index=76,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="Opt Lesson 2",
            slug="opt-lesson-uniq-2",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()

        app.dependency_overrides[get_db] = lambda: (yield db)
        try:
            client = TestClient(app)
            resp = client.get(
                f"/api/v1/lessons/{lesson.slug}/exercises",
                headers={"Authorization": "Bearer totally-invalid-token"},
            )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
