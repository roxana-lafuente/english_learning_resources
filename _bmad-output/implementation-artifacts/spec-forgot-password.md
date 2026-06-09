---
title: 'Forgot Password'
type: 'feature'
created: '2026-06-09'
status: 'in-review'
baseline_commit: 'a1729f4271293c0fe8c33685a29030e833877ea1'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Email/password users who forget their password have no recovery path — they are locked out with no way to regain access.

**Approach:** Add a "Forgot password?" link on the login screen that triggers a reset-token email (via Resend) to the user's address. A second page validates the token and lets the user set a new password.

## Boundaries & Constraints

**Always:**
- The `/forgot-password` endpoint always returns 200 regardless of whether the email exists (prevents user enumeration).
- Reset tokens expire after 1 hour and are single-use (cleared on successful reset).
- Store tokens as `secrets.token_urlsafe(32)` — plain text in DB is acceptable for short-lived tokens; no extra hashing needed.
- OAuth-only users (no `password_hash`) silently receive a 200 but no email is sent.
- Send from `noreply@roxanalafuente.com`. Resend API key comes from `RESEND_API_KEY` env var.
- New password must meet the existing strength rules (same validation used at registration).

**Ask First:**
- If the Resend domain verification is not yet done and email delivery fails, HALT and report to user before leaving the backend endpoint as a stub.

**Never:**
- Do not log or expose reset tokens in API responses or server logs.
- Do not allow reset tokens to be reused after successful password update.
- Do not add rate-limiting in this spec (out of scope).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Valid email, password user | `POST /forgot-password` with registered email | 200; reset email sent with link | — |
| Unknown email | `POST /forgot-password` with unregistered email | 200; no email sent | — |
| OAuth-only user | `POST /forgot-password` with OAuth-only email | 200; no email sent | — |
| Valid token, within expiry | `POST /reset-password` with correct token + new password | 200; password updated, token cleared | — |
| Expired token | `POST /reset-password` with token older than 1 hour | 422 `{"detail": "Reset link has expired."}` | Show error on reset page |
| Invalid / unknown token | `POST /reset-password` with garbage token | 422 `{"detail": "Invalid reset link."}` | Show error on reset page |
| Weak new password | `POST /reset-password` with short/weak password | 422 pydantic validation error | Show error on reset page |

</frozen-after-approval>

## Code Map

- `backend/app/models/user.py` -- User model; add `password_reset_token` and `password_reset_expires` columns
- `backend/alembic/versions/` -- new migration for the two new columns
- `backend/app/api/v1/auth.py` -- add `POST /forgot-password` and `POST /reset-password` endpoints
- `backend/app/config.py` -- add `RESEND_API_KEY` setting
- `backend/requirements.txt` -- add `resend>=2.0.0`
- `frontend/app/login/LoginContent.tsx` -- add "Forgot password?" link below the password field
- `frontend/app/forgot-password/page.tsx` -- new page: email input form
- `frontend/app/reset-password/page.tsx` -- new page: new-password form, reads `?token=` from URL
- `frontend/lib/i18n.tsx` -- add `auth.forgotPassword*` and `auth.resetPassword*` strings in both `en` and `es`

## Tasks & Acceptance

**Execution:**
- [x] `backend/requirements.txt` -- add `resend>=2.0.0` -- email sending dependency
- [x] `backend/app/config.py` -- add `RESEND_API_KEY: str` setting -- makes key injectable via env
- [x] `backend/app/models/user.py` -- add `password_reset_token: Optional[str]` and `password_reset_expires: Optional[datetime]` columns -- stores pending reset state
- [x] `backend/alembic/versions/c486a69f7050_add_password_reset_fields.py` -- migration adding the two columns to `users` -- keeps schema in sync
- [x] `backend/app/api/v1/auth.py` -- add `POST /api/v1/auth/forgot-password` (body: `email`) and `POST /api/v1/auth/reset-password` (body: `token`, `new_password`) -- core feature logic
- [x] `frontend/lib/i18n.tsx` -- add keys in both `en` and `es`: `forgotPasswordLink`, `forgotPasswordTitle`, `forgotPasswordSubtitle`, `forgotPasswordSubmit`, `forgotPasswordSent`, `resetPasswordTitle`, `resetPasswordSubtitle`, `resetPasswordSubmit`, `resetPasswordSuccess`, `resetPasswordInvalidToken`, `resetPasswordExpiredToken` -- i18n coverage
- [x] `frontend/app/login/LoginContent.tsx` -- add `T.auth.forgotPasswordLink` link pointing to `/forgot-password` between the password field and the submit button -- entry point
- [x] `frontend/app/forgot-password/page.tsx` -- new client page: email field, submit calls `POST /api/v1/auth/forgot-password`, shows success message after submit -- forgot password flow
- [x] `frontend/app/reset-password/page.tsx` -- new client page: reads `?token=` from URL, new-password + confirm fields, calls `POST /api/v1/auth/reset-password`, redirects to `/login` on success -- reset flow

**Acceptance Criteria:**
- Given a user on `/login`, when they look at the page, then a "Forgot password?" link is visible below the password field.
- Given a valid registered email, when the user submits the forgot-password form, then they see a success message and receive a reset email within 30 seconds.
- Given a valid unexpired reset token, when the user submits a new password, then they are redirected to `/login` and can log in with the new password.
- Given an expired or invalid token, when the user submits the reset form, then an error message is shown on the page.
- Given an email that does not exist in the system, when the forgot-password form is submitted, then the success message is shown (no leak of whether email exists).

## Design Notes

**Reset email link format:** `{NEXT_PUBLIC_APP_URL}/reset-password?token={token}`

**Resend send call (Python):**
```python
import resend
resend.api_key = settings.RESEND_API_KEY
resend.Emails.send({
    "from": "noreply@roxanalafuente.com",
    "to": user.email,
    "subject": "Reset your Lingua-e password",
    "html": f'<p>Click <a href="{reset_url}">here</a> to reset your password. Link expires in 1 hour.</p>',
})
```

**Token generation and expiry:**
```python
import secrets
from datetime import datetime, timedelta, timezone
token = secrets.token_urlsafe(32)
expires = datetime.now(timezone.utc) + timedelta(hours=1)
```

## Verification

**Commands:**
- `cd backend && .venv/bin/python -m pytest tests/test_auth.py -v` -- expected: all auth tests pass including new forgot/reset tests
- `cd backend && .venv/bin/ruff check app/` -- expected: no lint errors
- `cd frontend && npm run type-check` -- expected: no TypeScript errors

**Manual checks (if no CLI):**
- After submitting the forgot-password form with a real email, confirm the reset email arrives and the link navigates to `/reset-password?token=...`
- Confirm the `RESEND_API_KEY` env var is set in Railway before deploying

## Spec Change Log
