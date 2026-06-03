---
title: 'Play lesson completion sound via LessonCelebration'
type: 'bugfix'
created: '2026-05-22'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** The lesson completion sound (`success_long.wav`) never played despite multiple attempts calling `playLessonCompleteSound` from event handlers. Previous fixes moved the call "before await," but the call still raced with the browser's audio state draining from the short correct/incorrect sounds played just prior.

**Approach:** Move the sound call into `LessonCelebration`'s `useEffect` alongside the confetti burst. By lesson completion, the user has interacted many times so sticky activation is set; `Audio.play()` works from any code path including `useEffect`. A new `sound` boolean prop gates the call so the mid-lesson signup-nudge screen does not play the completion sound.

## Suggested Review Order

1. [`../../frontend/components/LessonCelebration.tsx`](../../frontend/components/LessonCelebration.tsx) — `sound`/`playSound` props added, `playLessonCompleteSound(true)` called in `useEffect`
2. [`../../frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx:653`](../../frontend/app/a1/%5BtopicSlug%5D/%5BlessonSlug%5D/LessonClient.tsx) — `<LessonCelebration sound />` on finish screen; event-handler calls removed
3. [`../../frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx:770`](../../frontend/app/learn/%5BtopicSlug%5D/lessons/%5BlessonSlug%5D/page.tsx) — same changes as LessonClient
4. [`../../frontend/components/__tests__/LessonCelebration.test.tsx`](../../frontend/components/__tests__/LessonCelebration.test.tsx) — two new tests for `sound`/`playSound` props; `@/lib/audio` mocked
