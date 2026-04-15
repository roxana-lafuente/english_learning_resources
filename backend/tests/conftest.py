"""
Shared test fixtures.

Uses a dedicated `linguae_test` PostgreSQL database so tests never touch
production data. All tables are created once per session and each test gets
a transaction that is rolled back on teardown, keeping tests isolated without
the cost of recreating the schema for every test.

Auth endpoints call db.commit(), which would break the simple rollback trick.
The `auth_db` / `auth_client` fixtures use join_transaction_mode="create_savepoint"
so session.commit() only releases a savepoint — the outer transaction is always
rolled back at teardown.
"""

import os
import uuid
from typing import Generator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.base import Base
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User

# Matches the hardcoded placeholder in the submit endpoint
PLACEHOLDER_USER_ID = uuid.UUID("00000000-0000-0000-0000-000000000001")

TEST_DATABASE_URL = os.environ.get(
    "TEST_DATABASE_URL", "postgresql://rlafuente@localhost:5432/linguae_test"
)

engine = create_engine(TEST_DATABASE_URL)
TestingSessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)


# ---------------------------------------------------------------------------
# Schema lifecycle — create once per test session, drop at the end
# ---------------------------------------------------------------------------


@pytest.fixture(scope="session", autouse=True)
def setup_database() -> Generator[None, None, None]:
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


# ---------------------------------------------------------------------------
# Per-test DB session — wraps every test in a rolled-back transaction
# ---------------------------------------------------------------------------


@pytest.fixture
def db() -> Generator[Session, None, None]:
    connection = engine.connect()
    transaction = connection.begin()
    session = Session(bind=connection)

    yield session

    session.close()
    transaction.rollback()
    connection.close()


# ---------------------------------------------------------------------------
# Placeholder user required by the submit endpoint (until auth is wired up)
# ---------------------------------------------------------------------------


@pytest.fixture
def placeholder_user(db: Session) -> User:
    user = User(
        id=PLACEHOLDER_USER_ID,
        email="test@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
    )
    db.add(user)
    db.flush()
    return user


# ---------------------------------------------------------------------------
# FastAPI test client wired to the per-test session
# ---------------------------------------------------------------------------


@pytest.fixture
def client(db: Session, placeholder_user: User) -> Generator[TestClient, None, None]:
    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_current_user() -> User:
        return placeholder_user

    def override_get_optional_user() -> None:
        return None

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user] = override_get_current_user
    app.dependency_overrides[get_optional_user] = override_get_optional_user
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture
def authed_client(
    db: Session, placeholder_user: User
) -> Generator[TestClient, None, None]:
    """Like `client` but get_optional_user also returns the placeholder user,
    so endpoints that use get_optional_user see an authenticated user."""

    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_current_user() -> User:
        return placeholder_user

    def override_get_optional_user() -> User:
        return placeholder_user

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user] = override_get_current_user
    app.dependency_overrides[get_optional_user] = override_get_optional_user
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture
def user_a2(db: Session) -> User:
    u = User(
        id=uuid.UUID("00000000-0000-0000-0000-000000000002"),
        email="a2@linguae.app",
        subscription_status=SubscriptionStatus.FREE,
        level=CEFRLevel.A2,
    )
    db.add(u)
    db.flush()
    return u


@pytest.fixture
def client_level_a2(db: Session, user_a2: User) -> Generator[TestClient, None, None]:
    """Auth + optional user both resolve to user_a2 (CEFR A2 → difficulty 2)."""

    def override_get_db() -> Generator[Session, None, None]:
        yield db

    def override_get_current_user() -> User:
        return user_a2

    def override_get_optional_user() -> User:
        return user_a2

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user] = override_get_current_user
    app.dependency_overrides[get_optional_user] = override_get_optional_user
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


# ---------------------------------------------------------------------------
# Reusable data fixtures
# ---------------------------------------------------------------------------


@pytest.fixture
def topic(db: Session) -> Topic:
    t = Topic(
        title="Daily Standup",
        slug="daily-standup-conftest",
        order_index=1,
        level=CEFRLevel.A1,
    )
    db.add(t)
    db.flush()
    return t


@pytest.fixture
def lesson(db: Session, topic: Topic) -> Lesson:
    lesson_row = Lesson(
        topic_id=topic.id, title="Intro", slug="intro-conftest", difficulty_level=1
    )
    db.add(lesson_row)
    db.flush()
    return lesson_row


# ---------------------------------------------------------------------------
# Auth-safe fixtures — use savepoints so db.commit() doesn't break rollback
# ---------------------------------------------------------------------------


@pytest.fixture
def auth_db() -> Generator[Session, None, None]:
    """Session where commit() issues a SAVEPOINT, keeping the outer transaction
    open so everything is rolled back on teardown."""
    connection = engine.connect()
    outer_transaction = connection.begin()
    session = Session(bind=connection, join_transaction_mode="create_savepoint")

    yield session

    session.close()
    outer_transaction.rollback()
    connection.close()


@pytest.fixture
def auth_client(auth_db: Session) -> Generator[TestClient, None, None]:
    def override_get_db() -> Generator[Session, None, None]:
        yield auth_db

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


# ---------------------------------------------------------------------------
# Reusable data fixtures
# ---------------------------------------------------------------------------


def _make_exercise(db: Session, lesson: Lesson, **kwargs) -> Exercise:
    defaults = dict(
        lesson_id=lesson.id,
        question="Default question?",
        correct_answer="answer",
    )
    defaults.update(kwargs)
    ex = Exercise(**defaults)
    db.add(ex)
    db.flush()
    return ex


@pytest.fixture
def fill_gap_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.FILL_GAP,
        question="She is ___ to the office.",
        correct_answer="going",
        hint="Think present continuous.",
        explanation="We use present continuous for ongoing actions.",
    )


@pytest.fixture
def multiple_choice_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.MULTIPLE_CHOICE,
        question="Which word means 'to fix a bug'?",
        correct_answer="b",
        options=[
            {"key": "a", "text": "deploy"},
            {"key": "b", "text": "patch"},
            {"key": "c", "text": "merge"},
        ],
        explanation="'Patch' is the correct term for fixing a bug.",
    )


@pytest.fixture
def reading_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.READING,
        question="What does the team discuss in a daily standup?",
        content="In a daily standup, the team discusses progress, plans, and blockers.",
        correct_answer="progress, plans, and blockers",
        explanation="These are the three pillars of a standup.",
    )


@pytest.fixture
def listen_and_type_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.LISTEN_AND_TYPE,
        question="Type what you hear.",
        content="https://cdn.linguae.app/audio/sample.mp3",
        correct_answer="The pull request is ready for review",
        explanation="Listen carefully for technical terms.",
    )


@pytest.fixture
def reorder_words_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.REORDER_WORDS,
        question="Reorder the words to form a correct sentence.",
        options=["review", "is", "The", "ready", "request", "pull", "for"],
        correct_answer="The pull request is ready for review",
        explanation="Subject + verb + complement is the standard order.",
    )


@pytest.fixture
def odd_one_out_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.ODD_ONE_OUT,
        question="Which word does NOT belong?",
        options=["commit", "branch", "standup", "merge"],
        correct_answer="standup",
        explanation="'Standup' is a meeting, not a Git concept.",
    )


@pytest.fixture
def theory_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.THEORY,
        question="Present Continuous",
        content="Use the present continuous to describe actions happening right now.",
        options={
            "examples": [
                {
                    "sentence": "I am reviewing the pull request.",
                    "note": "Action in progress now",
                },
                {"sentence": "She is fixing the bug.", "note": "Ongoing activity"},
            ]
        },
        correct_answer="understood",
        explanation="Present continuous = am/is/are + verb-ing.",
    )


@pytest.fixture
def vocabulary_exercise(db: Session, lesson: Lesson) -> Exercise:
    return _make_exercise(
        db,
        lesson,
        type=ExerciseType.VOCABULARY,
        question="to ship",
        options={
            "word_type": "verb",
            "meaning": "To release or deliver a product or feature to users.",
            "example": "We shipped the new authentication flow on Friday.",
        },
        correct_answer="understood",
        explanation="Commonly used in software development to mean deploying or releasing.",
    )
