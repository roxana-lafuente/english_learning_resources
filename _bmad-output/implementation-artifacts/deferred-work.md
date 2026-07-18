# Deferred Work

Items surfaced during reviews but intentionally left out of scope.

---

## From: ab-testing-user-context (2026-06-03)

### [REFACTOR] Context gate ordering in assign_variant
The `user_context` gate fires before the STOPPED/WINNER_PICKED status checks in `backend/app/api/v1/experiments.py`. No behavioral difference today (all paths return control without writing an assignment), but semantically STOPPED should take precedence. Move the context gate to after the status checks to make the intent clearer.

### [REFACTOR] ExperimentOut.user_context typed as str
`ExperimentOut.user_context` is `str` instead of `ExperimentUserContext`. Low risk on an output-only model, but a future reuse in a validation context would silently accept invalid strings. Change to `ExperimentUserContext` for type safety.

---

## From: errores-section (2026-07-18)

### [UX] Empty examples array edge case in ErrorContent
If a `CodingError` entry ever has an empty `examples` array, the Examples section renders with an empty `<div>` container. No current error has this state, but worth handling gracefully if errors are added later without examples. Add a guard: `{error.examples.length > 0 && (...)}`

### [SCHEMA] Hardcoded publication dates in JSON-LD schemas
`/errores/[slug]/page.tsx` and `/errors/[slug]/page.tsx` hardcode `datePublished: "2026-07-18"`. This matches the pre-existing glosario pattern (also hardcoded). Consider moving dates into the `CodingError` data structure if freshness matters for SEO later.

### [TEST] Context gate + STOPPED/WINNER_PICKED interaction
No test validates that a stopped or winner_picked experiment with `user_context != ALL` returns control for mismatched users via the status path (not the gate). Add a test for STOPPED + LOGGED_OUT + auth user to confirm the gate ordering doesn't mask the stopped check.

### [TEST] Auth user supplying anon_id to a logged_out experiment
The assign tests don't cover an authenticated user who also provides `anon_id` in the body for a `logged_out` experiment. The gate correctly rejects before identity resolution, but the edge case is untested.

### [FEATURE] Global event tracking without experiment slug
Currently `track()` requires knowing the experiment slug at call site, so each new experiment that measures an event (lesson_complete, sign_up, etc.) requires a code change and deploy. Fix: change `POST /experiments/event` to accept `event_type + identity` only (slug optional). Backend finds all active experiments where the user is assigned AND `primary_metric` matches the event type, records events for all of them. Add a `useTrack(eventType)` hook. Wire it into LessonClient (lesson_complete), LevelTestContent (level_test_complete), signup flow (sign_up), and app load for authenticated returning users (returning_user).

---

## From: ab-testing-create-form — review findings (2026-06-03)

### [FEATURE] Edit `primary_metric` after experiment creation
`ExperimentPatchIn` has no `primary_metric` field; a typo in the metric name requires deleting and recreating the experiment (losing all assignment + event history). Fix: add `primary_metric: Optional[str] = None` to `ExperimentPatchIn` and update the PATCH endpoint to apply it when provided.

### [REFACTOR] Duplicate `primary_count` conversion_rate logic in admin.py
The `event_counts.get(primary_metric, 0) if primary_metric else total_events` calculation is copy-pasted in both `list_experiments` and `update_experiment`. Extract to a `_compute_conversion_rate(event_counts, assignment_count, primary_metric)` helper.

### [UX] No inline feedback when unchecking the only control variant
The "Exactly one variant must be marked as control" validation error only appears on form submit. Add a live warning when the control count drops to 0 so users don't fill in the rest of the form before discovering the error.

## From: ab-testing-nomad-tab — review findings (2026-06-03)

### [UX] Nomad experiments tab data never refreshes after initial load
Once `experiments` is fetched, the guard `experiments !== null` prevents any re-fetch for the page session lifetime. PATCH actions update local state in-place, but concurrent changes by other admins are never reflected. Pre-existing pattern across all Nomad tabs. Fix: add a manual "Refresh" button or clear `experiments` state on tab re-focus.

### [RELIABILITY] Empty string Bearer token sent when `accessToken` is undefined
`(session as { accessToken?: string })?.accessToken ?? ""` sends `Authorization: Bearer ` (empty) on unauthenticated renders. Pre-existing pattern across the entire Nomad page. Fix: guard all admin fetches with `if (!accessToken) return;` before firing.

## From: ab-testing-frontend-hook — review findings (2026-06-03)

### [VALIDATION] Empty `experimentSlug` not guarded in `useExperiment`
Passing `""` as `experimentSlug` creates a cache key `"experiment:"` and fires a POST with `experiment_slug: ""` to the backend (which gracefully returns `"control"`). Low risk — callers are responsible for valid slugs — but a guard (`if (!experimentSlug) return;`) at the top of the effect would prevent unnecessary network traffic.

## From: level-test-award-points (2026-05-25)

### [SECURITY] Upper-bound cap on `correct_per_level` counts
An authenticated user can POST arbitrarily large counts and gain unlimited FL score points. A proper fix requires server-side session tracking (recording which questions were served) or querying the DB for the exact question count per level and using that as a ceiling. The existing regular-exercise scoring has the same trust model (client reports correctness). Deferred until session tracking is added or a separate security hardening story is scoped.

### [RELIABILITY] `POST /level-test/result` is not idempotent
If the request is retried (network error, React double-invoke), `fl_score` is incremented again and the level assignment is re-written. Pre-existing issue — the endpoint was already non-idempotent for the level assignment before this change. Fix: add `level_test_completed_at` timestamp to `User` and skip scoring if already set.

### [RELIABILITY] Double-finalize guard in `LevelTestContent.tsx`
`finalize()` has no guard against being called twice (e.g. two concurrent terminate paths, or a double-click during the pending state). Very low probability but could trigger a second `saveResult` call. Fix: check `phase === "result"` at the top of `finalize` and return early.

### [TEST] Frontend unit test for `correctPerLevel` tracking
The AC "exercise's level from API is used to bucket the point credit" is only covered by backend tests. A unit test in `LevelTestContent.test.tsx` should mock the API, simulate correct answers at different levels, and assert that the `POST /result` body includes the right `correct_per_level` map.

## From: audio-url-field-exercises (2026-05-28)

### [RELIABILITY] SSR guard missing in `speak()` helper in `frontend/lib/audio.ts`
The `speak()` function accesses `speechSynthesis` and `SpeechSynthesisUtterance` globals without checking if they exist. All current callers are in `"use client"` components so this is safe today, but if `audio.ts` is ever imported server-side it will throw `ReferenceError`. Fix: add `if (typeof speechSynthesis === "undefined") return;` guard at the top of `speak()`.

## From: ab-testing-backend (2026-06-03)

### [PERFORMANCE] N+1 queries in `GET /admin/experiments`
`list_experiments` in `backend/app/api/v1/admin.py` issues 2×(M×N) queries per page load. Fix: use `func.count` + `GROUP BY` with a JOIN to compute all stats in one or two queries.

### [SECURITY] MD5 used for A/B assignment hash bucketing
`_pick_variant` in `backend/app/api/v1/experiments.py` uses `hashlib.md5`. Not a real risk here, but may trigger security scanners. Swap to `hashlib.sha256` for the same deterministic property.

### [FEATURE] Frontend `useExperiment` hook
Client-side hook that calls `POST /api/v1/experiments/assign`, persists the variant in sessionStorage, and fires tracking events via `POST /api/v1/experiments/event`. Should wire up the `lingua-e-anon-id` localStorage anonymous ID. Deferred until backend infrastructure is deployed.

### [FEATURE] Admin dashboard A/B experiments tab (Nomad)
New tab in `frontend/app/nomad/page.tsx` showing experiment list, per-variant assignment counts and conversion rates by event type, winner selection button (calls `PATCH /admin/experiments/{slug}` with `status: winner_picked, winner_variant_id`), and stop-experiment button (sets `status: stopped`). Deferred until backend infrastructure is deployed.

---

## From: forgot-password — review findings (2026-06-09)

### [SECURITY] No rate limiting on `POST /forgot-password`
Any caller can POST a valid email in a tight loop, flooding the target inbox with reset emails and running up Resend API costs. Fix: add a per-email cooldown (e.g. skip issuing a new token if one was issued in the last 60 seconds, or add IP-based rate limiting via a middleware).

### [SECURITY] Token overwrite / no cooldown guard
Each `/forgot-password` request unconditionally overwrites any existing in-flight token. An attacker who knows the target email can keep requesting resets, making every link the victim receives dead on arrival. Fix: if an unexpired token already exists, skip issuing a new one.

### [SECURITY] Timing side-channel on `/forgot-password`
The early-return path (unknown email / OAuth-only user) skips the DB write and Resend call, making it measurably faster than the password-user path. A timing-aware attacker can use this to enumerate registered emails despite the 200 response. Fix: perform a constant-time dummy operation (e.g. a discarded `secrets.token_urlsafe(32)` call) before returning on the fast path.

---

---

## From: a1-free-for-logged-in-users (2026-06-11)

### [SECURITY] `list_lesson_exercises` has no premium gate
`GET /api/v1/topics/{slug}/lessons/{lesson}/exercises` returns exercise payloads with no `is_premium` check. A free user who knows a premium lesson slug (cached URL, shared link) gets real content back with 200, bypassing the 403 on `list_lessons`. Pre-existing; not caused by this change. Fix: add the same `is_premium` guard from `list_lessons` to `list_lesson_exercises`.

### [SECURITY] `complete_lesson` has no premium gate
`POST /api/v1/topics/{slug}/lessons/{lesson}/complete` has no `is_premium` check. A free user who reaches a premium lesson can earn XP and trigger level-ups. Pre-existing. Fix: add a premium gate mirroring `list_lessons`.

### [PRODUCT] `_is_level_complete` counts premium topics — free users at A2+ can never level up
`_is_level_complete` counts all topics at the user's current level, including premium ones. A free user at A2 (or any level above A1) cannot complete the premium topics they cannot access, so they will never satisfy the 60% threshold and never level up. Pre-existing hole — the "all A1 is free" design sidesteps this for A1 users specifically, but it applies to every other level. Fix: exclude premium topics from `_is_level_complete` when the user is on a free plan, or count only non-premium topics toward the level-up threshold.

### [INFRA] `fl_score >= 0` database constraint missing
`User.fl_score` has no `CheckConstraint` preventing negative values. Pre-existing. Fix: add `CheckConstraint("fl_score >= 0", name="ck_users_fl_score_non_negative")` to the `User` model and migrate.

---

## From: seo-keyword-analysis (2026-06-11)

### [SEO] New blog content targeting core keywords
Write 2–3 new blog article pages: one targeting "english for developers" / "learn english for developers" (pillar page explaining the product and linking to all topics), one targeting "codigos en ingles" / "códigos en inglés" (bilingual Spanish-language article for the target audience), and optionally one on "CEFR for developers". Each needs a new Next.js route, sitemap entry, and internal links from relevant existing pages.

---

## From: listening-challenge-landing (2026-06-16)

### [FEATURE] Build `/listening-challenge-thank-you` page
The challenge form redirects to this route on success. It doesn't exist yet — currently a 404. Build a simple confirmation page: "You're in! Check your inbox on Monday." Add to `PUBLIC_FOOTER_PATHS` and sitemap.

### [SECURITY] No rate limiting on `POST /api/v1/challenge/subscribe`
Public, unauthenticated endpoint with no IP throttling or CAPTCHA. A bot can flood Systeme.io contacts and exhaust API quota. No rate-limiting infrastructure exists in the project yet. Fix when adding shared rate-limit middleware.

### [RELIABILITY] `_tag_ids` module cache has no concurrency lock
Module-level dict shared across background tasks. Concurrent submissions can trigger simultaneous tag-creation attempts (handled by the 422 retry path), adding extra Systeme.io round-trips under burst load. Pre-existing pattern from `add_contact`. Fix with a threading lock if this becomes a measurable issue.

### [PRIVACY] Email address logged at INFO level in challenge endpoint
`backend/app/api/v1/challenge.py:33` logs the submitter's email in plain text. Email is PII. Downgrade to DEBUG or hash before logging.

---

### [SEO] More free A1 exercises to deepen topical authority
Expand seed data in `backend/scripts/exercises/` for A1 lessons with thin content (zero or near-zero exercises), particularly the sprint-review topic. More exercises per lesson improves content depth signals and eliminates remaining soft 404 candidates. Target: every A1 lesson has at least 5 exercises.

---

## From: drop-last-login-date — review findings (2026-07-16)

### [FEATURE] Registration endpoint does not create a LoginEvent
`register()` in `backend/app/api/v1/auth.py` never writes a `LoginEvent` row, while both `login()` and `oauth_signin()` do. A user who signs up and then immediately hits an authenticated endpoint has no login event on record. Pre-existing asymmetry, not caused by the `last_login_date` removal. Fix: add `db.add(LoginEvent(user_id=user.id, logged_in_at=now))` to the registration path before commit.

---

## From: centralize-subscription-status-writes — review findings (2026-07-16)

### [PERFORMANCE] FREE users now get 2 extra DB queries per request
Previously the lazy-sync guard in `get_current_user` was gated on `if user.subscription_status in (PAID, TRIAL)`, so FREE users bypassed all subscription queries. After the refactor, `sync_access_level` runs unconditionally for all users. A FREE user with no subscriptions now executes 2 extra queries per authenticated request. Fix: add `if user.subscription_status == SubscriptionStatus.FREE: return` early-exit to `sync_access_level`, or re-add the status guard in `auth.py:get_current_user` before calling `sync_access_level`.

### [EDGE CASE] PAST_DUE + valid TRIAL → user gets TRIAL instead of FREE
If a user somehow has both a PAST_DUE subscription and a still-valid TRIAL subscription, `sync_access_level` will grant TRIAL access (because PAST_DUE is not in the PAID query filter, and the TRIAL query succeeds). This combination cannot occur in the normal payment flow — a user who subscribed would not have an active TRIAL row — but a manual data fix or future feature could create it. Fix: add PAST_DUE to a short-circuit that forces FREE, or document the invariant that TRIAL rows must be cleaned up on first payment.

## From: ingles-tecnico-para-programadores — review findings (2026-07-16)

### [SEO] No twitter card metadata in article page.tsx files
No `twitter` key in `generateMetadata()` in any blog article `page.tsx`. Pre-existing pattern across the codebase — not introduced by this change. If Twitter/X link previews are important, add `twitter: { card: "summary_large_image", ... }` to all article pages in a single pass.

### [SEO] Missing `faqSchema` and `speakable` structured data on new article
`ingles-tecnico-para-programadores/page.tsx` lacks the `faqSchema` JSON-LD block and `speakable` property in `articleSchema` that some other articles include. Pre-existing inconsistency across articles — worth standardizing in a dedicated SEO schema audit pass.

### [SEO] Inconsistent URL domain in JSON-LD structured data (lingua-e.com vs www.lingua-e.com)
`generateMetadata()` uses `https://www.lingua-e.com/...` for canonical/alternates but JSON-LD schemas use `https://lingua-e.com/...` (no www). Pre-existing across all articles. Fix: standardize all structured data URLs to `https://www.lingua-e.com/` in a single audit pass.

---

## From: a2-public-pages split (2026-07-17)

### [FEATURE] FREE user 20-exercise paywall on /learn/ A2 lessons
Modify `GET /api/v1/topics/{slug}/lessons/{slug}/exercises` to return only the first 20 exercises for users with `subscription_status = FREE`. When the frontend detects the user has exhausted all returned exercises (lesson complete for FREE user), show a paywall/upgrade screen prompting them to start a trial or upgrade instead of the normal completion screen. TRIAL and PAID users retain current behavior (full lesson, batch-of-10-unattempted).
