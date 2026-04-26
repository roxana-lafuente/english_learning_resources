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


@pytest.fixture
def a1_topic(db: Session) -> Topic:
    return _make_topic(db, slug="a1-test-topic", order_index=10)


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


# Reuse a single session ID for submit tests that don't care about uniqueness.
SESSION_ID = str(uuid.uuid4())


# ---------------------------------------------------------------------------
# GET /api/v1/a1/topics
# ---------------------------------------------------------------------------


class TestListA1Topics:
    def test_returns_200_with_topic_list(
        self, client: TestClient, a1_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/topics")
        assert resp.status_code == 200
        data = resp.json()
        assert "topics" in data
        slugs = [t["slug"] for t in data["topics"]]
        assert "a1-test-topic" in slugs

    def test_includes_title_and_description(
        self, client: TestClient, a1_topic: Topic
    ) -> None:
        resp = client.get("/api/v1/a1/topics")
        assert resp.status_code == 200
        topic = next(t for t in resp.json()["topics"] if t["slug"] == a1_topic.slug)
        assert topic["title"] == a1_topic.title

    def test_excludes_premium_topics(
        self, client: TestClient, db: Session, a1_exercise: Exercise
    ) -> None:
        prem = _make_topic(
            db, slug="a1-topics-premium", order_index=99, is_premium=True
        )
        resp = client.get("/api/v1/a1/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert prem.slug not in slugs

    def test_excludes_non_a1_topics(
        self, client: TestClient, db: Session, a1_exercise: Exercise
    ) -> None:
        a2 = _make_topic(db, slug="a2-topics-test", level=CEFRLevel.A2, order_index=99)
        resp = client.get("/api/v1/a1/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert a2.slug not in slugs


# ---------------------------------------------------------------------------
# GET /api/v1/a1/topics/{topic_slug}/exercises
# ---------------------------------------------------------------------------


class TestListA1TopicExercises:
    def test_returns_exercises_for_topic(
        self, client: TestClient, a1_topic: Topic, a1_exercise: Exercise
    ) -> None:
        resp = client.get(f"/api/v1/a1/topics/{a1_topic.slug}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert data["level"] == "A1"
        assert data["language"] == "es"
        ids = [e["id"] for e in data["exercises"]]
        assert str(a1_exercise.id) in ids

    def test_unknown_topic_returns_404(self, client: TestClient) -> None:
        resp = client.get("/api/v1/a1/topics/does-not-exist/exercises")
        assert resp.status_code == 404

    def test_premium_topic_returns_404(self, client: TestClient, db: Session) -> None:
        prem = _make_topic(
            db, slug="a1-topic-ex-premium", order_index=99, is_premium=True
        )
        _make_lesson(db, prem, slug="a1-topic-ex-premium-lesson")
        resp = client.get(f"/api/v1/a1/topics/{prem.slug}/exercises")
        assert resp.status_code == 404

    def test_non_a1_topic_returns_404(self, client: TestClient, db: Session) -> None:
        a2 = _make_topic(
            db, slug="a2-topic-ex-test", level=CEFRLevel.A2, order_index=99
        )
        resp = client.get(f"/api/v1/a1/topics/{a2.slug}/exercises")
        assert resp.status_code == 404


# ---------------------------------------------------------------------------
# GET /api/v1/a1/exercises
# ---------------------------------------------------------------------------


class TestListA1Exercises:
    def test_returns_200_with_correct_shape(
        self, client: TestClient, a1_exercise: Exercise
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

    def test_includes_a1_exercises(
        self, client: TestClient, a1_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(a1_exercise.id) in ids

    def test_skips_premium_topics(
        self, client: TestClient, db: Session, a1_exercise: Exercise
    ) -> None:
        prem_topic = _make_topic(
            db, slug="a1-premium-skip", order_index=20, is_premium=True
        )
        prem_lesson = _make_lesson(db, prem_topic, slug="a1-premium-skip-lesson")
        prem_ex = _make_exercise(
            db, prem_lesson, question="Premium Q?", order_index=1.0
        )

        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(prem_ex.id) not in ids

    def test_skips_non_a1_topics(
        self, client: TestClient, db: Session, a1_exercise: Exercise
    ) -> None:
        a2_topic = _make_topic(
            db, slug="a2-skip-topic", level=CEFRLevel.A2, order_index=30
        )
        a2_lesson = _make_lesson(db, a2_topic, slug="a2-skip-lesson")
        a2_ex = _make_exercise(db, a2_lesson, question="A2 exercise?", order_index=1.0)

        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(a2_ex.id) not in ids

    def test_caps_at_20_exercises(self, client: TestClient, db: Session) -> None:
        # Create 15 topics with 3 exercises each — should still cap at 20.
        for i in range(15):
            t = _make_topic(db, slug=f"a1-cap-topic-{i}", order_index=100 + i)
            lesson = _make_lesson(db, t, slug=f"a1-cap-lesson-{i}")
            for j in range(3):
                _make_exercise(
                    db,
                    lesson,
                    question=f"Cap question {i}-{j}?",
                    order_index=float(j + 1),
                )

        resp = client.get("/api/v1/a1/exercises")
        assert resp.status_code == 200
        assert len(resp.json()["exercises"]) <= 20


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
