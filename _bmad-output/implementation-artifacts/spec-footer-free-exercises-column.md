---
title: 'Footer free exercises column (A1 + A2)'
type: 'feature'
created: '2026-07-17'
status: 'done'
route: 'one-shot'
context: []
---

## Intent

**Problem:** The footer has no entry point to the free public exercise pages, making them invisible to users navigating from any authenticated or landing page.

**Approach:** Add a 5th column "Ejercicios Gratuitos" / "Free Exercises" to the footer grid with locale-aware links to `/a1` and `/a2`. Grid widens from `md:grid-cols-4` to `md:grid-cols-5`; three new i18n keys added to both `en` and `es` footer blocks.

## Suggested Review Order

- [`frontend/components/layout/Footer.tsx:84-93`](../../frontend/components/layout/Footer.tsx) — new column div with `T.footer.freeExercises` heading and locale-aware links
- [`frontend/components/layout/Footer.tsx:23`](../../frontend/components/layout/Footer.tsx) — grid widened to `md:grid-cols-5`
- [`frontend/lib/i18n.tsx`](../../frontend/lib/i18n.tsx) — `freeExercises`, `exercisesA1`, `exercisesA2` in both `en.footer` and `es.footer`
