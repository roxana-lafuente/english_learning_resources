"""Tests for the Systeme.io contact service.

These cover the bug where the contact name and utm_source were missing from
the payload. Systeme.io's contacts endpoint expects custom fields under a
`fields` array keyed by slug — top-level firstName/lastName keys are ignored.
"""

from typing import Any
from unittest.mock import MagicMock, patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.user import User
from app.services import systemeio


@pytest.fixture(autouse=True)
def reset_tag_cache() -> None:
    systemeio._tag_ids = {
        systemeio._TAG_LINGUAE_APP: 1234,
        systemeio._TAG_INTERESTED: 5678,
    }


@pytest.fixture
def fake_token() -> Any:
    with patch.object(systemeio.config, "SYSTEMEIO_TOKEN", "test-token"):
        yield


def _ok_post() -> MagicMock:
    """An httpx.post mock that returns 201 with a contact ID."""
    mock = MagicMock()
    mock.return_value.status_code = 201
    mock.return_value.json.return_value = {"id": 99}
    mock.return_value.text = ""
    return mock


class TestAddContactPayload:
    def test_sends_first_name_and_surname_in_fields_array(
        self, fake_token: None
    ) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "Ada Lovelace")

        # First call is the contact creation; later calls are tag application.
        contact_call = mock_post.call_args_list[0]
        payload = contact_call.kwargs["json"]
        assert payload["email"] == "u@example.com"
        assert {"slug": "first_name", "value": "Ada"} in payload["fields"]
        assert {"slug": "surname", "value": "Lovelace"} in payload["fields"]

    def test_single_word_name_only_sends_first_name(self, fake_token: None) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "Ada")

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert {"slug": "first_name", "value": "Ada"} in payload["fields"]
        assert all(f["slug"] != "surname" for f in payload["fields"])

    def test_multi_word_surname_joined(self, fake_token: None) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "Ada Maria Lovelace King")

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert {"slug": "first_name", "value": "Ada"} in payload["fields"]
        assert {
            "slug": "surname",
            "value": "Maria Lovelace King",
        } in payload["fields"]

    def test_sends_utm_source_in_fields_array(self, fake_token: None) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "Ada Lovelace", utm_source="google")

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert {"slug": "utm_source", "value": "google"} in payload["fields"]

    def test_no_name_no_utm_omits_fields(self, fake_token: None) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", None)

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert payload == {"email": "u@example.com"}

    def test_blank_name_treated_as_missing(self, fake_token: None) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "   ", utm_source="referral")

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert payload["fields"] == [{"slug": "utm_source", "value": "referral"}]

    def test_no_top_level_firstname_key(self, fake_token: None) -> None:
        """Systeme.io ignores top-level firstName — make sure we don't send it."""
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            systemeio.add_contact("u@example.com", "Ada Lovelace", utm_source="x")

        payload = mock_post.call_args_list[0].kwargs["json"]
        assert "firstName" not in payload
        assert "lastName" not in payload


class TestRegisterPropagatesUserData:
    """End-to-end: /auth/register should pass name and utm_source through."""

    def test_register_sends_name_and_utm_to_systemeio(
        self, auth_client: TestClient, auth_db: Session, fake_token: None
    ) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            response = auth_client.post(
                "/api/v1/auth/register",
                json={
                    "email": "ada@example.com",
                    "password": "secret123",
                    "name": "Ada Lovelace",
                    "utm_source": "google",
                },
            )

        assert response.status_code == 201
        # First POST is contact creation.
        payload = mock_post.call_args_list[0].kwargs["json"]
        assert payload["email"] == "ada@example.com"
        assert {"slug": "first_name", "value": "Ada"} in payload["fields"]
        assert {"slug": "surname", "value": "Lovelace"} in payload["fields"]
        assert {"slug": "utm_source", "value": "google"} in payload["fields"]

        user = auth_db.query(User).filter(User.email == "ada@example.com").first()
        assert user is not None
        assert user.utm_source == "google"

    def test_register_without_utm_omits_field(
        self, auth_client: TestClient, fake_token: None
    ) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            response = auth_client.post(
                "/api/v1/auth/register",
                json={
                    "email": "noutm@example.com",
                    "password": "secret123",
                    "name": "Grace Hopper",
                },
            )

        assert response.status_code == 201
        payload = mock_post.call_args_list[0].kwargs["json"]
        assert all(f.get("slug") != "utm_source" for f in payload.get("fields", []))
        assert {"slug": "first_name", "value": "Grace"} in payload["fields"]

    def test_oauth_signin_sends_name_and_utm_to_systemeio(
        self, auth_client: TestClient, fake_token: None
    ) -> None:
        with patch("app.services.systemeio.httpx.post", _ok_post()) as mock_post:
            response = auth_client.post(
                "/api/v1/auth/oauth-signin",
                json={
                    "provider": "google",
                    "provider_account_id": "g-abc",
                    "email": "oauth@example.com",
                    "name": "Linus Torvalds",
                    "utm_source": "facebook",
                },
            )

        assert response.status_code == 200
        payload = mock_post.call_args_list[0].kwargs["json"]
        assert payload["email"] == "oauth@example.com"
        assert {"slug": "first_name", "value": "Linus"} in payload["fields"]
        assert {"slug": "surname", "value": "Torvalds"} in payload["fields"]
        assert {"slug": "utm_source", "value": "facebook"} in payload["fields"]
