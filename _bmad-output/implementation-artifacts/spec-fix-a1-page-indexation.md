---
title: 'Fix A1 page metadata and static generation for Google indexation'
type: 'bugfix'
created: '2026-05-22'
status: 'done'
baseline_commit: '558e6492333763f860e77a1ab3cc689eb14ca5bc'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** A1 topic and lesson pages are not being indexed by Google. Two root causes: (1) topic pages (`/a1/[topicSlug]`) have no `generateMetadata` export so they serve the generic root-layout title/description, giving Google no page-specific signal; (2) lesson pages return empty `{}` metadata when the API fails or when slug normalization kicks in, which also collapses to the generic fallback. Both pages also lack `generateStaticParams`, meaning they are server-rendered on demand rather than pre-built, making them less reliable for crawlers.

**Approach:** Add `generateMetadata` to the topic page, fix the lesson page's empty-metadata fallback to return a slug-derived default instead of `{}`, and add `generateStaticParams` to both pages so they are statically generated at build time.

## Boundaries & Constraints

**Always:**
- Metadata titles must follow the existing template pattern: `"... | Lingua-e"` (the root layout's `template` handles the suffix).
- `generateStaticParams` must return an empty array and log a warning (not throw) if the API is unreachable during build — ISR will still render the page on first request.
- Keep the existing `normalizeSlugs` redirect logic untouched.
- The cache strategy on lesson fetches stays at `next: { revalidate: 3600 }`.

**Ask First:**
- If the API structure changes (e.g. topics endpoint shape differs from what is assumed), halt and confirm before writing `generateStaticParams`.

**Never:**
- Do not change the proxy/middleware locale routing.
- Do not add a `noindex` directive anywhere.
- Do not remove or alter the `LessonAbout` or `LessonClient` components.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Topic page — happy path | `topicSlug = "greetings-and-introductions"`, API returns topic + lessons | `<title>Greetings and Introductions: A1 English for Developers</title>` | N/A |
| Topic page — API down | `topicSlug` valid, API unreachable | Slug-derived title: `"Greetings And Introductions: A1 English for Developers"` | Falls back gracefully |
| Lesson page — happy path | `topicSlug + lessonSlug`, API returns data | Rich title + description with lesson name and exercise count | N/A |
| Lesson page — API down during metadata | API unreachable during `generateMetadata` | Slug-derived default title (not `{}`) | Graceful fallback |
| Lesson page — slug normalization | Old-style slug triggers `normalizeSlugs` | Metadata returns slug-derived default (page will 308 redirect, metadata is irrelevant, but must not throw) | No crash |
| `generateStaticParams` — API down at build | Backend unreachable during `next build` | Returns `[]`, build succeeds, pages render on first request via SSR | Warning logged |

</frozen-after-approval>

## Code Map

- `frontend/app/a1/[topicSlug]/page.tsx` -- topic listing page; needs `generateMetadata` + `generateStaticParams`
- `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` -- lesson page; needs `generateStaticParams` and fixed metadata fallback (lines 102, 104)
- `frontend/app/sitemap.ts` -- already calls the same A1 API endpoints; use as reference for API shapes
- `frontend/app/practice/verb-tenses/[tense]/page.tsx` -- reference implementation of `generateStaticParams` + `generateMetadata` on a dynamic route

## Tasks & Acceptance

**Execution:**
- [x] `frontend/app/a1/[topicSlug]/page.tsx` -- Add `generateStaticParams` that fetches `/api/v1/a1/topics` and returns `[{ topicSlug }]` for each topic; returns `[]` on API failure. Add `generateMetadata` that fetches topic data and returns `{ title, description, openGraph }` using the topic title; falls back to a slug-derived title if API fails.
- [x] `frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx` -- Add `generateStaticParams` that fetches all topics then all lessons per topic; returns `[{ topicSlug, lessonSlug }]` pairs; returns `[]` on failure. Replace both `return {}` fallbacks in `generateMetadata` (lines 102, 104) with a slug-derived default title/description so no page ever serves the generic root metadata.

**Acceptance Criteria:**
- Given any A1 topic URL (e.g. `/en/a1/greetings-and-introductions`), when the page is rendered, then `<title>` contains the topic name and is NOT the generic "Lingua-e: English for Software Developers" fallback.
- Given any A1 lesson URL (e.g. `/en/a1/greetings-and-introductions/greetings`), when the page is rendered with a working API, then `<title>` contains the lesson name and topic name.
- Given an A1 lesson URL when the API is down, when `generateMetadata` runs, then `<title>` is a slug-derived string (not the generic root title).
- Given a cold `next build` with the API available, when build completes, the A1 topic and lesson pages appear in the `.next/server/app/a1/` output as pre-rendered HTML files.
- Given a cold `next build` with the API unreachable, when build completes without error, the pages still render on first request.

## Suggested Review Order

**Static generation + metadata — topic page**

- Entry point: `generateStaticParams` fetches all A1 topic slugs; falls back to `[]` on API failure.
  [`page.tsx:41`](../../frontend/app/a1/[topicSlug]/page.tsx#L41)

- `generateMetadata` uses real topic title from API; falls back to slug-derived title.
  [`page.tsx:55`](../../frontend/app/a1/[topicSlug]/page.tsx#L55)

- `getLessons` cache changed from `no-store` to `revalidate: 3600` to support ISR.
  [`page.tsx:22`](../../frontend/app/a1/[topicSlug]/page.tsx#L22)

**Static generation + metadata — lesson page**

- `generateStaticParams` fetches all (topic, lesson) pairs; partial failures silently skip.
  [`page.tsx:60`](../../frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx#L60)

- Slug-derived fallback replaces the two `return {}` that caused generic root-title fallback.
  [`page.tsx:144`](../../frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx#L144)

## Spec Change Log

## Verification

**Commands:**
- `npm run build` -- expected: exits 0, A1 pages listed in build output as static routes
- `npm run lint` -- expected: no errors
- `npx tsc --noEmit` -- expected: exits 0
