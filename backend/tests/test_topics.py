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

    def test_complete_lesson_triggers_level_up_when_all_topics_done(
        self, db: Session
    ) -> None:
        """When all topics at the user's level are completed and complete_lesson is
        called, the user should be moved to the next level and the response should
        include leveled_up=True and the new level value."""
        from app.database import get_db
        from app.dependencies.auth import get_current_user, get_optional_user
        from app.main import app

        # One A1 topic with one lesson and two exercises
        topic = Topic(
            title="Level Up Topic",
            slug="level-up-topic-a1",
            order_index=0,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()

        lesson = Lesson(
            topic_id=topic.id,
            title="Level Up Lesson",
            slug="level-up-topic-a1-level-up-lesson",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()

        exercises = []
        for i in range(2):
            ex = Exercise(
                lesson_id=lesson.id,
                type=ExerciseType.FILL_GAP,
                question=f"Level up gap {i}",
                correct_answer="answer",
            )
            db.add(ex)
            exercises.append(ex)
        db.flush()

        user = User(
            email="levelup@linguae.app",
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

        with TestClient(app) as c:
            # Submit correct answers to complete the only topic
            for ex in exercises:
                c.post(
                    f"/api/v1/exercises/{ex.id}/submit",
                    json={"user_answer": "answer"},
                )

            # Trigger lesson completion
            resp = c.post(f"/api/v1/topics/{topic.slug}/lessons/{lesson.slug}/complete")

        app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["leveled_up"] is True
        assert data["new_level"] == "A2"
        assert user.level == CEFRLevel.A2


class TestA1FreeAccess:
    """All A1 topics must be accessible to any logged-in user, regardless of
    subscription status. The DB migration sets is_premium=False for all A1
    topics; these tests verify the resulting access behaviour."""

    def _make_a1_topic(self, db: Session, slug: str, is_premium: bool = False) -> Topic:
        t = Topic(
            title="Test A1 Topic",
            slug=slug,
            order_index=5,
            level=CEFRLevel.A1,
            is_premium=is_premium,
        )
        db.add(t)
        db.flush()
        return t

    def _make_a2_topic(self, db: Session) -> Topic:
        t = Topic(
            title="Test A2 Premium Topic",
            slug="test-a2-premium-a2",
            order_index=6,
            level=CEFRLevel.A2,
            is_premium=True,
        )
        db.add(t)
        db.flush()
        return t

    def _free_user(self, db: Session, email: str) -> User:
        u = User(
            email=email,
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        db.add(u)
        db.flush()
        return u

    def _override(self, db: Session, user: User):
        from app.database import get_db
        from app.dependencies.auth import get_optional_user
        from app.main import app

        app.dependency_overrides[get_db] = lambda: db
        app.dependency_overrides[get_optional_user] = lambda: user
        return app

    def test_a1_topic_not_premium_in_topics_list(
        self, db: Session, client: TestClient
    ) -> None:
        """After the migration, A1 topics have is_premium=False; the topics
        list reflects this for all users."""
        topic = self._make_a1_topic(db, "free-a1-slug", is_premium=False)
        resp = client.get("/api/v1/topics")
        assert resp.status_code == 200
        topics = resp.json()["topics"]
        match = next((t for t in topics if t["id"] == str(topic.id)), None)
        assert match is not None
        assert match["is_premium"] is False

    def test_free_user_can_access_a1_lessons(self, db: Session) -> None:
        """A FREE subscriber must get 200 on any A1 topic's lessons endpoint."""
        from app.main import app

        topic = self._make_a1_topic(db, "open-a1-lessons", is_premium=False)
        user = self._free_user(db, "free_a1@linguae.app")
        self._override(db, user)

        try:
            with TestClient(app) as c:
                resp = c.get(f"/api/v1/topics/{topic.slug}/lessons")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200

    def test_free_user_blocked_from_premium_a2_lessons(self, db: Session) -> None:
        """A FREE subscriber must still get 403 on a premium non-A1 topic."""
        from app.main import app

        topic = self._make_a2_topic(db)
        user = self._free_user(db, "free_a2@linguae.app")
        self._override(db, user)

        try:
            with TestClient(app) as c:
                resp = c.get(f"/api/v1/topics/{topic.slug}/lessons")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 403

    def test_free_user_can_access_non_premium_a2_lessons(self, db: Session) -> None:
        """After the A2 migration, A2 topics have is_premium=False; a FREE
        user must get 200 on GET /api/v1/topics/{a2-slug}/lessons."""
        from app.main import app

        topic = Topic(
            title="Daily Standup Free A2",
            slug="daily-standup-free-a2",
            order_index=99,
            level=CEFRLevel.A2,
            is_premium=False,
        )
        db.add(topic)
        db.flush()
        user = self._free_user(db, "free_a2_open@linguae.app")
        self._override(db, user)

        try:
            with TestClient(app) as c:
                resp = c.get(f"/api/v1/topics/{topic.slug}/lessons")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200

    def test_anonymous_user_can_access_a1_lessons_after_migration(
        self, client: TestClient, db: Session
    ) -> None:
        """After the migration A1 topics are is_premium=False, so the premium
        gate does not fire for anonymous users either. Anonymous users can
        browse A1 lesson metadata (exercise counts, difficulty) — they use
        /a1/ for the actual exercise flow."""
        topic = self._make_a1_topic(db, "anon-a1-lessons", is_premium=False)
        resp = client.get(f"/api/v1/topics/{topic.slug}/lessons")
        assert resp.status_code == 200

    def test_complete_lesson_no_level_up_when_topics_incomplete(
        self, db: Session
    ) -> None:
        """complete_lesson should not level up the user when not all topics are done."""
        from app.database import get_db
        from app.dependencies.auth import get_current_user, get_optional_user
        from app.main import app

        topic = Topic(
            title="Incomplete Topic",
            slug="incomplete-topic-a1",
            order_index=0,
            level=CEFRLevel.A1,
        )
        db.add(topic)
        db.flush()

        lesson = Lesson(
            topic_id=topic.id,
            title="Incomplete Lesson",
            slug="incomplete-topic-a1-incomplete-lesson",
            difficulty_level=1,
        )
        db.add(lesson)
        db.flush()

        # Three exercises; user will only answer one (below the 60% threshold)
        exercises = []
        for i in range(3):
            ex = Exercise(
                lesson_id=lesson.id,
                type=ExerciseType.FILL_GAP,
                question=f"Incomplete gap {i}",
                correct_answer="answer",
            )
            db.add(ex)
            exercises.append(ex)
        db.flush()

        user = User(
            email="nolevelup@linguae.app",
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

        with TestClient(app) as c:
            # Answer only one of three exercises correctly (33% < 60%)
            c.post(
                f"/api/v1/exercises/{exercises[0].id}/submit",
                json={"user_answer": "answer"},
            )
            resp = c.post(f"/api/v1/topics/{topic.slug}/lessons/{lesson.slug}/complete")

        app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["leveled_up"] is False
        assert data["new_level"] is None
        assert user.level == CEFRLevel.A1
