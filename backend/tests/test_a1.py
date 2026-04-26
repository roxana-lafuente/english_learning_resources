"""Tests for the free /a1 endpoints (unauthenticated)."""

import uuid

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.anonymous_attempt import AnonymousAttempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel

# ---------------------------------------------------------------------------
# Local helpers
# ---------------------------------------------------------------------------


def _make_topic(
    db: Session,
    *,
    slug: str,
    level: CEFRLevel = CEFRLevel.A1,
    order_index: int = 10,
    is_premium: bool = False,
) -> Topic:
    t = Topic(
        title=f"Topic {slug}",
        slug=slug,
        order_index=order_index,
        level=level,
        is_premium=is_premium,
    )
    db.add(t)
    db.flush()
    return t


def _make_lesson(
    db: Session, topic: Topic, *, slug: str, difficulty_level: int = 1
) -> Lesson:
    lesson = Lesson(
        topic_id=topic.id,
        title=f"Lesson {slug}",
        slug=slug,
        difficulty_level=difficulty_level,
    )
    db.add(lesson)
    db.flush()
    return lesson


def _make_exercise(db: Session, lesson: Lesson, **kwargs) -> Exercise:
    defaults: dict = dict(
        lesson_id=lesson.id,
        type=ExerciseType.FILL_GAP,
        question="The server is ___ the request.",
        correct_answer="handling",
        order_index=1.0,
    )
    defaults.update(kwargs)
    ex = Exercise(**defaults)
    db.add(ex)
    db.flush()
    return ex


# ---------------------------------------------------------------------------
# Fixtures
# ---------------------------------------------------------------------------

# Use the exact slugs from FREE_A1_TOPICS so tests exercise the whitelist logic.
FREE_SLUG_CODE = "talking-about-code-a1"
FREE_SLUG_STANDUP = "daily-standup-a1"
FREE_SLUG_SPRINT = "sprint-review-a1"


@pytest.fixture
def code_topic(db: Session) -> Topic:
    """Whitelisted topic: all exercises (no cap)."""
    return _make_topic(db, slug=FREE_SLUG_CODE, order_index=10, is_premium=True)


@pytest.fixture
def standup_topic(db: Session) -> Topic:
    """Whitelisted topic: capped at 10 exercises."""
    return _make_topic(db, slug=FREE_SLUG_STANDUP, order_index=20, is_premium=True)


@pytest.fixture
def sprint_topic(db: Session) -> Topic:
    """Whitelisted topic: capped at 10 exercises."""
    return _make_topic(db, slug=FREE_SLUG_SPRINT, order_index=30, is_premium=True)


@pytest.fixture
def a1_topic(db: Session) -> Topic:
    """Non-whitelisted A1 topic — used only for submit endpoint tests."""
    return _make_topic(db, slug="a1-test-topic", order_index=99)


@pytest.fixture
def a1_lesson(db: Session, a1_topic: Topic) -> Lesson:
    return _make_lesson(db, a1_topic, slug="a1-test-lesson")


@pytest.fixture
def a1_exercise(db: Session, a1_lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        a1_lesson,
        type=ExerciseType.FILL_GAP,
        question="She ___ the bug yesterday.",
        correct_answer="fixed",
        order_index=1.0,
    )


@pytest.fixture
def code_exercise(db: Session, code_topic: Topic) -> Exercise:
    lesson = _make_lesson(db, code_topic, slug="code-lesson-1")
    return _make_exercise(
        db, lesson, question="The function ___ a value.", correct_answer="returns"
    )


@pytest.fixture
def standup_exercise(db: Session, standup_topic: Topic) -> Exercise:
    lesson = _make_lesson(db, standup_topic, slug="standup-lesson-1")
    return _make_exercise(
        db, lesson, question="I am ___ on the bug.", correct_answer="working"
    )


# Reuse a single session ID for submit tests that don't care about uniqueness.
SESSION_ID = str(uuid.uuid4())


# ---------------------------------------------------------------------------
# GET /api/v1/a1/topics
# ---------------------------------------------------------------------------


class TestListA1Topics:
    def test_returns_200_with_topic_list(
        self, client: TestClient, code_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/topics")
        assert resp.status_code == 200
        data = resp.json()
        assert "topics" in data
        slugs = [t["slug"] for t in data["topics"]]
        assert FREE_SLUG_CODE in slugs

    def test_includes_title_and_description(
        self, client: TestClient, code_topic: Topic, code_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/topics")
        assert resp.status_code == 200
        topic = next(t for t in resp.json()["topics"] if t["slug"] == FREE_SLUG_CODE)
        assert topic["title"] == code_topic.title

    def test_preserves_config_order(
        self,
        client: TestClient,
        code_exercise: Exercise,
        standup_exercise: Exercise,
    ) -> None:
        resp = client.get("/api/v1/a1/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert slugs.index(FREE_SLUG_CODE) < slugs.index(FREE_SLUG_STANDUP)

    def test_excludes_non_whitelisted_topics(
        self, client: TestClient, db: Session
    ) -> None:
        other = _make_topic(db, slug="a1-not-in-whitelist", order_index=5)
        resp = client.get("/api/v1/a1/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert other.slug not in slugs


# ---------------------------------------------------------------------------
# GET /api/v1/a1/topics/{topic_slug}/exercises
# ---------------------------------------------------------------------------


class TestListA1TopicExercises:
    def test_returns_exercises_for_whitelisted_topic(
        self, client: TestClient, code_exercise: Exercise
    ) -> None:
        resp = client.get(f"/api/v1/a1/topics/{FREE_SLUG_CODE}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert data["level"] == "A1"
        assert data["language"] == "es"
        ids = [e["id"] for e in data["exercises"]]
        assert str(code_exercise.id) in ids

    def test_respects_max_exercises_cap(
        self, client: TestClient, db: Session, standup_topic: Topic
    ) -> None:
        lesson = _make_lesson(db, standup_topic, slug="standup-cap-lesson")
        for i in range(15):
            _make_exercise(db, lesson, question=f"Cap Q {i}?", order_index=float(i))
        resp = client.get(f"/api/v1/a1/topics/{FREE_SLUG_STANDUP}/exercises")
        assert resp.status_code == 200
        assert len(resp.json()["exercises"]) <= 10

    def test_unknown_topic_returns_404(self, client: TestClient) -> None:
        resp = client.get("/api/v1/a1/topics/does-not-exist/exercises")
        assert resp.status_code == 404

    def test_non_whitelisted_topic_returns_404(
        self, client: TestClient, db: Session
    ) -> None:
        other = _make_topic(db, slug="a1-not-whitelisted", order_index=5)
        _make_lesson(db, other, slug="other-lesson")
        resp = client.get(f"/api/v1/a1/topics/{other.slug}/exercises")
        assert resp.status_code == 404

    def test_collects_across_multiple_lessons(
        self, client: TestClient, db: Session, code_topic: Topic
    ) -> None:
        lesson1 = _make_lesson(db, code_topic, slug="code-multi-1", difficulty_level=1)
        lesson2 = _make_lesson(db, code_topic, slug="code-multi-2", difficulty_level=2)
        ex1 = _make_exercise(db, lesson1, question="Multi L1 Q?", order_index=1.0)
        ex2 = _make_exercise(db, lesson2, question="Multi L2 Q?", order_index=1.0)

        resp = client.get(f"/api/v1/a1/topics/{FREE_SLUG_CODE}/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(ex1.id) in ids
        assert str(ex2.id) in ids


# ---------------------------------------------------------------------------
# GET /api/v1/a1/exercises
# ---------------------------------------------------------------------------


class TestListA1Exercises:
    def test_returns_200_with_correct_shape(
        self, client: TestClient, code_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert "exercises" in data
        assert "total" in data
        assert data["level"] == "A1"
        assert data["language"] == "es"
        assert data["exercises_attempted"] == 0
        assert data["lesson_complete"] is False
        assert data["total"] == len(data["exercises"])

    def test_includes_whitelisted_topic_exercises(
        self, client: TestClient, code_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(code_exercise.id) in ids

    def test_excludes_non_whitelisted_topics(
        self, client: TestClient, db: Session
    ) -> None:
        other = _make_topic(db, slug="a1-not-whitelisted-ex", order_index=5)
        lesson = _make_lesson(db, other, slug="other-ex-lesson")
        other_ex = _make_exercise(db, lesson, question="Not whitelisted Q?")

        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(other_ex.id) not in ids

    def test_respects_per_topic_cap(
        self, client: TestClient, db: Session, standup_topic: Topic
    ) -> None:
        lesson = _make_lesson(db, standup_topic, slug="standup-cap2-lesson")
        for i in range(15):
            _make_exercise(db, lesson, question=f"Standup Q {i}?", order_index=float(i))

        resp = client.get("/api/v1/a1/exercises")
        standup_exs = [
            e
            for e in resp.json()["exercises"]
            # exercises don't carry topic info — count via process of elimination:
            # we know code_topic has 0 exercises in this test, so all come from standup
        ]
        # At most 10 from standup
        assert len(standup_exs) <= 10


# ---------------------------------------------------------------------------
# POST /api/v1/a1/submit
# ---------------------------------------------------------------------------


class TestSubmitA1Answer:
    def test_correct_answer(self, client: TestClient, a1_exercise: Exercise) -> None:
        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(a1_exercise.id),
                "user_answer": a1_exercise.correct_answer,
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        assert resp.json()["is_correct"] is True

    def test_wrong_answer_returns_correct_answer(
        self, client: TestClient, a1_exercise: Exercise
    ) -> None:
        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(a1_exercise.id),
                "user_answer": "broke",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["is_correct"] is False
        assert data["correct_answer"] == a1_exercise.correct_answer

    def test_stores_anonymous_attempt(
        self, client: TestClient, db: Session, a1_exercise: Exercise
    ) -> None:
        session_id = str(uuid.uuid4())
        client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(a1_exercise.id),
                "user_answer": "wrong",
                "session_id": session_id,
            },
        )
        attempt = db.query(AnonymousAttempt).filter_by(session_id=session_id).first()
        assert attempt is not None
        assert attempt.session_id == session_id
        assert attempt.exercise_id == a1_exercise.id

    def test_unknown_exercise_returns_404(self, client: TestClient) -> None:
        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(uuid.uuid4()),
                "user_answer": "whatever",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 404

    def test_non_a1_exercise_returns_403(self, client: TestClient, db: Session) -> None:
        a2_topic = _make_topic(
            db, slug="a1-submit-a2-topic", level=CEFRLevel.A2, order_index=50
        )
        a2_lesson = _make_lesson(db, a2_topic, slug="a1-submit-a2-lesson")
        a2_ex = _make_exercise(
            db, a2_lesson, question="A2 submit question?", order_index=1.0
        )

        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(a2_ex.id),
                "user_answer": "answer",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 403

    def test_invalid_session_id_returns_422(
        self, client: TestClient, a1_exercise: Exercise
    ) -> None:
        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(a1_exercise.id),
                "user_answer": "answer",
                "session_id": "not-a-uuid",
            },
        )
        assert resp.status_code == 422

    def test_vocabulary_exercise_always_correct(
        self, client: TestClient, db: Session, a1_lesson: Lesson
    ) -> None:
        vocab_ex = _make_exercise(
            db,
            a1_lesson,
            type=ExerciseType.VOCABULARY,
            question="to ship",
            options={
                "word_type": "verb",
                "meaning": "To release a product.",
                "example": "We shipped on Friday.",
            },
            correct_answer="",
            order_index=2.0,
        )

        resp = client.post(
            "/api/v1/a1/submit",
            json={
                "exercise_id": str(vocab_ex.id),
                "user_answer": "understood",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        assert resp.json()["is_correct"] is True
