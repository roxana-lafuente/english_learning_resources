"""Systeme.io CRM integration — add contacts on signup."""

import logging

import httpx

from app import config

logger = logging.getLogger(__name__)

_API_URL = "https://api.systeme.io/api/contacts"
_TAGS_URL = "https://api.systeme.io/api/tags"
_TAG_LINGUAE_APP = "Linguae-App"
_TAG_INTERESTED = "Interested-In-English-For-Developers"
_TAG_CHALLENGE = "English-Mastery-Listening-Challenge"

# Cached tag IDs keyed by tag name — populated on first use.
_tag_ids: dict[str, int] = {}


def _get_token() -> str:
    return config.SYSTEMEIO_TOKEN


_TAG_PAGE_SIZE = 100  # Systeme.io ignores `page`; use `limit` to bulk-fetch.


def _find_tag_id(token: str, tag_name: str) -> int | None:
    """Fetch all tags (up to 100 per request) and return the ID of tag_name."""
    page = 1
    while True:
        try:
            resp = httpx.get(
                _TAGS_URL,
                params={"limit": _TAG_PAGE_SIZE, "page": page},
                headers={"X-API-Key": token},
                timeout=10,
            )
            if resp.status_code != 200:
                break
            data = resp.json()
            for tag in data.get("items", []):
                if tag.get("name") == tag_name:
                    return int(tag["id"])
            if not data.get("hasMore"):
                break
            page += 1
        except Exception:
            logger.exception("Failed to fetch Systeme.io tags (page %s)", page)
            break
    return None


def _get_or_create_tag_id(token: str, tag_name: str) -> int | None:
    """Return the Systeme.io ID for *tag_name*, creating it if needed."""
    global _tag_ids
    if tag_name in _tag_ids:
        return _tag_ids[tag_name]

    try:
        found = _find_tag_id(token, tag_name)
        if found:
            _tag_ids[tag_name] = found
            return found

        # Tag doesn't exist yet — create it.
        resp = httpx.post(
            _TAGS_URL,
            json={"name": tag_name},
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if resp.status_code in (200, 201):
            tag_id = int(resp.json()["id"])
            _tag_ids[tag_name] = tag_id
            return tag_id

        if resp.status_code == 422:
            # Already exists (race condition) — search again.
            found = _find_tag_id(token, tag_name)
            if found:
                _tag_ids[tag_name] = found
                return found

        logger.warning(
            "Systeme.io tag creation returned %s: %s",
            resp.status_code,
            resp.text[:200],
        )
    except Exception:
        logger.exception("Failed to get/create Systeme.io tag '%s'", tag_name)

    return None


def _patch_contact_fields(contact_id: int, fields: list[dict], token: str) -> None:
    """Update fields on an existing contact via PATCH (merge-patch)."""
    try:
        resp = httpx.patch(
            f"{_API_URL}/{contact_id}",
            json={"fields": fields},
            headers={
                "X-API-Key": token,
                "Content-Type": "application/merge-patch+json",
            },
            timeout=10,
        )
        if resp.status_code not in (200, 204):
            logger.warning(
                "Systeme.io contact PATCH returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
    except Exception:
        logger.exception("Failed to PATCH Systeme.io contact id=%s", contact_id)


def _find_contact_id(email: str, token: str) -> int | None:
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
                return int(items[0]["id"])
    except Exception:
        logger.exception("Failed to look up Systeme.io contact for %s", email)
    return None


def _apply_tag(contact_id: int, token: str) -> None:
    """POST both app tags onto a contact via the dedicated tags endpoint."""
    for tag_name in (_TAG_LINGUAE_APP, _TAG_INTERESTED):
        tag_id = _get_or_create_tag_id(token, tag_name)
        if not tag_id:
            continue
        try:
            resp = httpx.post(
                f"{_API_URL}/{contact_id}/tags",
                json={"tagId": tag_id},
                headers={"X-API-Key": token, "Content-Type": "application/json"},
                timeout=10,
            )
            if resp.status_code not in (200, 201, 204):
                logger.warning(
                    "Systeme.io tag apply (%s) returned %s: %s",
                    tag_name,
                    resp.status_code,
                    resp.text[:200],
                )
        except Exception:
            logger.exception(
                "Failed to apply tag '%s' to Systeme.io contact id=%s",
                tag_name,
                contact_id,
            )


def _remove_tag(contact_id: int, token: str) -> None:
    """DELETE the Linguae-App tag from a contact when they cancel their subscription.

    Only _TAG_LINGUAE_APP is removed — _TAG_INTERESTED stays so the contact
    remains reachable for remarketing campaigns.
    """
    tag_id = _get_or_create_tag_id(token, _TAG_LINGUAE_APP)
    if not tag_id:
        return

    try:
        resp = httpx.delete(
            f"{_API_URL}/{contact_id}/tags/{tag_id}",
            headers={"X-API-Key": token},
            timeout=10,
        )
        if resp.status_code not in (200, 201, 204):
            logger.warning(
                "Systeme.io tag remove returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
    except Exception:
        logger.exception(
            "Failed to remove tag from Systeme.io contact id=%s", contact_id
        )


def add_contact(email: str, name: str | None, utm_source: str | None = None) -> None:
    """Create the contact in Systeme.io and apply the Lingua-App tag.

    Systeme.io expects contact attributes inside a `fields` array keyed by
    slug, not as top-level keys (firstName/lastName/etc. are silently ignored).
    """
    token = _get_token()
    if not token:
        return

    fields: list[dict] = []
    if name:
        parts = name.strip().split()
        if parts:
            fields.append({"slug": "first_name", "value": parts[0]})
            if len(parts) > 1:
                fields.append({"slug": "surname", "value": " ".join(parts[1:])})
    if utm_source:
        fields.append({"slug": "utm_source", "value": utm_source})

    payload: dict = {"email": email}
    if fields:
        payload["fields"] = fields

    try:
        resp = httpx.post(
            _API_URL,
            json=payload,
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if resp.status_code in (200, 201):
            contact_id = resp.json().get("id")
            if not contact_id:
                logger.warning(
                    "Systeme.io contact creation returned no ID for %s", email
                )
                return
        elif resp.status_code == 422:
            # Contact already exists — look it up, update fields, and tag it.
            contact_id = _find_contact_id(email, token)
            if not contact_id:
                logger.warning(
                    "Systeme.io: contact exists but could not be found for %s", email
                )
                return
            if fields:
                _patch_contact_fields(int(contact_id), fields, token)
        else:
            logger.warning(
                "Systeme.io contact creation returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
            return
    except Exception:
        logger.exception("Failed to add contact to Systeme.io for %s", email)
        return

    _apply_tag(int(contact_id), token)


def unsubscribe_contact(email: str) -> None:
    """Remove the Lingua-App tag from the contact when they cancel."""
    token = _get_token()
    if not token:
        return

    contact_id = _find_contact_id(email, token)
    if not contact_id:
        logger.warning("Systeme.io: contact not found for unsubscribe: %s", email)
        return

    _remove_tag(contact_id, token)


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


def _apply_challenge_tags(contact_id: int, token: str) -> None:
    """Apply the challenge tags onto a contact."""
    for tag_name in (_TAG_CHALLENGE, _TAG_INTERESTED):
        tag_id = _get_or_create_tag_id(token, tag_name)
        if not tag_id:
            continue
        try:
            resp = httpx.post(
                f"{_API_URL}/{contact_id}/tags",
                json={"tagId": tag_id},
                headers={"X-API-Key": token, "Content-Type": "application/json"},
                timeout=10,
            )
            if resp.status_code not in (200, 201, 204):
                logger.warning(
                    "Systeme.io tag apply (%s) returned %s: %s",
                    tag_name,
                    resp.status_code,
                    resp.text[:200],
                )
        except Exception:
            logger.exception(
                "Failed to apply tag '%s' to Systeme.io contact id=%s",
                tag_name,
                contact_id,
            )


def add_challenge_contact(email: str, name: str) -> None:
    """Create/upsert a challenge lead in Systeme.io and apply challenge tags.

    Does not create a Lingua-e user account. Mirrors add_contact but applies
    _TAG_CHALLENGE + _TAG_INTERESTED instead of _TAG_LINGUAE_APP + _TAG_INTERESTED.
    """
    token = _get_token()
    if not token:
        return

    fields: list[dict] = []
    parts = name.strip().split()
    if parts:
        fields.append({"slug": "first_name", "value": parts[0]})
        if len(parts) > 1:
            fields.append({"slug": "surname", "value": " ".join(parts[1:])})

    payload: dict = {"email": email}
    if fields:
        payload["fields"] = fields

    contact_id: int | None = None
    try:
        resp = httpx.post(
            _API_URL,
            json=payload,
            headers={"X-API-Key": token, "Content-Type": "application/json"},
            timeout=10,
        )
        if resp.status_code in (200, 201):
            contact_id = resp.json().get("id")
            if not contact_id:
                logger.warning(
                    "Systeme.io contact creation returned no ID for %s", email
                )
                return
            logger.info(
                "Systeme.io challenge contact created id=%s for %s", contact_id, email
            )
        elif resp.status_code == 422:
            contact_id = _find_contact_id(email, token)
            if not contact_id:
                logger.warning(
                    "Systeme.io: contact exists but could not be found for %s", email
                )
                return
            logger.info(
                "Systeme.io challenge contact already exists id=%s for %s",
                contact_id,
                email,
            )
            if fields:
                _patch_contact_fields(int(contact_id), fields, token)
        else:
            logger.warning(
                "Systeme.io contact creation returned %s: %s",
                resp.status_code,
                resp.text[:200],
            )
            return
    except Exception:
        logger.exception("Failed to add challenge contact to Systeme.io for %s", email)
        return

    logger.info("Systeme.io applying challenge tags to contact id=%s", contact_id)
    if contact_id:
        _apply_challenge_tags(int(contact_id), token)
    logger.info("Systeme.io challenge tags applied to contact id=%s", contact_id)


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
