"""Systeme.io CRM integration — add contacts on signup."""

import logging

import httpx

from app import config

logger = logging.getLogger(__name__)

_API_URL = "https://api.systeme.io/api/contacts"
_TAG = "Lingua-App"


def _get_token() -> str:
    return config.SYSTEMEIO_TOKEN


def _find_contact_id(email: str, token: str) -> str | None:
    """Return the Systeme.io contact ID for *email*, or None if not found."""
    try:
        resp = httpx.get(
            _API_URL,
            params={"email": email},
            headers={"X-API-Key": token},
            timeout=10,
        )
        if resp.status_code == 200:
            items = resp.json().get("items", [])
            if items:
                return str(items[0]["id"])
    except Exception:
        logger.exception("Failed to look up Systeme.io contact for %s", email)
    return None


def _apply_tag(contact_id: str, token: str) -> None:
    """PATCH the Lingua-App tag onto a contact, skipping if already present."""
    try:
        resp = httpx.get(
            f"{_API_URL}/{contact_id}",
            headers={"X-API-Key": token},
            timeout=10,
        )
        if resp.status_code != 200:
            logger.warning(
                "Systeme.io contact fetch returned %s for id=%s",
                resp.status_code,
                contact_id,
            )
            return

        existing_tags: list[dict] = resp.json().get("tags", [])
        if any(t.get("name") == _TAG for t in existing_tags):
            return  # tag already present

        patch = httpx.patch(
            f"{_API_URL}/{contact_id}",
            json={"tags": existing_tags + [{"name": _TAG}]},
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if patch.status_code not in (200, 201, 204):
            logger.warning(
                "Systeme.io tag patch returned %s: %s",
                patch.status_code,
                patch.text[:200],
            )
    except Exception:
        logger.exception("Failed to apply tag for Systeme.io contact id=%s", contact_id)


def add_contact(email: str, name: str | None) -> None:
    """Create the contact in Systeme.io and apply the Lingua-App tag."""
    token = _get_token()
    if not token:
        return

    first_name = (name or "").strip().split()[0] if name else ""
    payload: dict = {"email": email}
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
            return

        contact_id = str(resp.json().get("id", ""))
        if not contact_id:
            logger.warning("Systeme.io contact creation returned no ID for %s", email)
            return
    except Exception:
        logger.exception("Failed to add contact to Systeme.io for %s", email)
        return

    # Use the ID from the creation response — no need to look it up.
    _apply_tag(contact_id, token)


def unsubscribe_contact(email: str) -> None:
    """Remove the Lingua-App tag from the contact when they cancel."""
    token = _get_token()
    if not token:
        return

    contact_id = _find_contact_id(email, token)
    if not contact_id:
        logger.warning("Systeme.io: contact not found for unsubscribe: %s", email)
        return

    try:
        resp = httpx.get(
            f"{_API_URL}/{contact_id}",
            headers={"X-API-Key": token},
            timeout=10,
        )
        if resp.status_code != 200:
            logger.warning(
                "Systeme.io contact fetch returned %s for %s",
                resp.status_code,
                email,
            )
            return

        remaining_tags = [
            t for t in resp.json().get("tags", []) if t.get("name") != _TAG
        ]
        patch = httpx.patch(
            f"{_API_URL}/{contact_id}",
            json={"tags": remaining_tags},
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if patch.status_code not in (200, 201, 204):
            logger.warning(
                "Systeme.io unsubscribe returned %s: %s",
                patch.status_code,
                patch.text[:200],
            )
    except Exception:
        logger.exception("Failed to unsubscribe contact from Systeme.io for %s", email)


def resubscribe_contact(email: str) -> None:
    """Re-add the Lingua-App tag when the user subscribes again."""
    token = _get_token()
    if not token:
        return

    contact_id = _find_contact_id(email, token)
    if not contact_id:
        add_contact(email, None)
        return

    _apply_tag(contact_id, token)


def delete_contact(email: str) -> None:
    """Delete the contact from Systeme.io when the user deletes their account."""
    token = _get_token()
    if not token:
        return

    contact_id = _find_contact_id(email, token)
    if not contact_id:
        logger.warning("Systeme.io: contact not found for deletion: %s", email)
        return

    try:
        resp = httpx.delete(
            f"{_API_URL}/{contact_id}",
            headers={"X-API-Key": token},
            timeout=10,
        )
        if resp.status_code not in (200, 201, 204):
            logger.warning(
                "Systeme.io contact deletion returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
    except Exception:
        logger.exception("Failed to delete contact from Systeme.io for %s", email)
