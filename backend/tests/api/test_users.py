"""Tests for PATCH /api/v1/users/me — level-change restriction.

Free users may set their level once (onboarding) but cannot change it afterwards.
Premium (paid) users can change their level at any time.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.auth import hash_password


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _create_user(
    db: Session,
    *,
    email: str,
    subscription_status: SubscriptionStatus,
    level: CEFRLevel | None = None,
) -> User:
    user = User(
        email=email,
        password_hash=hash_password("password"),
        subscription_status=subscription_status,
        level=level,
    )
    db.add(user)
    db.flush()
    return user


def _make_client(auth_db: Session, user: User) -> TestClient:
    def override_db():
        yield auth_db

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_current_user] = lambda: user
    app.dependency_overrides[get_optional_user] = lambda: user
    client = TestClient(app)
    return client


# ---------------------------------------------------------------------------
# Tests
# ---------------------------------------------------------------------------


class TestLevelChangeRestriction:
    def test_free_user_can_set_level_for_the_first_time(
        self, auth_db: Session
    ) -> None:
        """A free user with no level set can choose their initial level."""
        user = _create_user(
            auth_db,
            email="free_new@example.com",
            subscription_status=SubscriptionStatus.FREE,
            level=None,
        )
        client = _make_client(auth_db, user)

        response = client.patch("/api/v1/users/me", json={"level": "A1"})

        assert response.status_code == 200
        assert response.json()["level"] == "A1"
        app.dependency_overrides.clear()

    def test_free_user_cannot_change_existing_level(
        self, auth_db: Session
    ) -> None:
        """A free user who already has a level cannot switch to a different one."""
        user = _create_user(
            auth_db,
            email="free_existing@example.com",
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        client = _make_client(auth_db, user)

        response = client.patch("/api/v1/users/me", json={"level": "A2"})

        assert response.status_code == 403
        app.dependency_overrides.clear()

    def test_free_user_setting_same_level_is_a_noop(
        self, auth_db: Session
    ) -> None:
        """Patching with the current level is always allowed (nothing changes)."""
        user = _create_user(
            auth_db,
            email="free_same@example.com",
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        client = _make_client(auth_db, user)

        response = client.patch("/api/v1/users/me", json={"level": "A1"})

        assert response.status_code == 200
        app.dependency_overrides.clear()

    def test_premium_user_can_change_level(self, auth_db: Session) -> None:
        """A paid user can switch from one level to another at any time."""
        user = _create_user(
            auth_db,
            email="paid@example.com",
            subscription_status=SubscriptionStatus.PAID,
            level=CEFRLevel.A1,
        )
        client = _make_client(auth_db, user)

        response = client.patch("/api/v1/users/me", json={"level": "B1"})

        assert response.status_code == 200
        assert response.json()["level"] == "B1"
        app.dependency_overrides.clear()

    def test_premium_user_can_change_level_multiple_times(
        self, auth_db: Session
    ) -> None:
        """A paid user can change their level more than once."""
        user = _create_user(
            auth_db,
            email="paid_multi@example.com",
            subscription_status=SubscriptionStatus.PAID,
            level=CEFRLevel.A1,
        )
        client = _make_client(auth_db, user)

        client.patch("/api/v1/users/me", json={"level": "A2"})
        response = client.patch("/api/v1/users/me", json={"level": "B1"})

        assert response.status_code == 200
        assert response.json()["level"] == "B1"
        app.dependency_overrides.clear()
