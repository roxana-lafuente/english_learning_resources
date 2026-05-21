---
title: 'Fix exercise carousel height blinking'
type: 'bugfix'
created: '2026-05-21'
status: 'done'
route: 'one-shot'
context: []
---

## Intent

**Problem:** The homepage exercise carousel auto-advances between exercises of very different heights, causing the entire page to reflow and visibly blink/jump on each transition.

**Approach:** Replace the card's `min-h-[380px]` with a fixed height (`h-[560px] md:h-[740px]`) sized to fit the tallest exercises without feedback, and vertically center content using a `my-auto` inner wrapper so short exercises are centered while tall ones (with feedback) scroll gracefully within the card.

## Suggested Review Order

- [`frontend/components/landing/ExerciseCarousel.tsx:667`](../../frontend/components/landing/ExerciseCarousel.tsx) — card div: fixed height + flex column
- [`frontend/components/landing/ExerciseCarousel.tsx:671`](../../frontend/components/landing/ExerciseCarousel.tsx) — overflow wrapper: `flex-1 min-h-0 overflow-y-auto`
- [`frontend/components/landing/ExerciseCarousel.tsx:672`](../../frontend/components/landing/ExerciseCarousel.tsx) — centering inner div: `my-auto` (centers when space available, top-aligns on overflow)
