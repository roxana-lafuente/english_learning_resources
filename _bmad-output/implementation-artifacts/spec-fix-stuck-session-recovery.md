---
title: 'Graceful 401 recovery for expired backend tokens'
type: 'bugfix'
created: '2026-06-02'
status: 'ready-for-dev'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** When a user's backend JWT expires (previously 7 days, now 30 days), their NextAuth session cookie remains valid. Every backend call returns 401 and the app is silently broken — there is no recovery path except manually clearing cookies, which is unacceptable for real users. The onboarding screen has no logout option, making it the worst dead-end.

**Approach:** Create a shared `apiFetch` utility that detects 401 and immediately calls `signOut({ callbackUrl: '/login' })`. Replace raw `fetch` calls in all authenticated client components with it. Add a "Sign out" escape hatch to the onboarding screen.

## Boundaries & Constraints

**Always:**
- `signOut` must use `callbackUrl: '/login'` so users land on login, not home.
- `apiFetch` must return the original `Response` on non-401 so callers can check `.ok`, `.json()`, etc. as before.
- The onboarding logout link must be subtle (small, secondary text) — not a primary CTA.
- All existing non-401 error handling in components stays unchanged.

**Ask First:**
- If a component's 401 path needs a different redirect target than `/login`, ask before deviating.

**Never:**
- Do not monkey-patch `window.fetch` globally.
- Do not change the backend token lifetime again (already fixed to 30 days).
- Do not add a token refresh flow (out of scope).
- Do not touch server components or route handlers — only `"use client"` components.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Expired backend token | Valid NextAuth session, backend returns 401 | `signOut` called, user redirected to `/login` | — |
| Valid token | Backend returns 200 | Response returned normally, component proceeds as before | — |
| Non-401 error | Backend returns 500 | Response returned; component's existing error handling fires | — |
| User on onboarding with broken session | No logout button | New "Sign out" link visible; click triggers signOut to `/login` | — |
| `signOut` called while already signing out | Race condition | NextAuth handles idempotently; no double-redirect | — |

</frozen-after-approval>

## Code Map

- `frontend/lib/apiFetch.ts` -- new shared fetch wrapper; detects 401 and calls signOut
- `frontend/app/onboarding/OnboardingContent.tsx` -- root cause of "shown choose screen despite having a level": `r.json()` called without checking `r.ok` first, so a 401 body (no `level` field) silently falls into the `else` branch and shows the choose screen instead of forwarding to `/learn`. Fix: check `r.ok` before `.json()`, then add logout escape hatch.
- `frontend/app/account/AccountContent.tsx` -- simplify: remove manual 401 throw/catch, use apiFetch
- `frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx` -- replace fetch with apiFetch for authenticated calls
- `frontend/app/learn/LearnContent.tsx` -- replace fetch with apiFetch
- `frontend/app/progress/ProgressContent.tsx` -- replace fetch with apiFetch
- `frontend/app/leaderboard/LeaderboardContent.tsx` -- replace fetch with apiFetch
- `frontend/components/layout/Header.tsx` -- replace fetch with apiFetch for streaks call
- `frontend/app/checkout/CheckoutContent.tsx` -- replace fetch with apiFetch
- `frontend/components/FeedbackModal.tsx` -- replace fetch with apiFetch
- `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- replace fetch with apiFetch

## Tasks & Acceptance

**Execution:**
- [ ] `frontend/lib/apiFetch.ts` -- create; export `apiFetch(url, options?)` that awaits `fetch`, calls `signOut({ callbackUrl: '/login' })` if status is 401, then returns the response -- centralises all 401 handling
- [ ] `frontend/app/onboarding/OnboardingContent.tsx` -- fix the missing `r.ok` check before `.json()` in the `/auth/me` fetch (line 42) so a 401 throws instead of silently parsing the error body; use apiFetch so the 401 triggers signOut; add a small "Sign out" escape hatch link below the choice buttons
- [ ] `frontend/app/account/AccountContent.tsx` -- replace the manual 401 throw/catch pattern with apiFetch; remove the `Object.assign(new Error(...), { status: 401 })` pattern -- simplifies and unifies
- [ ] `frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx` -- replace all `fetch(...)` calls that include `Authorization: Bearer` with `apiFetch(...)`
- [ ] `frontend/app/learn/LearnContent.tsx` -- replace authenticated fetch with apiFetch
- [ ] `frontend/app/progress/ProgressContent.tsx` -- replace authenticated fetch with apiFetch
- [ ] `frontend/app/leaderboard/LeaderboardContent.tsx` -- replace authenticated fetch with apiFetch
- [ ] `frontend/components/layout/Header.tsx` -- replace streaks fetch with apiFetch
- [ ] `frontend/app/checkout/CheckoutContent.tsx` -- replace authenticated fetches with apiFetch
- [ ] `frontend/components/FeedbackModal.tsx` -- replace authenticated fetch with apiFetch
- [ ] `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- replace authenticated fetch with apiFetch

**Acceptance Criteria:**
- Given a user has an expired backend token (valid NextAuth session), when they navigate to any authenticated page, then they are automatically signed out and redirected to `/login` within one request cycle — no manual cookie clearing needed.
- Given a user is on the onboarding screen with a broken session, when they click "Sign out", then they are redirected to `/login`.
- Given a user has a valid token, when they use any authenticated feature, then behavior is identical to before this change.
- Given any authenticated component hits a non-401 error, then existing error handling fires unchanged.

## Design Notes

`apiFetch` shape — keep it minimal so callers need zero changes beyond the import:

```ts
import { signOut } from "next-auth/react";

export async function apiFetch(url: string, options?: RequestInit): Promise<Response> {
  const res = await fetch(url, options);
  if (res.status === 401) {
    await signOut({ callbackUrl: "/login" });
  }
  return res;
}
```

Callers replace `fetch(url, opts)` → `apiFetch(url, opts)` and keep the rest of their logic unchanged.

Onboarding logout — place it as a single line of small secondary text below the two main choice buttons, e.g. "Wrong account? Sign out". Style with `text-sm text-muted-foreground`.

## Verification

**Commands:**
- `cd frontend && npm run type-check` -- expected: no errors
- `cd frontend && npm run lint` -- expected: no errors
- `cd frontend && npm test` -- expected: all existing tests pass

**Manual checks (if no CLI):**
- Open onboarding screen: "Sign out" link visible at the bottom of the choice view.
- With an intentionally expired token (modify expiry in config temporarily to 0 minutes, log in, restore config), navigate to /learn — confirm redirect to /login instead of broken state.
