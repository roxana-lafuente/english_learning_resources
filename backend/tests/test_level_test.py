"""Level test endpoint tests — result saving and points awarding."""

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.main import app
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.auth import create_access_token


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _make_user(db: Session, level: CEFRLevel = CEFRLevel.A1) -> tuple[User, str]:
    user = User(
        email=f"lvltest-{id(db)}@example.com",
        subscription_status=SubscriptionStatus.PAID,
        level=level,
        fl_score=0,
    )
    db.add(user)
    db.flush()
    token = create_access_token({"sub": str(user.id)})
    return user, token


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


def _client(db: Session) -> TestClient:
    app.dependency_overrides[get_db] = lambda: (yield db)
    return TestClient(app)


# ---------------------------------------------------------------------------
# Tests
# ---------------------------------------------------------------------------


class TestSaveLevelTestResult:
    def test_unauthenticated_request_returns_204_no_points(self, db: Session) -> None:
        """Unauthenticated POST returns 204 and does not modify any user's score."""
        user, _token = _make_user(db)

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={"level": "A1", "correct_per_level": {"A1": 5}},
                # no auth header
            )
            assert resp.status_code == 204
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 0

    def test_correct_per_level_awards_expected_points(self, db: Session) -> None:
        """3×A1 + 2×A2 correct answers = 3×5 + 2×10 = 35 points."""
        user, token = _make_user(db)
        assert user.fl_score == 0

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={
                    "level": "A2",
                    "correct_per_level": {"A1": 3, "A2": 2},
                },
                headers=_auth(token),
            )
            assert resp.status_code == 204
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 35  # 3*5 + 2*10

    def test_zero_correct_answers_no_points(self, db: Session) -> None:
        """Empty correct_per_level means no points are awarded."""
        user, token = _make_user(db)

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={"level": "A1", "correct_per_level": {}},
                headers=_auth(token),
            )
            assert resp.status_code == 204
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 0

    def test_omitting_correct_per_level_is_backward_compatible(
        self, db: Session
    ) -> None:
        """Omitting correct_per_level does not raise and awards 0 points."""
        user, token = _make_user(db)

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={"level": "A1"},
                headers=_auth(token),
            )
            assert resp.status_code == 204
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 0

    def test_level_is_saved_to_user(self, db: Session) -> None:
        """The detected level is persisted on the user regardless of points."""
        user, token = _make_user(db, level=CEFRLevel.A1)

        c = _client(db)
        try:
            c.post(
                "/api/v1/level-test/result",
                json={"level": "B1", "correct_per_level": {"B1": 1}},
                headers=_auth(token),
            )
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.level == CEFRLevel.B1

    def test_all_levels_award_correct_base_points(self, db: Session) -> None:
        """Each CEFR level uses the correct base: A1=5, A2=10, B1=15, B2=20."""
        user, token = _make_user(db)

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={
                    "level": "B2",
                    "correct_per_level": {"A1": 1, "A2": 1, "B1": 1, "B2": 1},
                },
                headers=_auth(token),
            )
            assert resp.status_code == 204
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 5 + 10 + 15 + 20  # 50

    def test_negative_count_is_rejected(self, db: Session) -> None:
        """Negative correct counts must return 422, not silently subtract points."""
        user, token = _make_user(db)

        c = _client(db)
        try:
            resp = c.post(
                "/api/v1/level-test/result",
                json={"level": "A1", "correct_per_level": {"A1": -3}},
                headers=_auth(token),
            )
            assert resp.status_code == 422
        finally:
            app.dependency_overrides.clear()

        db.refresh(user)
        assert user.fl_score == 0
