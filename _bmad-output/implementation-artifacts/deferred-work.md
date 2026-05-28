# Deferred Work

Items surfaced during reviews but intentionally left out of scope.

---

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

---

### [INFRA] `fl_score >= 0` database constraint missing
`User.fl_score` has no `CheckConstraint` preventing negative values. Pre-existing. Fix: add `CheckConstraint("fl_score >= 0", name="ck_users_fl_score_non_negative")` to the `User` model and migrate.
