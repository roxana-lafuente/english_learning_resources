---
title: 'A/B Testing: useExperiment Frontend Hook'
type: 'feature'
created: '2026-06-03'
status: 'done'
baseline_commit: 'ef91ed7cb568330bb340d288e0252c33c8d3c65a'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The A/B testing backend is live, but there is no frontend way to assign users to experiments or track conversion events. Every feature flag and experiment must be wired up manually with raw fetch calls each time.

**Approach:** Create a `useExperiment(slug)` hook in `frontend/lib/useExperiment.ts` that returns `{ variant, track }`. It reads a cached variant from sessionStorage (avoiding repeat API calls), calls `/api/v1/experiments/assign` on first use, and provides a fire-and-forget `track(eventType)` function. Anonymous ID is sourced from the existing `lingua-e-anon-id` localStorage key.

## Boundaries & Constraints

**Always:**
- Default return value is `"control"` until the assignment resolves — safe for SSR and initial render.
- Variant is cached in `sessionStorage` under key `experiment:{slug}` — one assign call per session per experiment, regardless of re-renders or component remounts.
- `track()` is fire-and-forget: no awaiting, no error surfacing to the caller.
- `anon_id` is sent only when present (non-empty); never send an empty string to the backend.
- Both public endpoints are graceful (never 4xx/5xx for business reasons), so no error handling is required beyond a `.catch(() => {})`.

**Ask First:**
- If the hook should generate the `lingua-e-anon-id` when absent (currently only `LessonClient.tsx` creates it via `getOrCreateSessionId()`). For now, assume the ID already exists or the user is logged in.

**Never:**
- Do not SSR the assign call (it uses `sessionStorage` and user identity — client only).
- Do not use `apiFetch` (that triggers `signOut` on 401; these endpoints never return 401).
- Do not call `/assign` again if a cached variant is already in sessionStorage.
- Do not add any UI components in this spec.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Behavior |
|---|---|---|
| First render, user logged in | `session.accessToken` present, no sessionStorage cache | Calls `/assign` with Bearer token, stores result, updates `variant` |
| First render, anon user | `anonId` non-empty, no session | Calls `/assign` with `anon_id`, stores result, updates `variant` |
| Cached variant | sessionStorage has `experiment:{slug}` | Returns cached value immediately, no API call |
| No identity (no session, no anonId) | Both empty | Returns `"control"`, no API call |
| API call fails | Network error | Stays at `"control"`, swallows error |
| `track(eventType)` called | Any state | Fires POST to `/event` with slug + eventType + identity; caller gets nothing back |

</frozen-after-approval>

## Code Map

- `frontend/lib/useExperiment.ts` -- new: the hook
- `frontend/lib/anon-session.ts` -- read-only: provides `useAnonSessionId()`
- `frontend/lib/__tests__/useExperiment.test.ts` -- new: Vitest unit tests

## Tasks & Acceptance

**Execution:**
- [x] `frontend/lib/useExperiment.ts` -- Create `"use client"` hook. Signature: `useExperiment(experimentSlug: string): { variant: string; track: (eventType: string) => void }`. State: `variant` starts at `"control"`. Effect deps: `[experimentSlug, session?.accessToken, anonId]`. On effect: check `sessionStorage.getItem("experiment:{slug}")` first — if found, set variant and return. Build headers with optional Bearer. POST to `${NEXT_PUBLIC_API_URL}/api/v1/experiments/assign` with `{ experiment_slug, anon_id: anonId || undefined }`. On success: store in sessionStorage and call `setVariant`. `track`: fire-and-forget POST to `/api/v1/experiments/event` with `{ experiment_slug, event_type, anon_id: anonId || undefined }`, same headers.
- [x] `frontend/lib/__tests__/useExperiment.test.ts` -- Write Vitest tests using `@testing-library/react`'s `renderHook`. Mock `next-auth/react` (`useSession`) and `./anon-session` (`useAnonSessionId`). Mock `global.fetch`. Test cases: (1) returns "control" before fetch resolves; (2) returns assigned variant after fetch resolves with `{ variant_name: "variant_a" }`; (3) uses cached sessionStorage value without fetching; (4) does not call fetch when both identity sources are empty; (5) `track()` fires POST to `/event` endpoint.

**Acceptance Criteria:**
- Given a logged-in user and no cached variant, when `useExperiment("test-exp")` mounts, then `variant` transitions from `"control"` to the backend-assigned value.
- Given a cached variant in sessionStorage, when the hook mounts, then `variant` equals the cached value and fetch is not called.
- Given no session and empty `anonId`, when the hook mounts, then `variant` stays `"control"` and fetch is not called.
- Given any state, when `track("signup")` is called, then a POST to `/api/v1/experiments/event` fires with `{ experiment_slug, event_type: "signup" }` and the caller receives nothing.
- Given a fetch failure, when the hook mounts, then `variant` stays `"control"` and no error is thrown.

## Design Notes

**Why sessionStorage (not useState alone):** Prevents re-assignment on component remount within the same browser tab. Experiments must be stable within a session — if the user navigates away and back, they must see the same variant.

**Why not `apiFetch`:** The experiment endpoints are intentionally graceful and never return 401. Using `apiFetch` would incorrectly trigger sign-out on network errors or unexpected responses.

**Identity priority:** If both `session.accessToken` and `anonId` are present, send the Bearer token (backend uses `user_id` for the assignment) AND include `anon_id` in the body so the backend can link the anon history when needed.

## Suggested Review Order

**Hook implementation (entry point)**

- Full hook: identity resolution, cache check, AbortController, assign fetch
  [`useExperiment.ts:14`](../../frontend/lib/useExperiment.ts#L14)

- `resolveVariant`: SSR guard, sessionStorage cache, `res.ok` check, cache write
  [`useExperiment.ts:44`](../../frontend/lib/useExperiment.ts#L44)

- `track`: `useCallback`, identity guard, fire-and-forget event POST
  [`useExperiment.ts:81`](../../frontend/lib/useExperiment.ts#L81)

**Tests**

- 8 tests: assign, cache hit, no identity, anon-only, fetch failure, non-2xx, track
  [`useExperiment.test.ts:1`](../../frontend/lib/__tests__/useExperiment.test.ts#L1)

## Verification

**Commands:**
- `cd frontend && npm test -- lib/__tests__/useExperiment.test.ts` -- expected: all tests pass
- `cd frontend && npm run type-check` -- expected: no new errors
- `cd frontend && npm run lint` -- expected: no new errors

