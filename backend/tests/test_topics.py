"""Tests for the topics endpoints."""

import uuid

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User


@pytest.fixture
def topic_a1(db: Session) -> Topic:
    t = Topic(
        title="Daily Standup",
        slug="daily-standup-a1",
        order_index=0,
        level=CEFRLevel.A1,
    )
    db.add(t)
    db.flush()
    return t


@pytest.fixture
def topic_b2(db: Session) -> Topic:
    t = Topic(
        title="Code Reviews", slug="code-reviews-b2", order_index=1, level=CEFRLevel.B2
    )
    db.add(t)
    db.flush()
    return t


@pytest.fixture
def user_b2(db: Session) -> User:
    u = User(
        id=uuid.UUID("00000000-0000-0000-0000-000000000010"),
        email="b2user@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
        level=CEFRLevel.B2,
    )
    db.add(u)
    db.flush()
    return u


class TestListTopics:
    def test_returns_all_topics_when_no_user(
        self, client: TestClient, topic_a1: Topic, topic_b2: Topic
    ):
        # client fixture sets get_optional_user to return None
        resp = client.get("/api/v1/topics")
        assert resp.status_code == 200
        data = resp.json()
        ids = {t["id"] for t in data["topics"]}
        assert str(topic_a1.id) in ids
        assert str(topic_b2.id) in ids

    def test_filters_topics_by_user_level(
        self, db: Session, topic_a1: Topic, topic_b2: Topic, user_b2: User
    ):
        from app.dependencies.auth import get_optional_user
        from app.main import app

        def override_get_db():
            yield db

        def override_optional_user():
            return user_b2

        from app.database import get_db

        app.dependency_overrides[get_db] = override_get_db
        app.dependency_overrides[get_optional_user] = override_optional_user
        with TestClient(app) as c:
            resp = c.get("/api/v1/topics")
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        topic_ids = {t["id"] for t in data["topics"]}
        assert str(topic_b2.id) in topic_ids
        assert str(topic_a1.id) not in topic_ids

    def test_upcoming_topics_are_next_level(
        self, db: Session, topic_a1: Topic, topic_b2: Topic, user_b2: User
    ):
        """B2 user → upcoming should be C1 (none in this fixture), not A1."""
        from app.dependencies.auth import get_optional_user
        from app.main import app

        def override_get_db():
            yield db

        def override_optional_user():
            return user_b2

        from app.database import get_db

        app.dependency_overrides[get_db] = override_get_db
        app.dependency_overrides[get_optional_user] = override_optional_user
        with TestClient(app) as c:
            resp = c.get("/api/v1/topics")
        app.dependency_overrides.clear()

        data = resp.json()
        # No C1 topics in fixtures — upcoming should be empty
        assert data["upcoming_topics"] == []

    def test_topic_includes_level_field(self, client: TestClient, topic_a1: Topic):
        resp = client.get("/api/v1/topics")
        assert resp.status_code == 200
        topics = resp.json()["topics"]
        a1_topic = next(t for t in topics if t["id"] == str(topic_a1.id))
        assert a1_topic["level"] == "A1"

    def test_upcoming_topics_populated(self, db: Session, topic_a1: Topic):
        """A1 user → upcoming should contain A2 topics."""
        from app.dependencies.auth import get_optional_user
        from app.main import app

        a2_topic = Topic(
            title="Daily Standup A2",
            slug="daily-standup-a2",
            order_index=10,
            level=CEFRLevel.A2,
        )
        db.add(a2_topic)
        db.flush()

        user_a1 = User(
            id=uuid.UUID("00000000-0000-0000-0000-000000000011"),
            email="a1user@linguae.app",
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        db.add(user_a1)
        db.flush()

        def override_get_db():
            yield db

        def override_optional_user():
            return user_a1

        from app.database import get_db

        app.dependency_overrides[get_db] = override_get_db
        app.dependency_overrides[get_optional_user] = override_optional_user
        with TestClient(app) as c:
            resp = c.get("/api/v1/topics")
        app.dependency_overrides.clear()

        data = resp.json()
        assert str(topic_a1.id) in {t["id"] for t in data["topics"]}
        assert str(a2_topic.id) in {t["id"] for t in data["upcoming_topics"]}


class TestLessonCompletion:
    def test_lesson_shows_as_completed_after_answering_all_exercises_correctly(
        self, db: Session
    ) -> None:
        """After a user submits correct answers for all exercises in a lesson,
        the lesson should be returned as completed=true from the lessons endpoint."""
        from app.database import get_db
        from app.dependencies.auth import get_current_user, get_optional_user
        from app.main import app
        from app.services.auth import create_access_token

        # Set up: topic, lesson, and 3 fill-gap exercises
        topic = Topic(
            title="Blockers", slug="blockers-test", order_index=0, level=CEFRLevel.A1
        )
        db.add(topic)
        db.flush()

        lesson = Lesson(
            topic_id=topic.id,
            title="Identifying blockers",
            slug="blockers-test-identifying-blockers",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()

        exercises = []
        for i in range(3):
            ex = Exercise(
                lesson_id=lesson.id,
                type=ExerciseType.FILL_GAP,
                question=f"Fill gap {i}",
                correct_answer="answer",
            )
            db.add(ex)
            exercises.append(ex)
        db.flush()

        # Set up a user and wire up the client
        user = User(
            email="completion@linguae.app",
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        db.add(user)
        db.flush()

        def override_get_db():
            yield db

        def override_current_user():
            return user

        def override_optional_user():
            return user

        app.dependency_overrides[get_db] = override_get_db
        app.dependency_overrides[get_current_user] = override_current_user
        app.dependency_overrides[get_optional_user] = override_optional_user

        token = create_access_token({"sub": str(user.id)})
        headers = {"Authorization": f"Bearer {token}"}

        with TestClient(app) as c:
            # Before answering: lesson is not completed
            resp = c.get(f"/api/v1/topics/{topic.slug}/lessons", headers=headers)
            assert resp.status_code == 200
            lesson_data = resp.json()["lessons"][0]
            assert lesson_data["completed"] is False

            # Submit correct answers for all exercises
            for ex in exercises:
                c.post(
                    f"/api/v1/exercises/{ex.id}/submit",
                    json={"user_answer": "answer"},
                    headers=headers,
                )

            # After answering correctly: lesson should be completed
            resp = c.get(f"/api/v1/topics/{topic.slug}/lessons", headers=headers)
            assert resp.status_code == 200
            lesson_data = resp.json()["lessons"][0]
            assert lesson_data["completed"] is True

        app.dependency_overrides.clear()
