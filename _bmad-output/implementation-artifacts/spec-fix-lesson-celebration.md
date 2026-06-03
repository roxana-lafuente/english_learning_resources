---
title: 'Fix lesson completion celebration: confetti and success sound'
type: 'bugfix'
created: '2026-05-21'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** After adding CDN-hosted audio to lesson completion screens, both the confetti burst and the success sound stopped working. The confetti was suppressed by the OS `prefers-reduced-motion` setting (checked at two layers — in the component and inside canvas-confetti), and the sound was blocked by an `<audio autoPlay>` element racing with the JS `Audio.play()` call and producing an `AbortError`.

**Approach:** Remove the `<audio autoPlay>` element from the completion screen entirely. Move `playLessonCompleteSound` calls into the completion-branch of `handleNext`/`handleGotIt`/`advanceOrNudge` so the sound fires exactly once, reliably, in the user-gesture call stack. Remove the OS `prefers-reduced-motion` gate from both the `LessonCelebration` component and the canvas-confetti `disableForReducedMotion` option, since celebration feedback is intentional UX that should always fire.

## Suggested Review Order

1. [`frontend/components/LessonCelebration.tsx`](../../frontend/components/LessonCelebration.tsx) — removed OS reduce-motion gate and `disableForReducedMotion` flag
2. [`frontend/lib/audio.ts`](../../frontend/lib/audio.ts) — cleaned up, removed console logs and `<audio autoPlay>` dependency
3. [`frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx`](../../frontend/app/learn/%5BtopicSlug%5D/lessons/%5BlessonSlug%5D/page.tsx) — removed `<audio autoPlay>`, moved sound call into `handleNext`/`handleGotIt`
4. [`frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx`](../../frontend/app/a1/%5BtopicSlug%5D/%5BlessonSlug%5D/LessonClient.tsx) — moved sound call into `advanceOrNudge`
5. [`frontend/components/__tests__/LessonCelebration.test.tsx`](../../frontend/components/__tests__/LessonCelebration.test.tsx) — updated tests to match new always-fire behavior
