---
title: 'Add Interested-In-English-For-Developers tag to Systeme.io contacts'
type: 'feature'
created: '2026-05-22'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** Systeme.io contacts created at signup only received the `Linguae-App` tag, missing the pre-existing `Interested-In-English-For-Developers` interest tag needed for targeted campaigns.

**Approach:** Generify the tag helpers to accept a tag name, switch to `limit`-based tag discovery (the `page` parameter was broken — always returned the same 10 items), and apply both tags on every `_apply_tag` call.

## Suggested Review Order

1. [`backend/app/services/systemeio.py:11-17`](../../backend/app/services/systemeio.py) — renamed constants and `_tag_ids` dict replacing the single `_tag_id`
2. [`backend/app/services/systemeio.py:21-51`](../../backend/app/services/systemeio.py) — `_find_tag_id` / `_get_or_create_tag_id` now accept `tag_name`; `limit=100` fixes the pagination bug
3. [`backend/app/services/systemeio.py:130-155`](../../backend/app/services/systemeio.py) — `_apply_tag` loops over both tag names
4. [`backend/app/services/systemeio.py:158-185`](../../backend/app/services/systemeio.py) — `_remove_tag` intentionally removes only `Linguae-App` (keeps interest tag for remarketing)
