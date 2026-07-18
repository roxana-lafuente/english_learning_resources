---
title: 'A2 public pages with anonymous exercise cap'
type: 'feature'
created: '2026-07-17'
status: 'in-progress'
baseline_commit: '408e44c07e9beb50a4ba08fcafe035b066db4362'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** All A2 topics are premium-gated, making them invisible to search engines and inaccessible to anonymous users, limiting SEO surface area and top-of-funnel acquisition.

**Approach:** Set all A2 topics to `is_premium = false` via a DB migration, add a new `/api/v1/a2/` public backend router (mirroring `/api/v1/a1/`) that caps anonymous users at 10 exercises per lesson, and build `/a2/[topicSlug]/[lessonSlug]` frontend public pages that mirror the A1 public page experience.

## Boundaries & Constraints

**Always:**
- All A2 topics accessible to any logged-in user (FREE, TRIAL, PAID) via existing `/learn/` routes — those routes are untouched.
- Anonymous users on `/a2/` see first 10 exercises per lesson (by `order_index`); logged-in users on `/a2/` see all exercises.
- A2 public pages use Spanish translations (`TranslationLanguage.ES`), same as A1.
- Anonymous exercise submissions stored as `AnonymousAttempt` with client-generated session ID, same as A1.
- Non-A2 levels and the `/learn/` routes are not modified.

**Ask First:**
- If A2 page visual design should differ significantly from A1 pages.

**Never:**
- Do not refactor A1's `LessonClient.tsx` into a shared component — copy and adapt for A2.
- Do not touch B1/B2 or any other level.
- Do not modify `/learn/` access logic.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output | Error Handling |
|----------|--------------|-----------------|----------------|
| Anonymous visits `/a2/{topic}/{lesson}` | No auth token | First 10 exercises rendered, signup banner shown | 404 if topic or lesson not found |
| Anonymous completes 10 exercises | All returned exercises answered | Lesson completion screen with signup CTA | — |
| Logged-in user visits `/a2/{topic}/{lesson}` | Valid JWT | All exercises returned, "Go to lessons" banner | — |
| Seed re-run after migration | A2 topics exist in DB | `is_premium` stays `false` for all A2 topics | — |
| Non-A2 topic slug used on `/a2/` route | e.g. an A1 slug | 404 (A2 router only serves level=A2 topics) | — |

</frozen-after-approval>

## Code Map

- `backend/alembic/versions/<new>.py` — migration: `UPDATE topics SET is_premium = false WHERE level = 'A2'`
- `backend/scripts/seed_exercises.py:136` — is_premium assignment for A2 band
- `backend/app/api/v1/a2.py` — new public router: topics, lessons, lesson exercises (anon cap), submit
- `backend/app/main.py:81` — register A2 router (after A1 router line)
- `backend/tests/test_a2.py` — new test file mirroring test_a1.py for A2 endpoints
- `frontend/lib/i18n.tsx` — add `a2:` i18n block (en + es) mirroring `a1:` block
- `frontend/app/a2/page.tsx` — server component: fetches `/api/v1/a2/topics`, renders A2IndexContent
- `frontend/app/a2/A2IndexContent.tsx` — client component: topic grid with signup CTA
- `frontend/app/a2/[topicSlug]/page.tsx` — server component: fetches lessons, renders A2TopicContent
- `frontend/app/a2/[topicSlug]/A2TopicContent.tsx` — client component: lesson list
- `frontend/app/a2/[topicSlug]/[lessonSlug]/page.tsx` — server component: exercise shell with SEO metadata
- `frontend/app/a2/[topicSlug]/[lessonSlug]/LessonClient.tsx` — exercise player: A1 LessonClient copied with `/api/v1/a1/` → `/api/v1/a2/` and `useExerciseT("A2")`
- `frontend/app/sitemap.ts` — add A2 topic and lesson URLs (same pattern as A1)

## Tasks & Acceptance

**Execution:**
- [x] `backend/alembic/versions/<new>.py` — Add migration: upgrade sets `is_premium = false` for all `level = 'A2'` topics; downgrade reverses using slugs. Follow pattern from `c2d3e4f5a6b8_set_a1_topics_not_premium.py`.
- [x] `backend/scripts/seed_exercises.py:136` — Change `band == "a1"` to `band in ("a1", "a2")` so re-seeding never re-marks A2 topics as premium.
- [x] `backend/app/api/v1/a2.py` — New router `prefix="/api/v1/a2"`. Implement 4 endpoints mirroring `a1.py` exactly but filtering `topic.level == CEFRLevel.A2`. On `list_a2_lesson_exercises`: use `get_optional_user`; slice to `ANON_EXERCISE_LIMIT = 10` when `current_user is None`. Submit endpoint validates exercise belongs to an A2 lesson (403 otherwise).
- [x] `backend/app/main.py` — Import and register the A2 router after the A1 router.
- [x] `backend/tests/test_a2.py` — Mirror `test_a1.py` structure. Must cover: anonymous capped at 10 on lesson exercises, logged-in sees all, non-A2 topic slug returns 404, submit stores `AnonymousAttempt`, submit on non-A2 exercise returns 403.
- [x] `frontend/lib/i18n.tsx` — Add `a2: { ... }` block in both `en` and `es` translations. Copy keys from `a1:` block and update text to reference A2 (e.g. `signupBannerTitle: "Sign up free to track your progress and unlock more levels"`, `indexBadge: "Free A2 exercises"`, `indexHeadline`, `indexBody`, `indexCta`).
- [x] `frontend/app/a2/page.tsx` + `A2IndexContent.tsx` — Mirror `a1/page.tsx` + `A1IndexContent.tsx`. Fetch from `/api/v1/a2/topics`. Use `T.a2.*` keys. Include SEO `generateMetadata` and Course JSON-LD.
- [x] `frontend/app/a2/[topicSlug]/page.tsx` + `A2TopicContent.tsx` — Mirror A1 topic page. Fetch from `/api/v1/a2/topics/{slug}/lessons`. `generateStaticParams` from A2 topics.
- [x] `frontend/app/a2/[topicSlug]/[lessonSlug]/page.tsx` — Mirror A1 lesson shell. Renders `LessonClient` + `LessonAbout`. SEO metadata and BreadcrumbList JSON-LD. `generateStaticParams` iterates A2 topics and their lessons.
- [x] `frontend/app/a2/[topicSlug]/[lessonSlug]/LessonClient.tsx` — Copy A1 `LessonClient.tsx` verbatim; replace `/api/v1/a1/` with `/api/v1/a2/` in all fetch calls; change `useExerciseT("A1")` to `useExerciseT("A2")`; update `T.a1` references to `T.a2`.
- [x] `frontend/app/sitemap.ts` — Add A2 index URL `["/a2", "monthly", 0.8]` and dynamic A2 topic/lesson URLs (priority 0.7 / 0.6), fetched from `/api/v1/a2/topics` and lessons. Mirror the A1 pattern exactly.

**Acceptance Criteria:**
- Given an anonymous user, when they call `GET /api/v1/a2/topics/{any-a2-slug}/lessons/{lesson}/exercises`, then the response contains at most 10 exercises.
- Given a logged-in user, when they call the same endpoint, then the response contains all exercises.
- Given any logged-in user (FREE, TRIAL, PAID), when they call `GET /api/v1/topics/{any-a2-slug}/lessons`, then the response is 200 (not 403).
- Given the seed re-runs after migration, when A2 topics are seeded, then all A2 topics have `is_premium = false`.
- Given an anonymous user on `/a2/{topic}/{lesson}`, when they complete the 10 exercises, then they see the lesson completion screen with a signup CTA.
- Given a Google crawler, when it requests `/a2/{topic}/{lesson}`, then it receives a 200 with full HTML content (no login redirect).

## Verification

**Commands:**
- `cd backend && .venv/bin/alembic upgrade head` — expected: migration applies cleanly
- `cd backend && .venv/bin/python -m pytest tests/test_a2.py -v` — expected: all tests pass
- `cd backend && .venv/bin/ruff check app/api/v1/a2.py && ruff format --check app/api/v1/a2.py` — expected: no errors
- `cd frontend && npm run build` — expected: no type errors, A2 static pages generated
