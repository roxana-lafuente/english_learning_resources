---
title: 'Add 10 Git Terms to Glosario'
type: 'feature'
created: '2026-07-16'
status: 'done'
route: 'one-shot'
---

## Add 10 Git Terms to Glosario

## Intent

**Problem:** The /glosario Git section was missing 10 common terms (amend, cherry-pick, commit message, detached HEAD, origin, pull, push, remote, tag, upstream) that Spanish-speaking developers frequently search for.

**Approach:** Added all 10 entries to the TERMS array in `frontend/app/glosario/terms.ts`, following the established pattern (bilingual definitions, English-only examples, wordForms for verbs, related slugs pointing to existing terms).

## Suggested Review Order

1. [terms.ts — new git entries (amend through upstream)](../../frontend/app/glosario/terms.ts) — verify definitions, wordForms for amend/cherry-pick/pull/push/tag, related slugs, es/en parity
