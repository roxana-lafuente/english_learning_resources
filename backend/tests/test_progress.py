"""Tests for GET /api/v1/progress/me."""

import uuid
from datetime import datetime, timedelta, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.api.v1.leaderboard import clear_cache
from app.database import get_db
from app.dependencies.auth import get_current_user
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User


@pytest.fixture(autouse=True)
def reset_state():  # type: ignore[return]
    clear_cache()
    yield
    app.dependency_overrides.clear()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _user(
    db: Session,
    *,
    email: str,
    fl_score: int = 0,
    level: CEFRLevel = CEFRLevel.A1,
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


def _exercise(
    db: Session, exercise_type: ExerciseType = ExerciseType.FILL_GAP
) -> Exercise:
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
        type=exercise_type,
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


def _client(auth_db: Session, current_user: User) -> TestClient:
    app.dependency_overrides[get_db] = lambda: auth_db
    app.dependency_overrides[get_current_user] = lambda: current_user
    return TestClient(app)


# ---------------------------------------------------------------------------
# Tests
# ---------------------------------------------------------------------------


class TestProgressEndpoint:
    def test_returns_all_five_skills(self, auth_db: Session) -> None:
        me = _user(auth_db, email="skills@x.com")
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        assert resp.status_code == 200
        skills = {s["skill"] for s in resp.json()["skills"]}
        assert skills == {"grammar", "listening", "speaking", "reading", "writing"}
        app.dependency_overrides.clear()

    def test_progress_only_counts_user_level(self, auth_db: Session) -> None:
        # A1 user
        me = _user(auth_db, email="level_test@x.com", level=CEFRLevel.A1)

        # A2 exercise
        topic_a2 = Topic(
            title="A2 Topic", slug="a2-topic", level=CEFRLevel.A2, order_index=1
        )
        auth_db.add(topic_a2)
        auth_db.flush()
        lesson_a2 = Lesson(topic_id=topic_a2.id, title="A2 Lesson", slug="a2-lesson")
        auth_db.add(lesson_a2)
        auth_db.flush()
        ex_a2 = Exercise(
            lesson_id=lesson_a2.id,
            type=ExerciseType.FILL_GAP,
            question="Q",
            correct_answer="A",
        )
        auth_db.add(ex_a2)
        auth_db.flush()

        # User completes A2 exercise
        _attempt(auth_db, user=me, exercise=ex_a2, is_correct=True)

        client = _client(auth_db, me)
        resp = client.get("/api/v1/progress/me")

        # Should NOT count in A1 stats
        writing = next(s for s in resp.json()["skills"] if s["skill"] == "writing")
        assert writing["total"] == 0
        assert writing["correct"] == 0

        # Now add an A1 exercise
        _exercise(auth_db, ExerciseType.FILL_GAP)  # default level is A1
        resp = client.get("/api/v1/progress/me")
        writing = next(s for s in resp.json()["skills"] if s["skill"] == "writing")
        assert writing["total"] == 1
        assert writing["correct"] == 0

        app.dependency_overrides.clear()

    def test_skill_totals_zero_with_no_attempts(self, auth_db: Session) -> None:
        me = _user(auth_db, email="novice@x.com")
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        for stat in resp.json()["skills"]:
            assert stat["correct"] == 0
            assert stat["total"] == 0
        app.dependency_overrides.clear()

    def test_grammar_counts_theory_multiple_choice_odd_one_out(
        self, auth_db: Session
    ) -> None:
        me = _user(auth_db, email="grammar@x.com")
        theory_ex = _exercise(auth_db, ExerciseType.THEORY)
        mc_ex = _exercise(auth_db, ExerciseType.MULTIPLE_CHOICE)
        ooo_ex = _exercise(auth_db, ExerciseType.ODD_ONE_OUT)
        _attempt(auth_db, user=me, exercise=theory_ex, is_correct=True)
        _attempt(auth_db, user=me, exercise=mc_ex, is_correct=False)
        _attempt(auth_db, user=me, exercise=ooo_ex, is_correct=True)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        grammar = next(s for s in resp.json()["skills"] if s["skill"] == "grammar")
        assert grammar["total"] == 3
        assert grammar["correct"] == 2
        app.dependency_overrides.clear()

    def test_writing_counts_fill_gap_and_reorder_words(self, auth_db: Session) -> None:
        me = _user(auth_db, email="writing@x.com")
        fg_ex = _exercise(auth_db, ExerciseType.FILL_GAP)
        rw_ex = _exercise(auth_db, ExerciseType.REORDER_WORDS)
        _attempt(auth_db, user=me, exercise=fg_ex, is_correct=True)
        _attempt(auth_db, user=me, exercise=rw_ex, is_correct=True)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        writing = next(s for s in resp.json()["skills"] if s["skill"] == "writing")
        assert writing["total"] == 2
        assert writing["correct"] == 2
        app.dependency_overrides.clear()

    def test_listening_counts_only_listen_and_type(self, auth_db: Session) -> None:
        me = _user(auth_db, email="listening@x.com")
        lat_ex = _exercise(auth_db, ExerciseType.LISTEN_AND_TYPE)
        other_ex = _exercise(auth_db, ExerciseType.FILL_GAP)
        _attempt(auth_db, user=me, exercise=lat_ex, is_correct=True)
        _attempt(auth_db, user=me, exercise=other_ex, is_correct=True)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        listening = next(s for s in resp.json()["skills"] if s["skill"] == "listening")
        assert listening["total"] == 1
        assert listening["correct"] == 1
        app.dependency_overrides.clear()

    def test_speaking_always_zero(self, auth_db: Session) -> None:
        me = _user(auth_db, email="speaking@x.com")
        ex = _exercise(auth_db, ExerciseType.FILL_GAP)
        _attempt(auth_db, user=me, exercise=ex, is_correct=True)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        speaking = next(s for s in resp.json()["skills"] if s["skill"] == "speaking")
        assert speaking["total"] == 0
        assert speaking["correct"] == 0
        app.dependency_overrides.clear()

    def test_streak_included_in_response(self, auth_db: Session) -> None:
        me = _user(auth_db, email="streak@x.com")
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        streak = resp.json()["streak"]
        assert "current_streak" in streak
        assert "practiced_today" in streak
        assert "week_practiced" in streak
        assert len(streak["week_practiced"]) == 7
        app.dependency_overrides.clear()

    def test_leaderboard_rank_reflects_position(self, auth_db: Session) -> None:
        top = _user(auth_db, email="top@x.com", fl_score=1000)
        me = _user(auth_db, email="second@x.com", fl_score=500)
        _user(auth_db, email="third@x.com", fl_score=100)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        lb = resp.json()["leaderboard"]
        assert lb["all_time_rank"] == 2
        assert lb["weekly_rank"] is not None
        # top scored 0 this week, me scored 0 too — position is indeterminate
        # but rank must be a positive integer
        assert lb["weekly_rank"] >= 1
        _ = top  # suppress unused warning
        app.dependency_overrides.clear()

    def test_weekly_rank_uses_recent_attempts(self, auth_db: Session) -> None:
        me = _user(auth_db, email="weekly_me@x.com")
        other = _user(auth_db, email="weekly_other@x.com")
        ex = _exercise(auth_db)
        # other has more recent correct attempts → ranks higher
        _attempt(auth_db, user=other, exercise=ex, days_ago=1)
        _attempt(auth_db, user=other, exercise=ex, days_ago=2)
        _attempt(auth_db, user=me, exercise=ex, days_ago=1)
        client = _client(auth_db, me)

        resp = client.get("/api/v1/progress/me")

        lb = resp.json()["leaderboard"]
        assert lb["weekly_rank"] == 2
        app.dependency_overrides.clear()

    @pytest.mark.parametrize("require_auth", [True])
    def test_unauthenticated_returns_401(
        self, auth_db: Session, require_auth: bool
    ) -> None:
        # Without overriding get_current_user, the real dependency raises 401
        app.dependency_overrides[get_db] = lambda: auth_db
        client = TestClient(app)

        resp = client.get("/api/v1/progress/me")

        assert resp.status_code == 401
        app.dependency_overrides.clear()
        _ = require_auth

    def test_completing_comprehensive_lesson_updates_all_skills(
        self, auth_db: Session
    ) -> None:
        me = _user(auth_db, email="comprehensive@x.com", level=CEFRLevel.A1)
        client = _client(auth_db, me)

        # Exercises for each skill type
        # Grammar: Theory, Multiple Choice, Odd One Out
        # Listening: Listen and Type
        # Reading: Reading, Vocabulary
        # Writing: Fill Gap, Reorder Words
        exercise_specs = [
            (ExerciseType.THEORY, "ok"),
            (ExerciseType.MULTIPLE_CHOICE, "a"),
            (ExerciseType.ODD_ONE_OUT, "odd"),
            (ExerciseType.LISTEN_AND_TYPE, "hello"),
            (ExerciseType.READING, "a,b"),
            (ExerciseType.VOCABULARY, "ok"),
            (ExerciseType.FILL_GAP, "gap"),
            (ExerciseType.REORDER_WORDS, "first second"),
        ]

        for etype, ans in exercise_specs:
            ex = _exercise(auth_db, etype)
            ex.correct_answer = ans
            auth_db.flush()
            client.post(f"/api/v1/exercises/{ex.id}/submit", json={"user_answer": ans})

        # Verify progress
        resp = client.get("/api/v1/progress/me")
        assert resp.status_code == 200
        skills = {s["skill"]: s for s in resp.json()["skills"]}

        assert skills["grammar"]["total"] == 3
        assert skills["listening"]["total"] == 1
        assert skills["reading"]["total"] == 2
        assert skills["writing"]["total"] == 2
        assert skills["speaking"]["total"] == 0

        app.dependency_overrides.clear()

    def test_skill_totals_sum_to_total_exercise_count(self, auth_db: Session) -> None:
        """The sum of all skill totals must equal the total number of exercises.

        One exercise of every ExerciseType is created. If any type is missing
        from _SKILL_TYPES it won't be counted and the assertion will fail,
        catching mapping gaps like the ones that caused listening to show 0/1.
        """
        me = _user(auth_db, email="all_types@x.com", level=CEFRLevel.A1)

        all_types = list(ExerciseType)
        for ex_type in all_types:
            _exercise(auth_db, ex_type)

        client = _client(auth_db, me)
        resp = client.get("/api/v1/progress/me")
        assert resp.status_code == 200

        skill_total = sum(s["total"] for s in resp.json()["skills"])
        assert skill_total == len(all_types), (
            f"Skill totals ({skill_total}) != exercise count ({len(all_types)}). "
            "Some ExerciseType values are missing from _SKILL_TYPES."
        )
        app.dependency_overrides.clear()

    def test_accuracy_calculation(self, auth_db: Session) -> None:
        me = _user(auth_db, email="accuracy@x.com")
        ex = _exercise(auth_db, ExerciseType.THEORY)  # Grammar

        # 1 correct, 1 wrong
        _attempt(auth_db, user=me, exercise=ex, is_correct=True)
        _attempt(auth_db, user=me, exercise=ex, is_correct=False)

        client = _client(auth_db, me)
        resp = client.get("/api/v1/progress/me")

        grammar = next(s for s in resp.json()["skills"] if s["skill"] == "grammar")
        # Unique correct: 1
        # Total in level: 1 (from _exercise)
        # Total attempts: 2
        # Correct attempts: 1
        # Accuracy: 50%
        assert grammar["correct"] == 1
        assert grammar["total"] == 1
        assert grammar["accuracy"] == 50

        app.dependency_overrides.clear()
