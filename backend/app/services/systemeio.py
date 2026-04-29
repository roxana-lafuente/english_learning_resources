"""Systeme.io CRM integration — add contacts on signup."""

import logging

import httpx

from app import config

logger = logging.getLogger(__name__)

_API_URL = "https://api.systeme.io/api/contacts"
_TAG = "linguae-app"


def add_contact(email: str, name: str | None) -> None:
    """POST the new user to Systeme.io. Logs and swallows all errors."""
    token = config.SYSTEMEIO_TOKEN
    if not token:
        return

    first_name = (name or "").strip().split()[0] if name else ""
    payload: dict = {"email": email, "tags": [{"name": _TAG}]}
    if first_name:
        payload["firstName"] = first_name

    try:
        resp = httpx.post(
            _API_URL,
            json=payload,
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if resp.status_code not in (200, 201, 204):
            logger.warning(
                "Systeme.io contact creation returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
    except Exception:
        logger.exception("Failed to add contact to Systeme.io for %s", email)
