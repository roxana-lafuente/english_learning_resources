"""Tests for the free /a2 endpoints (unauthenticated)."""

import uuid

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select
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
    level: CEFRLevel = CEFRLevel.A2,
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
def a2_topic(db: Session) -> Topic:
    return _make_topic(db, slug="a2-test-topic", order_index=10)


@pytest.fixture
def a2_topic_premium(db: Session) -> Topic:
    """Premium A2 topic — should still be served since all A2 is free."""
    return _make_topic(db, slug="a2-premium-topic", order_index=20, is_premium=True)


@pytest.fixture
def a2_lesson(db: Session, a2_topic: Topic) -> Lesson:
    return _make_lesson(db, a2_topic, slug="a2-test-lesson")


@pytest.fixture
def a2_exercise(db: Session, a2_lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        a2_lesson,
        type=ExerciseType.FILL_GAP,
        question="She ___ the bug yesterday.",
        correct_answer="fixed",
        order_index=1.0,
    )


# Reuse a single session ID for submit tests that don't care about uniqueness.
SESSION_ID = str(uuid.uuid4())


# ---------------------------------------------------------------------------
# GET /api/v1/a2/topics
# ---------------------------------------------------------------------------


class TestListA2Topics:
    def test_returns_200_with_topic_list(
        self, client: TestClient, a2_topic: Topic
    ) -> None:
        resp = client.get("/api/v1/a2/topics")
        assert resp.status_code == 200
        data = resp.json()
        assert "topics" in data
        slugs = [t["slug"] for t in data["topics"]]
        assert a2_topic.slug in slugs

    def test_includes_premium_topics(
        self, client: TestClient, a2_topic_premium: Topic
    ) -> None:
        resp = client.get("/api/v1/a2/topics")
        assert resp.status_code == 200
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert a2_topic_premium.slug in slugs

    def test_includes_title_and_description(
        self, client: TestClient, a2_topic: Topic
    ) -> None:
        resp = client.get("/api/v1/a2/topics")
        assert resp.status_code == 200
        topic = next(t for t in resp.json()["topics"] if t["slug"] == a2_topic.slug)
        assert topic["title"] == a2_topic.title

    def test_excludes_non_a2_topics(
        self, client: TestClient, db: Session, a2_topic: Topic
    ) -> None:
        a1_topic = _make_topic(db, slug="a1-should-not-appear", level=CEFRLevel.A1)
        resp = client.get("/api/v1/a2/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert a1_topic.slug not in slugs
        assert a2_topic.slug in slugs

    def test_ordered_by_order_index(self, client: TestClient, db: Session) -> None:
        t1 = _make_topic(db, slug="a2-first-topic", order_index=5)
        t2 = _make_topic(db, slug="a2-second-topic", order_index=15)
        resp = client.get("/api/v1/a2/topics")
        slugs = [t["slug"] for t in resp.json()["topics"]]
        assert slugs.index(t1.slug) < slugs.index(t2.slug)


# ---------------------------------------------------------------------------
# GET /api/v1/a2/topics/{topic_slug}/lessons/{lesson_slug}/exercises
# ---------------------------------------------------------------------------


class TestListA2LessonExercises:
    def test_anonymous_capped_at_10(self, client: TestClient, db: Session) -> None:
        topic = _make_topic(db, slug="a2-lesson-ex-cap", order_index=30)
        lesson = _make_lesson(db, topic, slug="a2-cap-lesson")
        for i in range(15):
            _make_exercise(db, lesson, question=f"Cap Q {i}?", order_index=float(i))
        resp = client.get(
            f"/api/v1/a2/topics/{topic.slug}/lessons/{lesson.slug}/exercises"
        )
        assert resp.status_code == 200
        data = resp.json()
        assert len(data["exercises"]) == 10
        assert data["total"] == 10

    def test_logged_in_sees_all_exercises(
        self, authed_client: TestClient, db: Session
    ) -> None:
        topic = _make_topic(db, slug="a2-lesson-ex-authed", order_index=31)
        lesson = _make_lesson(db, topic, slug="a2-authed-lesson")
        for i in range(15):
            _make_exercise(db, lesson, question=f"Authed Q {i}?", order_index=float(i))
        resp = authed_client.get(
            f"/api/v1/a2/topics/{topic.slug}/lessons/{lesson.slug}/exercises"
        )
        assert resp.status_code == 200
        assert len(resp.json()["exercises"]) == 15

    def test_fewer_than_10_returns_all_for_anonymous(
        self, client: TestClient, db: Session, a2_topic: Topic, a2_lesson: Lesson
    ) -> None:
        for i in range(5):
            _make_exercise(
                db, a2_lesson, question=f"Short Q {i}?", order_index=float(i)
            )
        resp = client.get(
            f"/api/v1/a2/topics/{a2_topic.slug}/lessons/{a2_lesson.slug}/exercises"
        )
        assert resp.status_code == 200
        assert len(resp.json()["exercises"]) == 5

    def test_unknown_lesson_returns_404(
        self, client: TestClient, a2_topic: Topic
    ) -> None:
        resp = client.get(
            f"/api/v1/a2/topics/{a2_topic.slug}/lessons/no-such-lesson/exercises"
        )
        assert resp.status_code == 404

    def test_non_a2_topic_returns_404(self, client: TestClient, db: Session) -> None:
        a1_topic = _make_topic(db, slug="a1-topic-for-a2-lesson", level=CEFRLevel.A1)
        lesson = _make_lesson(db, a1_topic, slug="a1-lesson-slug")
        resp = client.get(
            f"/api/v1/a2/topics/{a1_topic.slug}/lessons/{lesson.slug}/exercises"
        )
        assert resp.status_code == 404


# ---------------------------------------------------------------------------
# GET /api/v1/a2/topics/{topic_slug}/exercises
# ---------------------------------------------------------------------------


class TestListA2TopicExercises:
    def test_returns_exercises_for_a2_topic(
        self, client: TestClient, a2_exercise: Exercise, a2_topic: Topic
    ) -> None:
        resp = client.get(f"/api/v1/a2/topics/{a2_topic.slug}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert data["level"] == "A2"
        assert data["language"] == "es"
        ids = [e["id"] for e in data["exercises"]]
        assert str(a2_exercise.id) in ids

    def test_returns_exercises_for_premium_a2_topic(
        self, client: TestClient, db: Session, a2_topic_premium: Topic
    ) -> None:
        lesson = _make_lesson(db, a2_topic_premium, slug="a2-premium-lesson-1")
        ex = _make_exercise(db, lesson, question="A2 Premium Q?", order_index=1.0)
        resp = client.get(f"/api/v1/a2/topics/{a2_topic_premium.slug}/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(ex.id) in ids

    def test_unknown_topic_returns_404(self, client: TestClient) -> None:
        resp = client.get("/api/v1/a2/topics/does-not-exist/exercises")
        assert resp.status_code == 404

    def test_non_a2_topic_returns_404(self, client: TestClient, db: Session) -> None:
        a1_topic = _make_topic(db, slug="a1-topic-slug-a2-ex", level=CEFRLevel.A1)
        _make_lesson(db, a1_topic, slug="a1-lesson-a2-ex")
        resp = client.get(f"/api/v1/a2/topics/{a1_topic.slug}/exercises")
        assert resp.status_code == 404

    def test_collects_across_multiple_lessons(
        self, client: TestClient, db: Session, a2_topic: Topic
    ) -> None:
        lesson1 = _make_lesson(db, a2_topic, slug="a2-multi-1", difficulty_level=1)
        lesson2 = _make_lesson(db, a2_topic, slug="a2-multi-2", difficulty_level=2)
        ex1 = _make_exercise(db, lesson1, question="A2 Multi L1 Q?", order_index=1.0)
        ex2 = _make_exercise(db, lesson2, question="A2 Multi L2 Q?", order_index=1.0)

        resp = client.get(f"/api/v1/a2/topics/{a2_topic.slug}/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(ex1.id) in ids
        assert str(ex2.id) in ids

    def test_returns_all_exercises_no_cap(
        self, client: TestClient, db: Session
    ) -> None:
        topic = _make_topic(db, slug="a2-no-cap-topic", order_index=50)
        lesson = _make_lesson(db, topic, slug="a2-no-cap-lesson")
        for i in range(15):
            _make_exercise(
                db, lesson, question=f"A2 No cap Q {i}?", order_index=float(i)
            )
        resp = client.get(f"/api/v1/a2/topics/{topic.slug}/exercises")
        assert resp.status_code == 200
        assert len(resp.json()["exercises"]) == 15


# ---------------------------------------------------------------------------
# GET /api/v1/a2/exercises
# ---------------------------------------------------------------------------


class TestListA2Exercises:
    def test_returns_200_with_correct_shape(
        self, client: TestClient, a2_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a2/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert "exercises" in data
        assert "total" in data
        assert data["level"] == "A2"
        assert data["language"] == "es"
        assert data["exercises_attempted"] == 0
        assert data["lesson_complete"] is False
        assert data["total"] == len(data["exercises"])

    def test_includes_all_a2_topic_exercises(
        self, client: TestClient, a2_exercise: Exercise
    ) -> None:
        resp = client.get("/api/v1/a2/exercises")
        assert resp.status_code == 200
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(a2_exercise.id) in ids

    def test_excludes_non_a2_topics(self, client: TestClient, db: Session) -> None:
        a1_topic = _make_topic(db, slug="a1-excluded-a2ex", level=CEFRLevel.A1)
        lesson = _make_lesson(db, a1_topic, slug="a1-ex-lesson-a2ex")
        a1_ex = _make_exercise(db, lesson, question="A1 Q for a2 test?")

        resp = client.get("/api/v1/a2/exercises")
        ids = [e["id"] for e in resp.json()["exercises"]]
        assert str(a1_ex.id) not in ids

    def test_returns_all_exercises_no_cap(
        self, client: TestClient, db: Session
    ) -> None:
        topic = _make_topic(db, slug="a2-all-ex-topic", order_index=60)
        lesson = _make_lesson(db, topic, slug="a2-all-ex-lesson")
        for i in range(15):
            _make_exercise(db, lesson, question=f"A2 All Q {i}?", order_index=float(i))
        resp = client.get("/api/v1/a2/exercises")
        all_ids = {e["id"] for e in resp.json()["exercises"]}
        lesson_exs = (
            db.execute(select(Exercise).where(Exercise.lesson_id == lesson.id))
            .scalars()
            .all()
        )
        assert all(str(e.id) in all_ids for e in lesson_exs)


# ---------------------------------------------------------------------------
# POST /api/v1/a2/submit
# ---------------------------------------------------------------------------


class TestSubmitA2Answer:
    def test_correct_answer(self, client: TestClient, a2_exercise: Exercise) -> None:
        resp = client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(a2_exercise.id),
                "user_answer": a2_exercise.correct_answer,
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        assert resp.json()["is_correct"] is True

    def test_wrong_answer_returns_correct_answer(
        self, client: TestClient, a2_exercise: Exercise
    ) -> None:
        resp = client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(a2_exercise.id),
                "user_answer": "broke",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["is_correct"] is False
        assert data["correct_answer"] == a2_exercise.correct_answer

    def test_stores_anonymous_attempt(
        self, client: TestClient, db: Session, a2_exercise: Exercise
    ) -> None:
        session_id = str(uuid.uuid4())
        client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(a2_exercise.id),
                "user_answer": "wrong",
                "session_id": session_id,
            },
        )
        attempt = db.query(AnonymousAttempt).filter_by(session_id=session_id).first()
        assert attempt is not None
        assert attempt.session_id == session_id
        assert attempt.exercise_id == a2_exercise.id

    def test_unknown_exercise_returns_404(self, client: TestClient) -> None:
        resp = client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(uuid.uuid4()),
                "user_answer": "whatever",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 404

    def test_non_a2_exercise_returns_403(self, client: TestClient, db: Session) -> None:
        a1_topic = _make_topic(
            db, slug="a2-submit-a1-topic", level=CEFRLevel.A1, order_index=50
        )
        a1_lesson = _make_lesson(db, a1_topic, slug="a2-submit-a1-lesson")
        a1_ex = _make_exercise(
            db, a1_lesson, question="A1 submit question for a2?", order_index=1.0
        )

        resp = client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(a1_ex.id),
                "user_answer": "answer",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 403

    def test_invalid_session_id_returns_422(
        self, client: TestClient, a2_exercise: Exercise
    ) -> None:
        resp = client.post(
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(a2_exercise.id),
                "user_answer": "answer",
                "session_id": "not-a-uuid",
            },
        )
        assert resp.status_code == 422

    def test_vocabulary_exercise_always_correct(
        self, client: TestClient, db: Session, a2_lesson: Lesson
    ) -> None:
        vocab_ex = _make_exercise(
            db,
            a2_lesson,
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
            "/api/v1/a2/submit",
            json={
                "exercise_id": str(vocab_ex.id),
                "user_answer": "understood",
                "session_id": SESSION_ID,
            },
        )
        assert resp.status_code == 200
        assert resp.json()["is_correct"] is True
