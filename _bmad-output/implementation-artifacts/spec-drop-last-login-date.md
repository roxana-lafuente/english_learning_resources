---
title: 'Drop User.last_login_date — redundant with login_events'
type: 'refactor'
created: '2026-07-16'
status: 'done'
baseline_commit: '7a64ac0'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `User.last_login_date` is a scalar that duplicates the most-recent row in `login_events.logged_in_at`. Both are written together on every login, so `last_login_date` is always derivable from `login_events` — it's dead weight that adds a write and a column to maintain.

**Approach:** Remove the field from the `User` model and its two write sites in `auth.py`. Drop the column via an Alembic migration. Delete the now-redundant test.

## Boundaries & Constraints

**Always:**
- Keep `LoginEvent` writes unchanged — `login_events` remains the source of truth.
- Any code that needs "last login time" in the future must query `login_events`.

**Ask First:**
- If any consumer of `UserOut` or another schema is found to reference `last_login_date` at review time — halt before removing.

**Never:**
- Remove `LoginEvent` or touch `login_events` table.
- Add a replacement scalar field.
- Touch frontend code.

</frozen-after-approval>

## Code Map

- `backend/app/models/user.py` — `last_login_date` column definition (lines 72–74)
- `backend/app/api/v1/auth.py` — two write sites: `user.last_login_date = now` at lines 150 and 214
- `backend/tests/test_auth.py` — `test_login_updates_last_login_date` test (lines 246–257)
- `backend/alembic/versions/` — new migration to drop the column

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/models/user.py` — remove the `last_login_date` mapped column (lines 72–74)
- [x] `backend/app/api/v1/auth.py` — remove `user.last_login_date = now` at line 150 (password login) and line 214 (OAuth login)
- [x] `backend/tests/test_auth.py` — delete `test_login_updates_last_login_date` (lines 246–257)
- [x] `backend/alembic/versions/2484612eb876_drop_last_login_date.py` — new migration: `op.drop_column("users", "last_login_date")`; downgrade re-adds it as nullable DateTime

**Acceptance Criteria:**
- Given a search of the backend for `last_login_date`, when the refactor is complete, then only the Alembic migration files (initial schema + new drop migration) contain the name — no model, API, or test references remain.
- Given `ruff check`, `mypy`, and `pytest` all pass, then no regressions are introduced.

## Verification

**Commands:**
- `cd backend && grep -rn "last_login_date" app/ tests/` -- expected: no output
- `cd backend && .venv/bin/ruff check app/` -- expected: no errors
- `cd backend && .venv/bin/mypy app/ --ignore-missing-imports` -- expected: no errors
- `cd backend && .venv/bin/pytest tests/ -q` -- expected: all pass

## Suggested Review Order

- Migration: drops the column with a clean downgrade that restores it nullable
  [`2484612eb876_drop_last_login_date.py:24`](../../backend/alembic/versions/2484612eb876_drop_last_login_date.py#L24)

- Model: field removed; `login_events` is now sole source of last-login time
  [`user.py:69`](../../backend/app/models/user.py#L69)

- Write sites: both login paths lose the redundant assignment; LoginEvent writes unchanged
  [`auth.py:148`](../../backend/app/api/v1/auth.py#L148)

- Test: `test_login_updates_last_login_date` deleted — no replacement needed
  [`test_auth.py`](../../backend/tests/test_auth.py)
