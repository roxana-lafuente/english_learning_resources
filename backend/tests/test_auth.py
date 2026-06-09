"""Auth endpoint tests.

Uses `auth_db` / `auth_client` fixtures from conftest so that db.commit()
inside endpoints uses SAVEPOINTs instead of a real commit — the outer
transaction is rolled back after every test.
"""

import secrets
from datetime import datetime

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import OAuthProvider, SubscriptionStatus, User
from app.services.auth import create_access_token, hash_password


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _create_user(
    db: Session,
    email: str,
    password: str | None = None,
    provider: OAuthProvider | None = None,
    provider_account_id: str | None = None,
) -> User:
    user = User(
        email=email,
        password_hash=hash_password(password) if password else None,
        provider=provider,
        provider_account_id=provider_account_id,
        subscription_status=SubscriptionStatus.FREE,
    )
    db.add(user)
    db.flush()
    return user


# ---------------------------------------------------------------------------
# POST /api/v1/auth/register
# ---------------------------------------------------------------------------


class TestRegister:
    def test_register_success(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "new@example.com",
                "password": "secret123",
                "name": "New User",
            },
        )
        assert response.status_code == 201
        data = response.json()
        assert data["access_token"]
        assert data["token_type"] == "bearer"
        assert data["user"]["email"] == "new@example.com"
        assert data["user"]["provider"] is None

    def test_register_returns_jwt_for_new_user(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "jwt@example.com",
                "password": "pass1234",
                "name": "JWT User",
            },
        )
        assert response.status_code == 201
        # Token must be non-empty
        assert len(response.json()["access_token"]) > 20

    def test_register_grants_trial_status_immediately(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "trial@example.com",
                "password": "pass1234",
                "name": "Trial User",
            },
        )
        assert response.status_code == 201
        assert response.json()["user"]["subscription_status"] == "trial"

    def test_register_creates_trial_subscription(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        from datetime import datetime, timedelta, timezone

        auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "trialsub@example.com",
                "password": "pass1234",
                "name": "Trial Sub",
            },
        )
        user = auth_db.query(User).filter(User.email == "trialsub@example.com").first()
        assert user is not None

        sub = (
            auth_db.query(Subscription).filter(Subscription.user_id == user.id).first()
        )
        assert sub is not None
        assert sub.status == SubscriptionStatusEnum.TRIAL
        assert sub.provider == "trial"
        assert sub.end_date is not None

        now = datetime.now(timezone.utc)
        assert sub.end_date > now + timedelta(days=6)
        assert sub.end_date < now + timedelta(days=8)

    def test_register_duplicate_email(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(auth_db, "taken@example.com", password="pass")

        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "taken@example.com",
                "password": "otherpass",
                "name": "Duplicate",
            },
        )
        assert response.status_code == 409

    def test_register_invalid_email(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={"email": "not-an-email", "password": "secret123"},
        )
        assert response.status_code == 422

    def test_register_empty_password_rejected(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={"email": "empty@example.com", "password": "", "name": "Test"},
        )
        assert response.status_code == 422

    def test_register_weak_password_rejected(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={"email": "weak@example.com", "password": "abc", "name": "Test"},
        )
        assert response.status_code == 422

    def test_register_native_language_is_null_so_welcome_screen_is_shown(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "welcome@example.com",
                "password": "pass1234",
                "name": "Test",
            },
        )
        assert response.status_code == 201
        assert response.json()["user"]["native_language"] is None

    def test_register_level_is_null_so_onboarding_is_shown(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "levelcheck@example.com",
                "password": "pass1234",
                "name": "Test",
            },
        )
        assert response.status_code == 201
        assert response.json()["user"]["level"] is None


# ---------------------------------------------------------------------------
# POST /api/v1/auth/login
# ---------------------------------------------------------------------------


class TestLogin:
    def test_login_success(self, auth_client: TestClient, auth_db: Session) -> None:
        _create_user(auth_db, "login@example.com", password="mypassword")

        response = auth_client.post(
            "/api/v1/auth/login",
            json={"email": "login@example.com", "password": "mypassword"},
        )
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"]
        assert data["user"]["email"] == "login@example.com"

    def test_login_wrong_password(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(auth_db, "wp@example.com", password="correct")

        response = auth_client.post(
            "/api/v1/auth/login",
            json={"email": "wp@example.com", "password": "wrong"},
        )
        assert response.status_code == 401

    def test_login_nonexistent_user(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/login",
            json={"email": "ghost@example.com", "password": "pass"},
        )
        assert response.status_code == 401

    def test_login_wrong_email_and_wrong_password(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/login",
            json={"email": "nobody@example.com", "password": "badpass"},
        )
        assert response.status_code == 401

    def test_login_oauth_only_user_rejected(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(
            auth_db,
            "oauth@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-123",
        )

        response = auth_client.post(
            "/api/v1/auth/login",
            json={"email": "oauth@example.com", "password": "any"},
        )
        assert response.status_code == 401

    def test_login_updates_last_login_date(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user = _create_user(auth_db, "dates@example.com", password="pass")
        assert user.last_login_date is None

        auth_client.post(
            "/api/v1/auth/login",
            json={"email": "dates@example.com", "password": "pass"},
        )
        auth_db.refresh(user)
        assert user.last_login_date is not None


# ---------------------------------------------------------------------------
# POST /api/v1/auth/oauth-signin
# ---------------------------------------------------------------------------


class TestOAuthSignIn:
    def test_creates_new_google_user(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-new",
                "email": "guser@example.com",
            },
        )
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"]
        assert data["user"]["email"] == "guser@example.com"
        assert data["user"]["provider"] == "google"

    def test_creates_new_microsoft_user(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "microsoft",
                "provider_account_id": "ms-new",
                "email": "msuser@example.com",
            },
        )
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"]
        assert data["user"]["email"] == "msuser@example.com"
        assert data["user"]["provider"] == "microsoft"

    def test_new_oauth_user_gets_trial(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-trial-new",
                "email": "oauthtrial@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["subscription_status"] == "trial"

    def test_new_oauth_user_has_trial_subscription(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-trialsub",
                "email": "oauthtrialsub@example.com",
            },
        )
        user = (
            auth_db.query(User)
            .filter(User.email == "oauthtrialsub@example.com")
            .first()
        )
        assert user is not None
        sub = (
            auth_db.query(Subscription).filter(Subscription.user_id == user.id).first()
        )
        assert sub is not None
        assert sub.status == SubscriptionStatusEnum.TRIAL

    def test_returning_oauth_user_does_not_get_new_trial(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        existing = _create_user(
            auth_db,
            "returning-notrial@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-notrial",
        )

        auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-notrial",
                "email": "returning-notrial@example.com",
            },
        )

        # Existing user created with FREE status — should remain FREE
        auth_db.refresh(existing)
        assert existing.subscription_status == SubscriptionStatus.FREE
        count = (
            auth_db.query(Subscription)
            .filter(Subscription.user_id == existing.id)
            .count()
        )
        assert count == 0

    def test_linking_oauth_to_existing_email_does_not_grant_trial(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        existing = _create_user(auth_db, "link-notrial@example.com", password="pass")

        auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-link-notrial",
                "email": "link-notrial@example.com",
            },
        )

        auth_db.refresh(existing)
        assert existing.subscription_status == SubscriptionStatus.FREE

    def test_returns_existing_google_user(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(
            auth_db,
            "returning-google@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-returning",
        )

        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-returning",
                "email": "returning-google@example.com",
            },
        )
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"]
        assert data["user"]["email"] == "returning-google@example.com"
        assert data["user"]["provider"] == "google"

    def test_returns_existing_microsoft_user(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(
            auth_db,
            "returning-ms@example.com",
            provider=OAuthProvider.MICROSOFT,
            provider_account_id="ms-returning",
        )

        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "microsoft",
                "provider_account_id": "ms-returning",
                "email": "returning-ms@example.com",
            },
        )
        assert response.status_code == 200
        data = response.json()
        assert data["access_token"]
        assert data["user"]["email"] == "returning-ms@example.com"
        assert data["user"]["provider"] == "microsoft"

    def test_returns_existing_oauth_user(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(
            auth_db,
            "returning@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-exist",
        )

        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-exist",
                "email": "returning@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["email"] == "returning@example.com"

    def test_links_oauth_to_existing_email_account(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user = _create_user(auth_db, "link@example.com", password="pass")
        assert user.provider is None

        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "microsoft",
                "provider_account_id": "ms-link",
                "email": "link@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["provider"] == "microsoft"

    def test_new_oauth_user_native_language_is_null_so_welcome_screen_is_shown(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-welcome",
                "email": "oauthwelcome@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["native_language"] is None

    def test_new_oauth_user_level_is_null_so_onboarding_is_shown(
        self, auth_client: TestClient
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-levelcheck",
                "email": "oauthlevel@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["level"] is None

    def test_returning_oauth_user_native_language_preserved(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        from app.models.user import NativeLanguage

        user = _create_user(
            auth_db,
            "returning-native@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-native",
        )
        user.native_language = NativeLanguage.ES
        auth_db.flush()

        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-native",
                "email": "returning-native@example.com",
            },
        )
        assert response.status_code == 200
        assert response.json()["user"]["native_language"] == "es"

    def test_invalid_provider_returns_400(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "github",
                "provider_account_id": "gh-1",
                "email": "gh@example.com",
            },
        )
        assert response.status_code == 400

    def test_new_oauth_user_persists_anon_session_id_when_provided(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        import uuid as uuid_lib

        anon_id = uuid_lib.uuid4()
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-anon",
                "email": "anon@example.com",
                "anon_session_id": str(anon_id),
            },
        )
        assert response.status_code == 200

        user = auth_db.query(User).filter(User.email == "anon@example.com").first()
        assert user is not None
        assert user.anon_session_id == anon_id

    def test_new_oauth_user_anon_session_id_null_when_absent(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-noanon",
                "email": "noanon@example.com",
            },
        )
        assert response.status_code == 200

        user = auth_db.query(User).filter(User.email == "noanon@example.com").first()
        assert user is not None
        assert user.anon_session_id is None

    def test_malformed_anon_session_id_is_silently_ignored(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/oauth-signin",
            json={
                "provider": "google",
                "provider_account_id": "g-badanon",
                "email": "badanon@example.com",
                "anon_session_id": "not-a-real-uuid",
            },
        )
        assert response.status_code == 200

        user = auth_db.query(User).filter(User.email == "badanon@example.com").first()
        assert user is not None
        assert user.anon_session_id is None

    def test_register_persists_anon_session_id_when_provided(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        import uuid as uuid_lib

        anon_id = uuid_lib.uuid4()
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "regwithanon@example.com",
                "password": "pass1234",
                "name": "Reg",
                "anon_session_id": str(anon_id),
            },
        )
        assert response.status_code == 201

        user = (
            auth_db.query(User).filter(User.email == "regwithanon@example.com").first()
        )
        assert user is not None
        assert user.anon_session_id == anon_id

    def test_register_malformed_anon_session_id_is_silently_ignored(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        response = auth_client.post(
            "/api/v1/auth/register",
            json={
                "email": "regbadanon@example.com",
                "password": "pass1234",
                "name": "Reg",
                "anon_session_id": "garbage",
            },
        )
        assert response.status_code == 201

        user = (
            auth_db.query(User).filter(User.email == "regbadanon@example.com").first()
        )
        assert user is not None
        assert user.anon_session_id is None


# ---------------------------------------------------------------------------
# GET /api/v1/auth/me
# ---------------------------------------------------------------------------


class TestMe:
    def test_me_returns_current_user(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user = _create_user(auth_db, "me@example.com", password="pass")
        token = create_access_token({"sub": str(user.id)})

        response = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert response.status_code == 200
        assert response.json()["email"] == "me@example.com"

    def test_me_no_token_returns_401(self, auth_client: TestClient) -> None:
        response = auth_client.get("/api/v1/auth/me")
        assert response.status_code == 401

    def test_me_invalid_token_returns_401(self, auth_client: TestClient) -> None:
        response = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": "Bearer this.is.invalid"},
        )
        assert response.status_code == 401

    def test_me_expired_token_returns_401(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        from datetime import timedelta

        user = _create_user(auth_db, "expired@example.com", password="pass")
        # Create a token that expired 1 hour ago
        token = create_access_token(
            {"sub": str(user.id)}, expires_delta=timedelta(hours=-1)
        )

        response = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert response.status_code == 401

    def test_me_token_missing_sub_returns_401(self, auth_client: TestClient) -> None:
        """A valid JWT that has no 'sub' claim must be rejected."""
        token = create_access_token({"role": "ghost"})  # no "sub" key

        response = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert response.status_code == 401

    def test_me_token_for_nonexistent_user_returns_401(
        self, auth_client: TestClient
    ) -> None:
        """A structurally valid token whose user ID doesn't exist must be rejected."""
        import uuid

        token = create_access_token({"sub": str(uuid.uuid4())})

        response = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert response.status_code == 401


# ---------------------------------------------------------------------------
# POST /api/v1/auth/forgot-password
# ---------------------------------------------------------------------------


class TestForgotPassword:
    def test_known_password_user_returns_200(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _create_user(auth_db, "fp-known@example.com", password="pass1234")

        response = auth_client.post(
            "/api/v1/auth/forgot-password",
            json={"email": "fp-known@example.com"},
        )
        assert response.status_code == 200

    def test_unknown_email_returns_200(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/forgot-password",
            json={"email": "nobody@example.com"},
        )
        assert response.status_code == 200

    def test_oauth_only_user_returns_200_no_token(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user = _create_user(
            auth_db,
            "fp-oauth@example.com",
            provider=OAuthProvider.GOOGLE,
            provider_account_id="g-fp",
        )

        response = auth_client.post(
            "/api/v1/auth/forgot-password",
            json={"email": "fp-oauth@example.com"},
        )
        assert response.status_code == 200
        # No token should be set for OAuth-only users.
        auth_db.refresh(user)
        assert user.password_reset_token is None

    def test_stores_reset_token_for_password_user(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user = _create_user(auth_db, "fp-token@example.com", password="pass1234")

        auth_client.post(
            "/api/v1/auth/forgot-password",
            json={"email": "fp-token@example.com"},
        )
        auth_db.refresh(user)
        assert user.password_reset_token is not None
        assert len(user.password_reset_token) > 10

    def test_token_expiry_is_set_in_future(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        from datetime import timezone

        user = _create_user(auth_db, "fp-expiry@example.com", password="pass1234")

        auth_client.post(
            "/api/v1/auth/forgot-password",
            json={"email": "fp-expiry@example.com"},
        )
        auth_db.refresh(user)
        assert user.password_reset_expires is not None
        from datetime import datetime

        now = datetime.now(timezone.utc)
        expires = (
            user.password_reset_expires.replace(tzinfo=timezone.utc)
            if user.password_reset_expires.tzinfo is None
            else user.password_reset_expires
        )
        assert expires > now


# ---------------------------------------------------------------------------
# POST /api/v1/auth/reset-password
# ---------------------------------------------------------------------------


class TestResetPassword:
    def _setup_user_with_token(
        self, auth_db: Session, email: str, password: str = "pass1234"
    ) -> tuple[User, str]:
        from datetime import timedelta, timezone

        user = _create_user(auth_db, email, password=password)
        token = secrets.token_urlsafe(32)
        user.password_reset_token = token
        user.password_reset_expires = datetime.now(timezone.utc) + timedelta(hours=1)
        auth_db.flush()
        return user, token

    def test_valid_token_resets_password(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user, token = self._setup_user_with_token(auth_db, "rp-valid@example.com")

        response = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "newpass1234"},
        )
        assert response.status_code == 200

        auth_db.refresh(user)
        from app.services.auth import verify_password as vp

        assert vp("newpass1234", user.password_hash)  # type: ignore[arg-type]

    def test_valid_token_clears_reset_fields(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        user, token = self._setup_user_with_token(auth_db, "rp-clear@example.com")

        auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "newpass1234"},
        )
        auth_db.refresh(user)
        assert user.password_reset_token is None
        assert user.password_reset_expires is None

    def test_invalid_token_returns_422(self, auth_client: TestClient) -> None:
        response = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": "garbage-token-xyz", "new_password": "newpass1234"},
        )
        assert response.status_code == 422
        assert response.json()["detail"] == "Invalid reset link."

    def test_expired_token_returns_422(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        from datetime import timedelta, timezone

        user = _create_user(auth_db, "rp-expired@example.com", password="pass1234")
        token = secrets.token_urlsafe(32)
        user.password_reset_token = token
        # Set expiry 2 hours in the past
        user.password_reset_expires = datetime.now(timezone.utc) - timedelta(hours=2)
        auth_db.flush()

        response = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "newpass1234"},
        )
        assert response.status_code == 422
        assert response.json()["detail"] == "Reset link has expired."

    def test_weak_password_returns_422(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _, token = self._setup_user_with_token(auth_db, "rp-weak@example.com")

        response = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "abc"},
        )
        assert response.status_code == 422

    def test_digits_only_password_returns_422(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _, token = self._setup_user_with_token(auth_db, "rp-digits@example.com")

        response = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "12345678"},
        )
        assert response.status_code == 422

    def test_token_cannot_be_reused(
        self, auth_client: TestClient, auth_db: Session
    ) -> None:
        _, token = self._setup_user_with_token(auth_db, "rp-reuse@example.com")

        # First use succeeds
        r1 = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "newpass1234"},
        )
        assert r1.status_code == 200

        # Second use fails — token has been cleared
        r2 = auth_client.post(
            "/api/v1/auth/reset-password",
            json={"token": token, "new_password": "anotherpass1"},
        )
        assert r2.status_code == 422


# ---------------------------------------------------------------------------
# get_optional_user dependency — authenticated path
# ---------------------------------------------------------------------------


class TestGetOptionalUserAuthenticated:
    def test_valid_token_resolves_to_user_on_optional_auth_endpoint(
        self, auth_db: Session
    ) -> None:
        """get_optional_user must return the matching User when a valid token is sent."""
        from fastapi.testclient import TestClient

        from app.database import get_db
        from app.main import app
        from app.models.topic import Topic
        from app.models.lesson import Lesson
        from app.models.user import CEFRLevel

        user = _create_user(auth_db, "opt-valid@example.com", password="pass")
        token = create_access_token({"sub": str(user.id)})

        topic = Topic(
            title="Optional Auth Topic",
            slug="opt-auth-topic-valid",
            order_index=99,
            level=CEFRLevel.A1,
        )
        auth_db.add(topic)
        auth_db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="Optional Auth Lesson",
            slug="opt-auth-lesson-valid",
            difficulty_level=1,
        )
        auth_db.add(lesson)
        auth_db.flush()
        auth_db.commit()

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        try:
            client = TestClient(app)
            resp = client.get(
                f"/api/v1/lessons/{lesson.slug}/exercises",
                headers={"Authorization": f"Bearer {token}"},
            )
        finally:
            app.dependency_overrides.clear()

        # The endpoint resolves optional_user to our user and returns 200
        assert resp.status_code == 200
