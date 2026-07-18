---
title: 'Expand errors section to 100 entries'
type: 'feature'
created: '2026-07-18'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** The coding errors section launched with 34 entries. More coverage increases SEO reach and makes the resource genuinely useful as a reference.

**Approach:** Add 66 new bilingual error entries (Python, JavaScript, TypeScript, React, Node.js) to `frontend/app/errores/errors.ts`, bringing the total to 100. No changes to routes, components, or any other file.

## Suggested Review Order

1. [New Python entries](../../frontend/app/errores/errors.ts) — lines ~1778–2600: `oserror` through `dataclass-field-error`
2. [New JS/Browser entries](../../frontend/app/errores/errors.ts) — lines ~2600–3400: `cannot-set-property-of-undefined` through `generator-already-closed`
3. [New TypeScript entries](../../frontend/app/errores/errors.ts) — lines ~3400–3900: `ts-implicit-any` through `ts-abstract-not-implemented`
4. [New React entries](../../frontend/app/errores/errors.ts) — lines ~3900–4300: `invalid-hook-call` through `context-without-provider`
5. [New Node.js entries](../../frontend/app/errores/errors.ts) — lines ~4300–4700: `econnreset` through `err-package-path-not-exported`
