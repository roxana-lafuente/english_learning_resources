# Lingua-e Backlog

Shared workspace for the agent team. Add, prioritize, and pick up items from this file.

## Item format

```
### [TYPE-###] Title
- Priority: P0 | P1 | P2 | P3
- Status: todo | in-progress | review | done
- Owner: <agent-name | unassigned>
- Created: YYYY-MM-DD by <agent-name>
- Type: story | bug | content | insight | chore

**Context / why this matters**
<one short paragraph>

**Acceptance criteria**
- [ ] ...
- [ ] ...

**Notes**
<links, data, screenshots, repro steps>
```

ID prefixes: `STORY-`, `BUG-`, `CONTENT-`, `INSIGHT-`, `CHORE-`. Increment numbers monotonically per prefix.

Priority guide:
- P0: blocker / production incident
- P1: high impact, do this sprint
- P2: nice to have, do when capacity allows
- P3: speculative, may be dropped

---

## Stories

<!-- Backend / frontend feature work goes here. All open stories shipped in this batch. -->

### [STORY-003] Centralize all writes to User.subscription_status through sync_access_level
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-07-16 by full-stack-developer
- Completed: 2026-07-16
- Type: story

**Context / why this matters**
`User.subscription_status` was written with hardcoded enum values from 6 scattered call sites. Any code path that forgets to update the field, or writes the wrong value, silently diverges from the subscriptions table. The lazy-sync safety net only fired on authenticated HTTP requests, not webhooks or background jobs.

**Acceptance criteria**
- [x] `sync_access_level(user, db)` added to `app/services/subscriptions.py`
- [x] Lazy-sync block in `app/dependencies/auth.py` replaced with `sync_access_level` call
- [x] `app/api/v1/auth.py` `_start_trial` replaced with `sync_access_level` after flush
- [x] `app/api/v1/payments.py` three direct assignments (activate, suspended webhook, activated webhook) replaced
- [x] `app/api/v1/exercises.py` `_extend_trial` direct assignment replaced
- [x] `app/api/v1/testimonials.py` `_grant_trial` direct assignment replaced
- [x] No stray direct `user.subscription_status = X` assignments remain (except User creation defaults and bulk expire_trials update)
- [x] ruff check: pass, mypy: pass, pytest: 2697 passed

## Bugs

<!-- QA agent and users log defects here. All open bugs shipped in this batch. -->

### [BUG-012] Ambiguous fill-in-the-gap exercises in A2 exercise seed
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-07-19 by user
- Completed: 2026-07-19
- Commit: 0d4f6ca
- Type: bug

**Context / why this matters**
Several `fill_gap` and `listen_and_fill_gap` exercises in `backend/scripts/exercises/a2.py` have sentences where multiple words could reasonably complete the blank, but only one answer is accepted. Learners who type a valid alternative answer get marked wrong, which is bad UX and misleading for language learners.

**Acceptance criteria**
- [x] All ambiguous fill_gap and listen_and_fill_gap sentences are tightened so only the target vocabulary word fits naturally
- [x] Sentences remain A2-level and natural
- [x] Spanish translations updated where sentences changed
- [x] ruff check + ruff format --check pass
- [x] pytest passes (2745 passed)
- [x] Seed script runs without error

## Content

<!-- SEO writer agent logs blog post ideas and tracks drafts here. -->

### [CONTENT-005] Technical interviews in English, Spanish-slug, practical scripts
- Priority: P1
- Status: done
- Owner: seo-writer
- Created: 2026-07-15 by seo-writer
- Completed: 2026-07-15
- Type: content

**Target keyword:** entrevistas técnicas en inglés programación / inglés para entrevistas de trabajo programador / cómo preparar una entrevista técnica en inglés

**What shipped**
- `frontend/app/entrevistas-tecnicas-programacion-en-ingles/page.tsx` — SEO metadata + Article + BreadcrumbList + FAQPage JSON-LD.
- `frontend/app/entrevistas-tecnicas-programacion-en-ingles/EntrevistasTecnicasContent.tsx` — Full bilingual article: 5 phrase sections (intro, clarification, thinking out loud, don't know, salary negotiation), live coding-challenge script with Python code block, 5 common mistakes, 10-row vocabulary table, related articles.
- `frontend/lib/i18n.tsx` — Added `entrevistasTecnicasTitle` and `entrevistasTecnicasDescription` in both `en` and `es` blog blocks.
- `frontend/app/blog/BlogContent.tsx` — New entry in POSTS array, date 2026-07-15, tag Guide.
- `frontend/app/sitemap.ts` — Added `/entrevistas-tecnicas-programacion-en-ingles` at priority 0.8.
- `frontend/app/providers.tsx` — Added to PUBLIC_FOOTER_PATHS (double-footer fix).
- `frontend/e2e/no-double-footer.spec.ts` — Added to PUBLIC_PAGES smoke test list.
- Cross-links: new article links to `/coding-interviews`, `/behavioral-interview-questions`, `/ingles-para-programadores`; `/coding-interviews` and `/behavioral-interview-questions` both link back to the new article.

**Gates**
- tsc --noEmit: pass (0 errors)
- eslint: pass (0 errors, 7 pre-existing warnings)

### [CONTENT-004] Technical expressions and dev team jargon in English (Spanish-slug)
- Priority: P1
- Status: done
- Owner: seo-writer
- Created: 2026-07-15 by seo-writer
- Completed: 2026-07-15
- Type: content

**Target keyword:** expresiones técnicas en inglés para programadores / expresiones en inglés programación / frases técnicas en inglés desarrollo de software

**What shipped**
- `frontend/app/expresiones-tecnicas-programacion-en-ingles/page.tsx` — SEO metadata + Article + BreadcrumbList + FAQPage JSON-LD.
- `frontend/app/expresiones-tecnicas-programacion-en-ingles/ExpresionesTecnicasContent.tsx` — Full bilingual article covering 12 idiomatic tech expressions (rabbit hole, yak shaving, bike-shedding, spike, ship it, blocked, take offline, tech debt, rubber duck debugging, good enough, north star, greenfield), 10-row vocabulary table, 5 usage tips, related articles.
- `frontend/lib/i18n.tsx` — Added `expresionesTecnicasTitle` and `expresionesTecnicasDescription` in both `en` and `es` blog blocks.
- `frontend/app/blog/BlogContent.tsx` — New entry in POSTS array, date 2026-07-15, tag Vocabulary.
- `frontend/app/sitemap.ts` — Added `/expresiones-tecnicas-programacion-en-ingles` at priority 0.8.
- `frontend/app/providers.tsx` — Added to PUBLIC_FOOTER_PATHS (double-footer fix).
- `frontend/e2e/no-double-footer.spec.ts` — Added to PUBLIC_PAGES smoke test list.
- Cross-links: new article links to `/phrasal-verbs`, `/talking-about-code`, `/ingles-para-programadores`; `/phrasal-verbs` and `/talking-about-code` both link back to the new article.

**Gates**
- tsc --noEmit: pass (0 errors)
- eslint: pass (0 errors, 7 pre-existing warnings)

### [CONTENT-003] Developer work emails in English (Spanish-slug)
- Priority: P1
- Status: done
- Owner: seo-writer
- Created: 2026-07-15 by seo-writer
- Completed: 2026-07-15
- Type: content

**Target keyword:** emails de trabajo en ingles / emails de programadores en ingles / como escribir emails en ingles para trabajo

**What shipped**
- `frontend/app/emails-de-trabajo-de-programadores-en-ingles/page.tsx` — SEO metadata + Article + BreadcrumbList + FAQPage JSON-LD.
- `frontend/app/emails-de-trabajo-de-programadores-en-ingles/EmailsDeTrabajoContent.tsx` — Full bilingual article covering 6 developer email scenarios with complete copyable examples: access requests, deployment notifications, incident reports, code review requests, blocked task escalations, sprint updates. Includes 10-row vocabulary table, 4-item common-mistakes section, 5 tips, and related articles.
- `frontend/lib/i18n.tsx` — Added `emailsDeTrabajoTitle` and `emailsDeTrabajoDescription` in both `en` and `es` blog blocks.
- `frontend/app/blog/BlogContent.tsx` — New entry in POSTS array, date 2026-07-15.
- `frontend/app/sitemap.ts` — Added `/emails-de-trabajo-de-programadores-en-ingles` at priority 0.8.
- `frontend/app/providers.tsx` — Added to PUBLIC_FOOTER_PATHS (double-footer fix).
- `frontend/e2e/no-double-footer.spec.ts` — Added to PUBLIC_PAGES smoke test list.
- Cross-links: new article links to `/emails-in-english`, `/ingles-para-programadores`, `/standup-phrases`.

**Gates**
- tsc --noEmit: pass (0 errors)
- eslint: pass (0 errors, 7 pre-existing warnings)

### [CONTENT-002] Spanish-slug standup survival guide
- Priority: P1
- Status: done
- Owner: seo-writer
- Created: 2026-07-15 by seo-writer
- Completed: 2026-07-15
- Type: content

**Target keyword:** inglés para el standup / standup en inglés / cómo hablar en el standup en inglés

**What shipped**
- `frontend/app/ingles-para-el-standup/page.tsx` — SEO metadata + Article + BreadcrumbList + FAQ JSON-LD.
- `frontend/app/ingles-para-el-standup/InglesParaElStandupContent.tsx` — Full bilingual survival-guide article: 3-part standup structure, exact phrases by section, real standup script, 4 common mistakes with corrections, 5 clarification-request patterns, 10-row vocabulary table, 5 quick tips, related articles.
- `frontend/lib/i18n.tsx` — Added `inglesParaElStandupTitle` and `inglesParaElStandupDescription` in both `en` and `es` blog blocks.
- `frontend/app/blog/BlogContent.tsx` — New entry in POSTS array, date 2026-07-15.
- `frontend/app/sitemap.ts` — Added `/ingles-para-el-standup` at priority 0.8; updated lastModified to 2026-07-15.
- `frontend/app/providers.tsx` — Added to PUBLIC_FOOTER_PATHS (double-footer fix).
- `frontend/e2e/no-double-footer.spec.ts` — Added to PUBLIC_PAGES smoke test list.
- Cross-links: `/standup-phrases` and `/ingles-para-programadores` both now link to the new article; new article links to `/standup-phrases`, `/ingles-para-programadores`, `/code-review-comments`.

**Gates**
- tsc --noEmit: pass (0 errors)
- eslint: pass (0 errors, 7 pre-existing warnings)

## Insights

<!-- Data scientist agent logs data-driven proposals here, which the PM agent promotes into Stories. -->

### [INSIGHT-001] Free-trial funnel observability scope (BUG-003 + BUG-004)
- Priority: P1
- Status: todo
- Owner: unassigned
- Created: 2026-05-03 by data-scientist
- Type: insight
- Confidence: low (scoping pass, no live data)
- Source: code-survey-only

**Context / why this matters**
BUG-003 (homepage CTA forces signup) and BUG-004 (post-A1 redirect loops) both target the free-trial funnel, but we cannot judge whether a fix moves the needle if we can't see drop-off per step. This insight defines the funnel and the events we need so any fix is measurable.

**Funnel definition**
1. Land on marketing page (`/`, `/cefr`, `/scrum`, `/nomad`, blog, `/english-for-developers-level-test`).
2. Click a free-entry CTA (hero "Start free", hero "Try Lingua-e for free" link, blog inline CTA, level-test result CTA).
3. Land on `/a1` (topic chooser page).
4. Pick a topic: navigate to `/a1/[topicSlug]`.
5. Pick a lesson: navigate to `/a1/[topicSlug]/[lessonSlug]`.
6. Submit first answer (anonymous attempt POSTed).
7. Reach signup nudge (every 10 exercises) OR finish lesson screen.
8. Click signup CTA from nudge / finished screen.
9. Complete OAuth signup (Google or Microsoft).
10. First post-signup activation event (start a paid-tier path or hit `/learn`).

**Per-step metrics (event name, properties, fire location)**
1. `landing_page_viewed` — props: `{path, locale, referrer, utm_source, utm_medium, utm_campaign, authState, hasConsent}`. Fire in `frontend/app/layout.tsx` or a `usePageview` hook on every route change.
2. `homepage_cta_clicked` — props: `{ctaId: "hero_signup" | "hero_try_free" | "hero_see_how", variant, locale, authState}`. Fire in `frontend/components/landing/Hero.tsx` onClick. Also `cta_clicked` for blog/CEFR/scrum/nomad inline CTAs.
3. `a1_index_viewed` — props: `{locale, topicCount, source: referrer-derived}`. Fire in `frontend/app/a1/A1IndexContent.tsx` on mount.
4. `a1_topic_clicked` — props: `{topicSlug, position, locale}`. Fire on the topic-grid Link onClick.
5. `a1_lesson_started` — props: `{topicSlug, lessonSlug, exerciseCount, sessionId, locale}`. Fire in `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` after `fetchExercises` resolves.
6. `a1_attempt_submitted` — props: `{exerciseId, exerciseType, isCorrect, attemptNumber, sessionId}`. Fire after the `/api/v1/a1/submit` response (already persisted server-side; emit a client event so it's queryable in GA4/Clarity too).
7. `a1_signup_nudge_shown` — props: `{exercisesCompleted, sessionId, topicSlug, lessonSlug}`. Fire when `setShowSignupNudge(true)` runs. Pair with `a1_signup_nudge_dismissed` and `a1_signup_nudge_cta_clicked`.
8. `a1_lesson_finished` — props: `{topicSlug, lessonSlug, correctCount, totalCount, accuracyPct, sessionId, durationMs}`. Fire when `setIsFinished(true)` runs. Plus `a1_finished_signup_clicked` and `a1_finished_continue_clicked`.
9. `signup_started` — props: `{provider: "google" | "microsoft", sourcePage, utm_source, sessionId}`. Fire in `frontend/app/signup/SignupContent.tsx` on provider button click.
10. `signup_completed` — fire server-side in `backend/app/api/v1/auth.py` OAuth handler. Props: `{userId, provider, utm_source, anonSessionId}` (anonSessionId echoed from the client at signup time so we can join the anonymous funnel to the user).
11. `first_authenticated_lesson_started` — activation marker. Fire in the post-signup learn flow.

**What's already instrumented** (file paths)
- GA4 (`G-ZT852FGPMZ`) and Microsoft Clarity (`weculsw42x`) script tags loaded with afterInteractive strategy: `frontend/components/AnalyticsScripts.tsx`. Pageviews therefore exist in GA4 by default; no custom events.
- Cookie consent gate for analytics: `frontend/lib/cookie-consent.tsx`. Analytics scripts only load when `consent.analytics === true`. This affects every metric below — events fired before consent will be lost.
- UTM source capture (first-touch only, `utm_source` only) in localStorage: `frontend/components/UtmCapture.tsx`. Persisted to `users.utm_source` at signup via `RegisterRequest`/`OAuthSignInRequest` (`backend/app/schemas/auth.py`, column `backend/app/models/user.py:107`).
- Anonymous A1 attempts table: `backend/app/models/anonymous_attempt.py` (`session_id`, `exercise_id`, `is_correct`, `attempted_at`). Written by `backend/app/api/v1/a1.py` `submit_a1_answer`. Client UUID generated in `getOrCreateSessionId` in `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` and stored under `lingua-e-anon-id`.
- Authenticated churn / retention / LTV / cohort SQL aggregates: `backend/app/api/v1/churn.py`. Useful for step 10+ retention, not for the free-funnel steps 1–9.

**What's missing** (gap list, prioritized)
- BUG-003 unblockers (P1):
  - `homepage_cta_clicked` event with `ctaId` discriminator. Without it we can't tell whether moving "Try Lingua-e for free" to `/a1` improves clickthrough vs cannibalises the primary "Start free" CTA.
  - `a1_index_viewed` and source attribution (referrer or in-app `?from=` query param) so we can compare arrival via the new CTA against direct/organic.
- BUG-004 unblockers (P1):
  - `a1_lesson_finished` + `a1_finished_signup_clicked` + `a1_finished_continue_clicked`. Today the finished screen routes back into the same lesson; we cannot prove the loop hurts conversion without these events.
  - `a1_topic_clicked` (post-completion) so we can later A/B test "show topic chooser" vs "show signup wall" and measure each branch.
- Cross-funnel infra gaps (P1, blocks BOTH bugs):
  - No `track()` helper. Add `frontend/lib/analytics.ts` exporting `track(event, props)` that calls `window.gtag('event', ...)` and `window.clarity('set', ...)` only when consent is granted, and no-ops otherwise. Centralise so future events don't bypass consent.
  - `anonSessionId` is never sent at signup. Frontend must include `localStorage.getItem("lingua-e-anon-id")` in the OAuth signin payload, and the backend must persist it on `users` (new column, e.g. `users.anon_session_id`) so we can join `anonymous_attempts` rows to the user. Without this, step 9 cannot be attributed to step 6.
- Attribution gaps (P2):
  - Only `utm_source` is captured. Add `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer`, and `landing_page` to first-touch capture and to `users` table.
  - No `signup_completed` server-side event. GA4 can infer from a thank-you pageview, but a server event is the only reliable conversion source if ad-blockers strip GA4.
- Observability hygiene (P2):
  - No funnel dashboard. Even with events, we need either a SQL view that buckets users by furthest step reached (last 7/30 days) or a GA4 funnel exploration saved report. Recommend a SQL view in production once events 6, 8, 10 are emitting, queryable read-only via Railway MCP.

**Estimated impact (illustrative — needs live baseline)**
If today the funnel from landing to signup_completed is 100 → X → Y → Z → 1 and BUG-003 is the cause of an estimated 80%+ drop at step 2→3, fixing it could 5x signups even if every later step stays flat. We cannot quantify until events 1, 2, 3, 9, 10 are emitting for at least 14 days.

**Confidence**
Low. This is scoping, not analysis. Confidence will rise to medium after 14 days of event data and to high after a 28-day window covering one weekly seasonality cycle.

**Notes**
Coordinates with BUG-003 and BUG-004. The PM agent should consider whether to land instrumentation as a CHORE before either bug fix ships, so we have at least 7 days of pre-fix baseline.

### [INSIGHT-002] Anonymous A1 attempts are recorded but cannot be joined to users
- Priority: P1
- Status: resolved by STORY-002 (commit 44f478e)
- Owner: full-stack-developer
- Created: 2026-05-03 by data-scientist
- Type: insight
- Confidence: high (code is unambiguous)
- Source: code-survey-only

**Context / why this matters**
`anonymous_attempts.session_id` is generated client-side and stored to localStorage as `lingua-e-anon-id` (see `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` `getOrCreateSessionId`). It is sent on every `/api/v1/a1/submit` and persisted in `backend/app/models/anonymous_attempt.py`. However, the signup flow (`backend/app/schemas/auth.py` `OAuthSignInRequest`, `RegisterRequest`) does not accept `anon_session_id`, and `backend/app/models/user.py` has no column for it. So we have rich pre-signup behavior data on one side and authenticated users on the other, with no join key.

**Hypothesis**
This was likely scaffolded as part of the `/a1` free-page launch but the signup-side wiring was deferred. Result: looks instrumented in code review, returns nothing in any "anonymous → signup conversion" query.

**Proposed change**
1. Add `users.anon_session_id` (nullable, indexed) and a one-to-many implicit relationship on `anonymous_attempts.session_id`.
2. Frontend: include `localStorage.getItem("lingua-e-anon-id")` in `RegisterRequest` and `OAuthSignInRequest` payloads.
3. Backend: persist on user create. Optionally backfill `anonymous_attempts.user_id` (nullable FK) at signup time so future joins are O(1).
4. Adds a queryable bridge for "of users who completed N anonymous A1 exercises, X% signed up within 24h", which is the exact metric BUG-004 needs.

**Estimated impact**
Unblocks the entire pre-signup half of INSIGHT-001's funnel. Without it, steps 4–8 cannot be tied to step 9, and BUG-004's success metric ("does showing the topic chooser instead of the same lesson improve signup rate?") is unmeasurable.

**Confidence**
High. The gap is structural in the schema, not statistical.

**Notes**
Privacy: `anon_session_id` is a random UUID, not PII. Still, document its retention in the privacy policy alongside `utm_source`. Should be P1 because it gates measurement on the two P1 bugs.

## Chores

<!-- Small follow-ups that don't need a full story. All open chores shipped in this batch. -->

## Done

<!-- Move completed items here with their completion date. -->

### [CONTENT-001] Pillar article: inglés para programadores
- Priority: P0
- Status: done
- Owner: seo-writer
- Created: 2026-06-16 by seo-writer
- Completed: 2026-06-16
- Type: content

**Target keyword:** ingles para programadores

**What shipped**
- `frontend/app/ingles-para-programadores/page.tsx` — SEO metadata + Article + BreadcrumbList JSON-LD. Priority 0.9 (pillar).
- `frontend/app/ingles-para-programadores/InglesProgramadoresContent.tsx` — Full bilingual pillar article linking to all 9 vocabulary articles, standup-phrases, code-review-comments, emails-in-english, coding-interviews, cefr-for-developers, cefr, verb-tenses, english-for-developers, english-for-developers-level-test, and all 4 practice pages.
- `frontend/lib/i18n.tsx` — Added `inglesProgramadoresTitle` and `inglesProgramadoresDescription` in both `en` and `es` blog blocks.
- `frontend/app/blog/BlogContent.tsx` — New entry in POSTS array, date 2026-06-16.
- `frontend/app/sitemap.ts` — Added `/ingles-para-programadores` at priority 0.9; updated lastModified to 2026-06-16.
- `frontend/app/providers.tsx` — Added to PUBLIC_FOOTER_PATHS (double-footer fix).
- `frontend/e2e/no-double-footer.spec.ts` — Added to PUBLIC_PAGES smoke test list.

**Gates**
- tsc --noEmit: pass (0 errors)
- eslint: pass (0 errors, 5 pre-existing warnings)

### [BUG-011] A1 signup nudge "Continue anyway" button restarts the same exercises
- Priority: P1 | Status: done | Completed: 2026-05-05
- Owner: orchestrator (inline fix)

For unauthenticated users, the signup nudge fires at every 10th exercise inside an A1 lesson (or right at lesson end when the lesson has exactly 10 exercises). Its secondary "Seguir practicando" / "Continue anyway" button cleared the nudge and dropped the user back into the same exercise stream, with no exit ramp besides signing up. Replaced the secondary `<button>` with a `<Link href={`/a1/${topicSlug}`}>` reading "Elegir otra lección" / "Choose another lesson", so users can pick a different lesson within the current topic. The lesson-finished screen still routes to `/a1` (full topic chooser) per BUG-004; this fix is the mid-lesson sibling.

### [BUG-010] /learn redirects to level test instead of onboarding when user has no level
- Priority: P1 | Status: done | Completed: 2026-05-04
- Owner: orchestrator (inline fix)

When an authenticated user with no `user_level` lands on `/learn`, the client-side `router.replace` was sending them straight to the level test. That skips the onboarding flow's "choose: take the test or set level directly" screen, which is exactly the choice the user should see. One-line fix in `frontend/app/learn/LearnContent.tsx:138`: target changed from `/english-for-developers-level-test` to `/onboarding`. Existing test in `app/learn/__tests__/page.test.tsx` updated; 9/9 pass.

### [STORY-001] Celebrate lesson completion with confetti effect
- Priority: P2 | Status: done | Completed: 2026-05-04
- Commit: `04dd552` (merged via `3532033`)
- Owner: full-stack-developer

New `LessonCelebration` component using lazy-loaded `canvas-confetti`. Triggers on mount of both A1 and authenticated `learn` finished screens. Skips animation when `prefers-reduced-motion: reduce`. Bundle: ~3 KB gz, code-split. 5 RTL tests cover trigger and reduced-motion fallback.

### [BUG-001] Streak tooltip not reachable on mobile
- Priority: P2 | Status: done | Completed: 2026-05-04
- Commit: `7672950` (merged via `7846cc6`)
- Owner: full-stack-developer

New `useHasHover` hook (`useSyncExternalStore` over `matchMedia("(hover: hover)")`). Header streak switches between hover-driven `div` and tap-driven `button` with `aria-expanded`. Closes on outside `pointerdown` or Escape. 4 new RTL tests cover both modes.

### [BUG-002] /progress page is in English when locale is Spanish
- Priority: P1 | Status: done | Completed: 2026-05-04
- Commit: `21358f9` (merged via `96e3039`)
- Owner: full-stack-developer

`ProgressContent.tsx` now reads all strings via the `progress` i18n namespace; locale-aware ordinals and weekday abbreviations added. Removed two pre-existing em dashes in passing. New `page.es.test.tsx` asserts Spanish copy.

### [BUG-005] Cookies banner is not translated to Spanish when locale is Spanish
- Priority: P1 | Status: done | Completed: 2026-05-04
- Commit: `27acfd1` (merged via `f205388`)
- Owner: full-stack-developer

New `cookies` i18n namespace covers title, body, accept/reject/customize, learn-more link, and detail-screen copy. `CookieBanner.tsx` reads keys via `useT()`; consent wiring in `cookie-consent.tsx` untouched. 7 new RTL tests including accept/reject behavior in Spanish.

### [BUG-006] "Back to topics" link is in English when locale is Spanish
- Priority: P2 | Status: done | Completed: 2026-05-04
- Commit: `e995aa4` (merged via `4b7290d`)
- Owner: full-stack-developer

Added `topic.backToTopics` and `topic.backToTopicsLink` keys (Spanish: "Volver a los temas"). `[topicSlug]/page.tsx` was split into a server wrapper plus new `A1TopicContent.tsx` client component using `useT()`. Same key reused on the `/learn` error fallback.

### [BUG-007] "Match the pairs" exercise has no Spanish translation when locale is Spanish
- Priority: P1 | Status: done | Completed: 2026-05-04
- Commit: `fb7348a` (merged via `2758930`)
- Owner: full-stack-developer

Extended the existing `(reading || theory)` Spanish-translation block in both lesson surfaces (`/a1` and `/learn`) to include `matching`, so the seed `translations.es.question` is rendered when present. Existing `headingMatchPairs` and `badgeMatching` keys cover the chrome; pair values stay English per CLAUDE.md. 5 new tests assert behavior with and without Spanish question translation.

**Follow-up:** seed translations for `question` are present on only some matching exercises in `backend/scripts/exercises/a1.py` (e.g. order_index 27.0); 21.5, 26.0, 962, 1018 are missing. Backfill is a separate ticket the QA/PM agents can log.

### [BUG-008] Level test fill-in-the-blank underscores don't form a continuous line
- Priority: P2 | Status: done | Completed: 2026-05-04
- Commit: `e720299` (merged via `39fee43`)
- Owner: full-stack-developer

Approach B chosen (styled span). New `renderQuestionWithBlanks` helper in `LevelTestContent.tsx` replaces every run of underscores with a single `<span data-testid="fill-blank">` using `border-b-2 border-current` and `min-width: max(2.5em, count * 0.6em)`. Plain text passes through unchanged so prompts remain copy-pasteable. 5 new RTL tests.

### [CHORE-001] Document anon_session_id in privacy policy
- Priority: P2 | Status: done | Completed: 2026-05-04
- Commit: `392ba19` (committed directly to ai-agents)
- Owner: orchestrator (a worktree agent run failed permission check; finished inline)

Added section 2.7 "Attribution and analytics identifiers we set" in both English and Spanish blocks of `PrivacyContent.tsx`, describing `utm_source` and `anon_session_id` with retention and purpose. Both classified as not personal data. New `PrivacyContent.test.tsx` asserts both terms render and that `anon_session_id` is described as "Not personal data".

### [STORY-002] Wire anonymous A1 session to authenticated users
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-05-03 by user (promoted from INSIGHT-002)
- Completed: 2026-05-03
- Commit: 44f478e
- Type: story

**Acceptance criteria**
- [x] Backend: nullable indexed `users.anon_session_id` column added via reversible Alembic migration `b3c4d5e6f7a8`.
- [x] Backend: `RegisterRequest` and `OAuthSignInRequest` accept `anon_session_id` with a `mode="before"` validator that coerces malformed/empty input to `None`. Persisted on user create in both register and oauth-signin handlers.
- [x] Frontend: anon session id flows from localStorage into the OAuth payload via a deliberate bridge (hidden form field → server action → httpOnly cookie → NextAuth `jwt` callback → backend), since the OAuth API call runs server-side in the `jwt` callback and has no localStorage access. Email/password register payload includes the id directly.
- [x] Tests: 5 backend handler tests (present/absent/malformed for OAuth, present/malformed for register), reversible-migration test, 4 frontend unit tests for the signup/OAuth payloads.
- [ ] Privacy: `anon_session_id` documented in privacy policy. **Deferred to CHORE-001** per the AC's escape clause.

**Resolution**
Backend: `backend/app/models/user.py`, `backend/alembic/versions/b3c4d5e6f7a8_add_anon_session_id_to_users.py`, `backend/app/schemas/auth.py`, `backend/app/api/v1/auth.py`, `backend/tests/test_auth.py`, `backend/tests/test_migrations.py`.

Frontend: `frontend/lib/anon-session.ts` (new `useSyncExternalStore` hook, hydration-safe), `frontend/app/signup/SignupContent.tsx`, `frontend/app/login/LoginContent.tsx`, `frontend/app/auth-actions.ts` (server action stores submitted anonSessionId in a 10-min httpOnly cookie before delegating to `signIn(...)`), `frontend/lib/auth.ts` (NextAuth `jwt` callback reads the cookie, posts it to `/api/v1/auth/oauth-signin`, then deletes), `frontend/app/signup/__tests__/SignupPage.test.tsx`.

**Gates**
- ruff check + format check + mypy + pytest (2614/2614): pass
- npm lint + type-check + vitest (180/180): pass

**Follow-ups**
- CHORE-001 (privacy policy update).
- Consider adding `types-python-jose` to `requirements.txt` (the agent installed it locally during this story to clear a pre-existing mypy stub warning; out of scope for STORY-002).

### [BUG-004] After completing free A1 exercises, user is sent back to the same set instead of a topic chooser
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-05-03 by user
- Completed: 2026-05-03
- Commit: e5d1b3a
- Type: bug

**Acceptance criteria**
- [x] Completing an A1 free exercise set lands the user on a topic chooser. Secondary CTA on finished screen now links to `/a1`.
- [x] The chooser surfaces the topic-path differentiator (the existing `/a1` index renders a multi-topic grid).
- [ ] If only one topic is available for free, the screen still avoids restarting the same exercises and instead shows a signup CTA with copy that names the next path. **Hedged but not implemented:** the link goes to `/a1` regardless; today multiple free topics exist so this branch is unreachable. Revisit if `topics.length === 1` becomes possible.
- [x] E2E test asserts the post-completion route (`frontend/e2e/a1.spec.ts`).

**Resolution**
Replaced the secondary `<button onClick={handleRestart}>` on the finished screen in `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` with a `<Link href="/a1">`. Removed the now-unused `handleRestart` function. Renamed i18n key `T.a1.finishedContinue` to `T.a1.finishedChooseTopic` in `frontend/lib/i18n.tsx` (English: "Choose another topic", Spanish: "Elegir otro tema"). Replaced the e2e test `Keep practising reloads exercises` with one that drives to the finished screen, asserts the secondary link's href, and verifies the topic chooser renders after click. Primary `/signup` CTA untouched.

**Follow-ups**
- Pending STORY-002 (anon-session join) before BUG-004's success metric becomes measurable.

### [BUG-009] Blog "Try Lingua-e for free" CTA forces signup instead of opening free A1 exercises
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-05-03 by full-stack-developer
- Completed: 2026-05-03
- Commit: 1576744
- Type: bug

**Acceptance criteria**
- [x] Clicking "Try Lingua-e for free" inside `BlogCTA` routes the user to `/a1`, not `/signup`.
- [x] No signup or login modal is shown before the user reaches the exercises.
- [x] Authenticated users still get a sensible destination (mirrors BUG-003 behavior; no auth-specific override needed since the link is the same target for everyone and any authenticated redirect happens at the app layer).
- [x] Playwright e2e covers a representative blog page (`frontend/e2e/blog-cta-destination.spec.ts`, visits `/coding-interviews`).

**Resolution**
One-line fix in `frontend/components/blog/BlogCTA.tsx`: `href="/signup"` to `href="/a1"`. Added Playwright spec asserting the CTA's href and post-click destination on a blog page that mounts `BlogCTA`.

### [BUG-003] Homepage "Try Lingua-e for free" CTA forces signup instead of opening free A1 exercises
- Priority: P1
- Status: done
- Owner: full-stack-developer
- Created: 2026-05-03 by user
- Completed: 2026-05-03
- Commit: 53f3e59
- Type: bug

**Context / why this matters**
The hero CTA promised a free try, then immediately gated behind account creation. Free A1 exercises already exist at `/a1` and are designed for exactly this case.

**Acceptance criteria**
- [x] Clicking "Try Lingua-e for free" on the homepage routes the user to `/a1` (or the appropriate free entry point).
- [x] No signup or login modal is shown before the user reaches the exercises.
- [x] Authenticated users still get a sensible destination (resume current path or `/learn`). Existing homepage server component redirects authenticated users to `/learn`; covered by the second e2e test.
- [ ] Analytics event is preserved or updated to reflect the new flow. **n/a INSIGHT-002**: no custom GA4 events exist anywhere in the codebase today (only pageview tracking via `frontend/components/AnalyticsScripts.tsx`). Nothing to preserve. Funnel instrumentation is tracked under INSIGHT-001 / INSIGHT-002 as a separate follow-up story.
- [x] Playwright e2e covers the unauthenticated and authenticated cases (`frontend/e2e/homepage-cta-destination.spec.ts`).

**Resolution**
One-line fix in `frontend/components/landing/Hero.tsx`: changed primary CTA `href` from `/signup` to `/a1`. Updated co-located unit test in `frontend/components/landing/__tests__/Hero.test.tsx`. The qa-engineer's failing e2e at `frontend/e2e/homepage-cta-destination.spec.ts` now passes (both unauthenticated and authenticated flows).

**Follow-ups**
- BUG-009 (blog `BlogCTA` has the same class of bug on a different surface).
- INSIGHT-001 / INSIGHT-002 to add custom analytics events so future funnel changes are measurable.
