---
title: 'Centralize all writes to User.subscription_status through a single service function'
type: 'refactor'
created: '2026-07-16'
status: 'done'
baseline_commit: '5238727'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `User.subscription_status` is written with hardcoded enum values from 6+ scattered call sites (auth, payments, exercises, testimonials, subscriptions service, and the lazy-sync guard). Any new code path that forgets to update this field — or writes the wrong value — silently diverges from the `subscriptions` table. The lazy-sync safety net only fires on authenticated HTTP requests, not on webhooks or background jobs.

**Approach:** Extract the derivation logic (currently inline in `dependencies/auth.py`) into a single `sync_access_level(user, db)` function in `app/services/subscriptions.py`. Replace all direct `user.subscription_status = X` assignments (except the initial FREE default on User creation and the bulk UPDATE in `expire_trials`) with a call to this function, which re-reads the `subscriptions` table and sets the correct value.

## Boundaries & Constraints

**Always:**
- `sync_access_level` must implement exactly the same logic as the current lazy-sync guard in `dependencies/auth.py`: ACTIVE/CANCELED-in-period → PAID; valid TRIAL → TRIAL; otherwise FREE.
- Call `sync_access_level` only **after** the underlying `Subscription` row has been written and flushed, so the read sees the latest state.
- Keep `User` creation default as `FREE` — no subscription exists at that moment, reading the subscriptions table would always return FREE anyway.
- Keep the bulk `UPDATE` in `expire_trials()` unchanged — replacing it with per-user sync calls would be O(N) queries instead of 2.

**Ask First:**
- If `sync_access_level` produces a different result than the hardcoded value at any call site during implementation (i.e. if logic would have disagreed), halt and report before proceeding.

**Never:**
- Add a new direct `user.subscription_status = X` assignment anywhere; always go through `sync_access_level`.
- Change the `SubscriptionStatus` or `SubscriptionStatusEnum` enum values.
- Touch the frontend or any Pydantic response schema.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Signup with trial | New user + TRIAL Subscription created | `sync_access_level` reads valid TRIAL sub → sets TRIAL | — |
| Payment confirmed | ACTIVE Subscription exists | `sync_access_level` reads ACTIVE → sets PAID | — |
| Payment webhook PAST_DUE | Sub not ACTIVE/CANCELED-in-period, no valid TRIAL | sets FREE | — |
| Referral reward granted | TRIAL Subscription just created for referrer | `sync_access_level` reads TRIAL → sets TRIAL | — |
| No subscription row | New user before any sub is created | sets FREE | — |

</frozen-after-approval>

## Code Map

- `backend/app/services/subscriptions.py` — add `sync_access_level(user, db)` here; already imports Subscription, SubscriptionStatusEnum, User, SubscriptionStatus
- `backend/app/dependencies/auth.py` — lazy-sync guard (lines 42–82) to replace with `sync_access_level` call
- `backend/app/api/v1/auth.py` — line 60: direct TRIAL set after trial sub creation
- `backend/app/api/v1/payments.py` — lines 151, 396, 437: three direct PAID/FREE sets in checkout + webhook handlers
- `backend/app/api/v1/exercises.py` — lines 49–50: direct TRIAL set as referral reward
- `backend/app/api/v1/testimonials.py` — lines 76–77: direct TRIAL set on testimonial submission

## Tasks & Acceptance

**Execution:**
- [ ] `backend/app/services/subscriptions.py` — add `sync_access_level(user: User, db: Session) -> None` that implements the derive logic (ACTIVE/CANCELED-in-period → PAID; valid TRIAL → TRIAL; else FREE) and writes `user.subscription_status` only if it differs — extracted verbatim from `dependencies/auth.py` lines 51–82
- [ ] `backend/app/dependencies/auth.py` — replace the inline lazy-sync block (lines 42–82) with `from app.services.subscriptions import sync_access_level` and a single `sync_access_level(user, db)` call
- [ ] `backend/app/api/v1/auth.py` — remove `user.subscription_status = SubscriptionStatus.TRIAL` at line 60; replace with `sync_access_level(user, db)` (call after `db.flush()` so the TRIAL sub row is visible)
- [ ] `backend/app/api/v1/payments.py` — replace the three direct sets (lines 151, 396, 437) with `sync_access_level(current_user/user, db)` after the Subscription row is written in each branch
- [ ] `backend/app/api/v1/exercises.py` — replace the `owner.subscription_status = SubscriptionStatus.TRIAL` block (lines 49–50) with `sync_access_level(owner, db)`
- [ ] `backend/app/api/v1/testimonials.py` — replace the `user.subscription_status = SubscriptionStatus.TRIAL` block (lines 76–77) with `sync_access_level(user, db)`

**Acceptance Criteria:**
- Given a search of the codebase for `user.subscription_status =` (assignment, not comparison), when the refactor is complete, then only `User` model column definition, `expire_trials` bulk UPDATE, and `User(subscription_status=FREE)` creation remain — no other direct assignments exist.
- Given `ruff check`, `mypy`, and `pytest` all pass, then no regressions are introduced.
- Given a user signs up and receives a trial, when `GET /api/v1/auth/me` is called, then `subscription_status` is `"trial"`.
- Given a webhook fires `customer.subscription.deleted` for an active subscriber, when the handler runs, then the user's `subscription_status` becomes `"free"` as derived from the subscriptions table.

## Design Notes

`sync_access_level` should be a thin function (~15 lines). It must **not** call `db.commit()` itself — the caller already commits. It only sets the field if the derived value differs, to avoid unnecessary dirty-marking:

```python
def sync_access_level(user: User, db: Session) -> None:
    now = datetime.now(timezone.utc)
    paid = db.query(Subscription).filter(
        Subscription.user_id == user.id,
        Subscription.status.in_([SubscriptionStatusEnum.ACTIVE, SubscriptionStatusEnum.CANCELED]),
        (Subscription.status == SubscriptionStatusEnum.ACTIVE) | (Subscription.end_date > now),
    ).first()
    if paid:
        correct = SubscriptionStatus.PAID
    else:
        trial = db.query(Subscription).filter(
            Subscription.user_id == user.id,
            Subscription.status == SubscriptionStatusEnum.TRIAL,
            Subscription.end_date > now,
        ).first()
        correct = SubscriptionStatus.TRIAL if trial else SubscriptionStatus.FREE
    if user.subscription_status != correct:
        user.subscription_status = correct
```

## Verification

**Commands:**
- `cd backend && grep -rn "subscription_status\s*=" app/api/ app/services/ app/dependencies/` -- expected: only `expire_trials` bulk update and `User(subscription_status=` creation remain
- `cd backend && .venv/bin/ruff check app/` -- expected: no errors
- `cd backend && .venv/bin/mypy app/ --ignore-missing-imports` -- expected: no errors
- `cd backend && .venv/bin/pytest tests/ -q` -- expected: all pass

## Suggested Review Order

**Core derivation logic**

- Single source of truth: the `sync_access_level` function that replaces all hardcoded sets
  [`subscriptions.py:13`](../../backend/app/services/subscriptions.py#L13)

**Lazy-sync rewrite**

- Dependency now delegates to `sync_access_level`; commit only if the field changed
  [`auth.py:41`](../../backend/app/dependencies/auth.py#L41)

**Write-site replacements**

- Trial creation at signup: `db.flush()` then `sync_access_level` instead of direct TRIAL set
  [`auth.py:57`](../../backend/app/api/v1/auth.py#L57)

- Checkout activation: `sync_access_level` after new Subscription row is flushed
  [`payments.py:138`](../../backend/app/api/v1/payments.py#L138)

- Webhook SUSPENDED (PAST_DUE): `sync_access_level` derives FREE after status update
  [`payments.py:393`](../../backend/app/api/v1/payments.py#L393)

- Webhook ACTIVATED: `sync_access_level` sets PAID after status update
  [`payments.py:435`](../../backend/app/api/v1/payments.py#L435)

- Referral reward: removed FREE guard; sync handles all cases correctly
  [`exercises.py:34`](../../backend/app/api/v1/exercises.py#L34)

- Testimonial reward: removed FREE guard; sync handles all cases correctly
  [`testimonials.py:73`](../../backend/app/api/v1/testimonials.py#L73)

**Tests**

- Fixed: PAID user test now has an ACTIVE Subscription row so `sync_access_level` derives PAID correctly
  [`test_testimonials.py`](../../backend/tests/test_testimonials.py)
