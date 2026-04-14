"""Tests for POST /api/v1/feedback."""

import uuid

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.dependencies.auth import get_optional_user
from app.main import app
from app.models.feedback import Feedback
from app.models.user import SubscriptionStatus, User


def _anon_client(db: Session) -> TestClient:
    from app.database import get_db

    def override_db():
        yield db

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_optional_user] = lambda: None
    client = TestClient(app)
    return client


def _user_client(db: Session, user: User) -> TestClient:
    from app.database import get_db

    def override_db():
        yield db

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_optional_user] = lambda: user
    client = TestClient(app)
    return client


def _free_user(db: Session) -> User:
    user = User(
        id=uuid.uuid4(),
        email=f"fb-{uuid.uuid4()}@example.com",
        subscription_status=SubscriptionStatus.FREE,
    )
    db.add(user)
    db.flush()
    return user


class TestSubmitFeedback:
    def test_authenticated_user_can_submit(self, db: Session) -> None:
        user = _free_user(db)
        client = _user_client(db, user)

        res = client.post(
            "/api/v1/feedback",
            json={
                "rating": 4,
                "missing_features": "More C1 exercises",
                "what_didnt_work": None,
                "source": "voluntary",
            },
        )
        assert res.status_code == 201
        assert res.json() == {"status": "ok"}

        app.dependency_overrides.clear()

        row = db.query(Feedback).filter(Feedback.user_id == user.id).first()
        assert row is not None
        assert row.rating == 4
        assert row.missing_features == "More C1 exercises"
        assert row.what_didnt_work is None
        assert row.source == "voluntary"

    def test_anonymous_user_can_submit(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post(
            "/api/v1/feedback",
            json={"rating": 3, "source": "trial_end"},
        )
        assert res.status_code == 201

        app.dependency_overrides.clear()

        row = db.query(Feedback).filter(Feedback.user_id.is_(None)).first()
        assert row is not None
        assert row.rating == 3
        assert row.source == "trial_end"
        assert row.user_id is None

    def test_cancellation_source_accepted(self, db: Session) -> None:
        user = _free_user(db)
        client = _user_client(db, user)

        res = client.post(
            "/api/v1/feedback",
            json={"rating": 2, "source": "cancellation"},
        )
        assert res.status_code == 201

        app.dependency_overrides.clear()

    def test_exercise_source_accepted(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post(
            "/api/v1/feedback",
            json={"rating": 5, "source": "exercise"},
        )
        assert res.status_code == 201

        app.dependency_overrides.clear()

    def test_rating_required(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post("/api/v1/feedback", json={"source": "voluntary"})
        assert res.status_code == 422

        app.dependency_overrides.clear()

    def test_rating_below_1_rejected(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post("/api/v1/feedback", json={"rating": 0, "source": "voluntary"})
        assert res.status_code == 422

        app.dependency_overrides.clear()

    def test_rating_above_5_rejected(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post("/api/v1/feedback", json={"rating": 6, "source": "voluntary"})
        assert res.status_code == 422

        app.dependency_overrides.clear()

    def test_invalid_source_rejected(self, db: Session) -> None:
        client = _anon_client(db)

        res = client.post(
            "/api/v1/feedback",
            json={"rating": 4, "source": "unknown_source"},
        )
        assert res.status_code == 400

        app.dependency_overrides.clear()

    def test_empty_strings_stored_as_null(self, db: Session) -> None:
        user = _free_user(db)
        client = _user_client(db, user)

        res = client.post(
            "/api/v1/feedback",
            json={
                "rating": 5,
                "missing_features": "",
                "what_didnt_work": "   ",
                "source": "voluntary",
            },
        )
        assert res.status_code == 201

        app.dependency_overrides.clear()

        row = db.query(Feedback).filter(Feedback.user_id == user.id).first()
        assert row is not None
        assert row.missing_features is None
        assert row.what_didnt_work is None
