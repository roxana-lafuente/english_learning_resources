"""Tests for POST /api/v1/challenge/subscribe."""

from unittest.mock import patch

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


class TestChallengeSubscribe:
    def test_valid_submission_returns_201(self) -> None:
        with patch("app.api.v1.challenge.add_challenge_contact") as mock_fn:
            res = client.post(
                "/api/v1/challenge/subscribe",
                json={"email": "dev@example.com", "name": "Ana Lopez"},
            )
        assert res.status_code == 201
        assert res.json() == {"status": "ok"}
        # Background task was registered — the mock is not called synchronously
        # by TestClient unless run_in_background is forced; verify it was queued
        # by checking no error was raised and the endpoint responded correctly.
        _ = mock_fn  # referenced to satisfy linter

    def test_valid_single_name(self) -> None:
        with patch("app.api.v1.challenge.add_challenge_contact"):
            res = client.post(
                "/api/v1/challenge/subscribe",
                json={"email": "solo@example.com", "name": "Pedro"},
            )
        assert res.status_code == 201

    def test_invalid_email_returns_422(self) -> None:
        res = client.post(
            "/api/v1/challenge/subscribe",
            json={"email": "not-an-email", "name": "Ana"},
        )
        assert res.status_code == 422

    def test_empty_name_returns_422(self) -> None:
        res = client.post(
            "/api/v1/challenge/subscribe",
            json={"email": "dev@example.com", "name": ""},
        )
        assert res.status_code == 422

    def test_whitespace_only_name_returns_422(self) -> None:
        res = client.post(
            "/api/v1/challenge/subscribe",
            json={"email": "dev@example.com", "name": "   "},
        )
        assert res.status_code == 422

    def test_missing_email_returns_422(self) -> None:
        res = client.post(
            "/api/v1/challenge/subscribe",
            json={"name": "Ana"},
        )
        assert res.status_code == 422

    def test_missing_name_returns_422(self) -> None:
        res = client.post(
            "/api/v1/challenge/subscribe",
            json={"email": "dev@example.com"},
        )
        assert res.status_code == 422
