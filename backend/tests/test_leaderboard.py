"""Tests for GET /api/v1/leaderboard?period=all_time|weekly."""

import uuid
from datetime import datetime, timedelta, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.api.v1.leaderboard import clear_cache
from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.scoring import _LEVEL_BASE


@pytest.fixture(autouse=True)
def reset_leaderboard_cache() -> None:
    clear_cache()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _user(
    db: Session,
    *,
    email: str,
    fl_score: int = 0,
    level: CEFRLevel | None = CEFRLevel.A1,
) -> User:
    u = User(
        email=email,
        subscription_status=SubscriptionStatus.FREE,
        fl_score=fl_score,
        level=level,
    )
    db.add(u)
    db.flush()
    return u


def _exercise(db: Session) -> Exercise:
    topic = Topic(
        title="T", slug=f"t-{uuid.uuid4()}", order_index=1, level=CEFRLevel.A1
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id, title="L", slug=f"l-{uuid.uuid4()}", difficulty_level=1
    )
    db.add(lesson)
    db.flush()
    ex = Exercise(
        lesson_id=lesson.id,
        type=ExerciseType.FILL_GAP,
        question="Q?",
        correct_answer="A",
    )
    db.add(ex)
    db.flush()
    return ex


def _attempt(
    db: Session,
    *,
    user: User,
    exercise: Exercise,
    is_correct: bool = True,
    days_ago: int = 0,
) -> Attempt:
    at = datetime.now(timezone.utc) - timedelta(days=days_ago)
    attempt = Attempt(
        user_id=user.id,
        exercise_id=exercise.id,
        user_answer="A",
        is_correct=is_correct,
        attempted_at=at,
    )
    db.add(attempt)
    db.flush()
    return attempt


def _client(auth_db: Session, current_user: User | None = None) -> TestClient:
    app.dependency_overrides[get_db] = lambda: auth_db
    app.dependency_overrides[get_current_user] = lambda: current_user
    app.dependency_overrides[get_optional_user] = lambda: current_user
    return TestClient(app)


# ---------------------------------------------------------------------------
# All-time leaderboard
# ---------------------------------------------------------------------------


class TestAllTimeLeaderboard:
    def test_ordered_by_fl_score_descending(self, auth_db: Session) -> None:
        low = _user(auth_db, email="low@x.com", fl_score=10)
        _user(auth_db, email="high@x.com", fl_score=100)
        _user(auth_db, email="mid@x.com", fl_score=50)
        client = _client(auth_db, low)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        assert resp.status_code == 200
        ids = [e["display_name"] for e in resp.json()["entries"]]
        assert ids.index("high") < ids.index("mid") < ids.index("low")
        app.dependency_overrides.clear()

    def test_rank_numbers_are_sequential_within_top10(self, auth_db: Session) -> None:
        _user(auth_db, email="a@x.com", fl_score=30)
        _user(auth_db, email="b@x.com", fl_score=20)
        _user(auth_db, email="c@x.com", fl_score=10)
        client = _client(auth_db)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        ranks = [e["rank"] for e in resp.json()["entries"]]
        assert ranks == list(range(1, len(ranks) + 1))
        app.dependency_overrides.clear()

    def test_top10_plus_neighborhood_when_user_outside_top10(
        self, auth_db: Session
    ) -> None:
        # Create 15 users with scores 1500, 1400, ..., 200, 100
        for i in range(14):
            _user(auth_db, email=f"u{i}@x.com", fl_score=(15 - i) * 100)
        me = _user(auth_db, email="me@x.com", fl_score=50)  # rank 15
        client = _client(auth_db, me)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        entries = resp.json()["entries"]
        ranks = [e["rank"] for e in entries]
        names = [e["display_name"] for e in entries]

        # Top 10 must be present
        assert ranks[:10] == list(range(1, 11))
        # Me must be present
        assert "me" in names
        # There should be a gap marker before the neighborhood section
        assert any(e["gap_before"] for e in entries)
        # No duplicates
        assert len(ranks) == len(set(ranks))
        app.dependency_overrides.clear()

    def test_no_gap_when_user_is_in_top10(self, auth_db: Session) -> None:
        me = _user(auth_db, email="me@x.com", fl_score=999)
        for i in range(5):
            _user(auth_db, email=f"other{i}@x.com", fl_score=i * 10)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        assert not any(e["gap_before"] for e in resp.json()["entries"])
        app.dependency_overrides.clear()

    def test_no_neighborhood_when_unauthenticated(self, auth_db: Session) -> None:
        for i in range(15):
            _user(auth_db, email=f"u{i}@x.com", fl_score=(15 - i) * 100)
        client = _client(auth_db, current_user=None)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        entries = resp.json()["entries"]
        assert len(entries) == 10
        assert not any(e["gap_before"] for e in entries)
        app.dependency_overrides.clear()

    def test_is_me_flag_set_for_current_user(self, auth_db: Session) -> None:
        me = _user(auth_db, email="me@x.com", fl_score=50)
        _user(auth_db, email="other@x.com", fl_score=10)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        entries = {e["display_name"]: e["is_me"] for e in resp.json()["entries"]}
        assert entries["me"] is True
        assert entries["other"] is False
        app.dependency_overrides.clear()

    def test_is_me_false_when_unauthenticated(self, auth_db: Session) -> None:
        _user(auth_db, email="someone@x.com", fl_score=10)
        client = _client(auth_db, current_user=None)

        resp = client.get("/api/v1/leaderboard?period=all_time")

        assert all(not e["is_me"] for e in resp.json()["entries"])
        app.dependency_overrides.clear()


# ---------------------------------------------------------------------------
# Weekly leaderboard
# ---------------------------------------------------------------------------


class TestWeeklyLeaderboard:
    def test_ordered_by_recent_correct_attempts(self, auth_db: Session) -> None:
        low = _user(auth_db, email="wlow@x.com")
        high = _user(auth_db, email="whigh@x.com")
        ex = _exercise(auth_db)
        _attempt(auth_db, user=high, exercise=ex, days_ago=1)
        _attempt(auth_db, user=high, exercise=ex, days_ago=2)
        # low has only one recent attempt
        _attempt(auth_db, user=low, exercise=ex, days_ago=1)
        client = _client(auth_db, low)

        resp = client.get("/api/v1/leaderboard?period=weekly")

        names = [e["display_name"] for e in resp.json()["entries"]]
        assert names.index("whigh") < names.index("wlow")
        app.dependency_overrides.clear()

    def test_attempts_older_than_7_days_excluded(self, auth_db: Session) -> None:
        active = _user(auth_db, email="active@x.com")
        stale = _user(auth_db, email="stale@x.com")
        ex = _exercise(auth_db)
        _attempt(auth_db, user=active, exercise=ex, days_ago=1)
        _attempt(auth_db, user=stale, exercise=ex, days_ago=8)
        client = _client(auth_db, active)

        resp = client.get("/api/v1/leaderboard?period=weekly")

        names = [e["display_name"] for e in resp.json()["entries"]]
        assert "active" in names
        assert "stale" not in names
        app.dependency_overrides.clear()

    def test_incorrect_attempts_not_counted(self, auth_db: Session) -> None:
        u = _user(auth_db, email="wrong@x.com")
        ex = _exercise(auth_db)
        _attempt(auth_db, user=u, exercise=ex, is_correct=False, days_ago=1)
        client = _client(auth_db, u)

        resp = client.get("/api/v1/leaderboard?period=weekly")

        # User with only incorrect attempts has 0 score and is excluded from the weekly ranking
        names = [e["display_name"] for e in resp.json()["entries"]]
        assert "wrong" not in names
        app.dependency_overrides.clear()

    def test_score_equals_correct_attempts_times_level_base(
        self, auth_db: Session
    ) -> None:
        u = _user(auth_db, email="scorer@x.com", level=CEFRLevel.B1)
        ex = _exercise(auth_db)
        _attempt(auth_db, user=u, exercise=ex, days_ago=1)
        _attempt(auth_db, user=u, exercise=ex, days_ago=2)
        _attempt(auth_db, user=u, exercise=ex, is_correct=False, days_ago=1)
        client = _client(auth_db, u)

        resp = client.get("/api/v1/leaderboard?period=weekly")

        score = next(
            e["fl_score"]
            for e in resp.json()["entries"]
            if e["display_name"] == "scorer"
        )
        assert score == 2 * _LEVEL_BASE[CEFRLevel.B1]
        app.dependency_overrides.clear()

    def test_is_me_flag_set_for_current_user(self, auth_db: Session) -> None:
        me = _user(auth_db, email="wme@x.com")
        other = _user(auth_db, email="wother@x.com")
        ex = _exercise(auth_db)
        _attempt(auth_db, user=me, exercise=ex, days_ago=1)
        _attempt(auth_db, user=other, exercise=ex, days_ago=1)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/leaderboard?period=weekly")

        entries = {e["display_name"]: e["is_me"] for e in resp.json()["entries"]}
        assert entries["wme"] is True
        assert entries["wother"] is False
        app.dependency_overrides.clear()
