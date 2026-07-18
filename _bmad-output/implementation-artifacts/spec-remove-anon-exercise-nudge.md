---
title: 'Remove anonymous exercise nudge counter'
type: 'chore'
created: '2026-07-17'
status: 'done'
route: 'one-shot'
context: []
---

## Intent

**Problem:** A persistent localStorage counter fired a mid-lesson signup nudge screen every 10 exercises across all sessions for anonymous users, interrupting lesson flow with a redundant CTA already present in the completion screen and SignupBanner.

**Approach:** Remove `ANON_COUNT_KEY`, `bumpAnonExerciseCount()`, `showSignupNudge` state, and the nudge render block from `LessonClient.tsx`. Clean up the stale key from existing users' browsers on first load.

## Suggested Review Order

**Core removal**

- All nudge-related code deleted; `advanceOrNudge` simplified to a single progression check
  [`frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx:60`](../../frontend/app/a1/%5BtopicSlug%5D/%5BlessonSlug%5D/LessonClient.tsx#L60)

**Stale-key cleanup**

- One-liner removes orphaned localStorage entry from existing browsers
  [`frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx:182`](../../frontend/app/a1/%5BtopicSlug%5D/%5BlessonSlug%5D/LessonClient.tsx#L182)
