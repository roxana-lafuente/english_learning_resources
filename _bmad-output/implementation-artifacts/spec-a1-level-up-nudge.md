---
title: 'A1 level-up nudge linking to free A2 exercises'
type: 'feature'
created: '2026-07-17'
status: 'done'
route: 'one-shot'
context: []
---

## Intent

**Problem:** The `/a1` index page has no path for users who find A1 exercises too easy, leaving acquisition value on the table and the new `/a2` public pages undiscoverable from the A1 funnel.

**Approach:** Add a one-line "Too easy? Try free A2 exercises →" nudge at the bottom of `A1IndexContent.tsx` linking to `/${lang}/a2`, with two new i18n keys in both `en` and `es`.

## Suggested Review Order

- [`frontend/app/a1/A1IndexContent.tsx:77-87`](../../frontend/app/a1/A1IndexContent.tsx) — level-up nudge section (locale-aware link + aria-hidden arrow)
- [`frontend/lib/i18n.tsx`](../../frontend/lib/i18n.tsx) — `levelUpPrompt` + `levelUpCta` keys in both `en.a1` and `es.a1`
