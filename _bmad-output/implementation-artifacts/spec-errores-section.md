---
title: 'Errores section — bilingual coding error reference'
type: 'feature'
created: '2026-07-18'
status: 'done'
baseline_commit: 'd3f8bdb97d3f8007d487906036ca118640ef7a68'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Lingua-e has no content targeting the large volume of searches Spanish-speaking devs make when they encounter a coding error and want a plain-language explanation (e.g. "que significa keyerror", "que es typeerror en python").

**Approach:** Add a new `/errores/[slug]` (ES) + `/errors/[slug]` (EN) section, mirroring the glosario pattern. Each page explains one error: what it means, why it happens, a code example that triggers it, and how to fix it — all in both English and Spanish. Seed with ~13 Python + JavaScript errors.

## Boundaries & Constraints

**Always:**
- Error name (`en.name` / `es.name`) must match the exact casing used in runtime output (e.g. `KeyError`, `TypeError`).
- Code snippets are always in their native programming language — never translated.
- No em dashes in any user-facing text (CLAUDE.md rule).
- Each new public page must be added to `PUBLIC_FOOTER_PATHS` / `PUBLIC_FOOTER_PREFIXES` in `providers.tsx`.
- Both `/errores` and `/errors` index routes must be in `PUBLIC_FOOTER_PATHS`.
- Follow the blog article CLAUDE.md checklist (sitemap, providers, footer, i18n) for every new route.

**Ask First:**
- If a third programming language (e.g. Java, Ruby) needs its own error slug (same name, different language), halt and confirm slug strategy before creating.

**Never:**
- Do not add navigation links to the main nav yet — this is a standalone section for now.
- Do not add a `language` filter UI to the index page in this first version.
- Do not reuse the glosario `TERMS` data for this section.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Valid slug, ES locale | `/errores/keyerror` with `lang=es` | Renders full ES page for KeyError | — |
| Valid slug, EN locale | `/errors/keyerror` with `lang=en` | Renders full EN page for KeyError | — |
| Unknown slug | `/errores/foobar` | Next.js 404 | `notFound()` in `page.tsx` |
| Index, ES | `/errores` | Lists all errors, ES labels | — |
| Index, EN | `/errors` | Lists all errors, EN labels | — |

</frozen-after-approval>

## Code Map

- `frontend/app/errores/errors.ts` — data file: `CodingError` interface + `ERRORS` array (~13 entries)
- `frontend/components/errores/ErrorContent.tsx` — shared "use client" component; renders all sections; used by both `/errores/[slug]` and `/errors/[slug]`
- `frontend/components/errores/ErrorsIndexContent.tsx` — shared "use client" index component; used by both `/errores` and `/errors`
- `frontend/app/errores/page.tsx` — ES index shell with ES metadata
- `frontend/app/errores/[slug]/page.tsx` — ES term shell: `generateStaticParams`, `generateMetadata` (ES), renders `ErrorContent`
- `frontend/app/errors/page.tsx` — EN index shell with EN metadata
- `frontend/app/errors/[slug]/page.tsx` — EN term shell: `generateStaticParams`, `generateMetadata` (EN), renders `ErrorContent`
- `frontend/app/sitemap.ts` — add `/errores`, `/errors`, and per-slug entries
- `frontend/app/providers.tsx` — add to `PUBLIC_FOOTER_PATHS` and `PUBLIC_FOOTER_PREFIXES`

## Tasks & Acceptance

**Execution:**

- [ ] `frontend/app/errores/errors.ts` — create `CodingError` interface and `ERRORS` array seeded with 13 errors: `keyerror`, `typeerror`, `indexerror`, `attributeerror`, `nameerror`, `valueerror`, `syntaxerror`, `indentationerror`, `importerror`, `zerodivisionerror` (Python); `referenceerror`, `rangeerror`, `null-is-not-an-object` (JS). `typeerror` and `syntaxerror` have `language: "both"` with two examples each.
- [ ] `frontend/components/errores/ErrorContent.tsx` — create "use client" component rendering: back link → error name h1 → definition (lang-switched) → causes list → trigger code block with output → fix explanation + fixed code block → related errors pills → `BlogCTA`. Use `useLang()`. Show `programmingLanguage` badge on each code block.
- [ ] `frontend/components/errores/ErrorsIndexContent.tsx` — create "use client" index component: header → grid of error cards (name, short definition, language badge), linking to the locale-appropriate route (`/errores/[slug]` for ES, `/errors/[slug]` for EN). Include `Header`, `Footer`.
- [ ] `frontend/app/errores/page.tsx` — ES index shell: `metadata` with ES title/description, renders `ErrorsIndexContent`
- [ ] `frontend/app/errores/[slug]/page.tsx` — ES term shell: `generateStaticParams` from `ERRORS`, `generateMetadata` with ES `¿Qué significa [name]?` title pattern and JSON-LD `Article` + `BreadcrumbList` schemas, `notFound()` for unknown slug, renders `ErrorContent`
- [ ] `frontend/app/errors/page.tsx` — EN index shell: `metadata` with EN title/description, renders `ErrorsIndexContent`
- [ ] `frontend/app/errors/[slug]/page.tsx` — EN term shell: same as ES shell but EN metadata (`What is a [name]?` title pattern)
- [ ] `frontend/app/sitemap.ts` — import `ERRORS`, add entries: `/errores` (0.8), `/errors` (0.8), `ERRORS.map` for both `/errores/[slug]` and `/errors/[slug]` (0.7, monthly)
- [ ] `frontend/app/providers.tsx` — add `"/errores"` and `"/errors"` to `PUBLIC_FOOTER_PATHS`; add `"/errores/"` and `"/errors/"` to `PUBLIC_FOOTER_PREFIXES`

**Acceptance Criteria:**

- Given the app is running, when a user visits `/errores/keyerror`, then the page renders in Spanish with the KeyError definition, causes, Python code example, and fix.
- Given the app is running, when a user visits `/errors/keyerror`, then the page renders in English with the same structure.
- Given `lang=es`, when `ErrorsIndexContent` renders, then all error cards link to `/errores/[slug]`.
- Given `lang=en`, when `ErrorsIndexContent` renders, then all error cards link to `/errors/[slug]`.
- Given an unknown slug like `/errores/foobar`, when the page loads, then Next.js returns a 404.
- Given an authenticated user, when visiting `/errores/keyerror`, then only one footer is visible (no double-footer).
- Given the sitemap is generated, then all 13×2 slug pages plus both index pages appear.

## Design Notes

**`CodingError` interface:**
```typescript
interface ErrorExample {
  programmingLanguage: "python" | "javascript";
  triggerCode: string;   // code that causes the error
  output: string;        // the error message in the terminal
  fixCode: string;       // corrected version of the code
}
interface CodingError {
  slug: string;
  language: "python" | "javascript" | "both";
  related: string[];
  examples: ErrorExample[];
  en: { name: string; definition: string; causes: string[]; fix: string; };
  es: { name: string; definition: string; causes: string[]; fix: string; };
}
```

**Locale routing:** Both `/errores/[slug]` and `/errors/[slug]` import the same `ErrorContent` component. The component reads `useLang()` to switch content language. The ES shell passes no extra prop; the EN shell also passes none — locale comes from the cookie/header as with every other page.

**Code block rendering:** Use a `<pre><code>` block styled with `bg-neutral-900 text-green-300` (terminal-style for output) and `bg-neutral-50 border` (neutral for source). No syntax highlighting library needed for v1.

## Spec Change Log

## Verification

**Commands:**
- `npm run type-check` -- expected: no errors
- `npm run lint` -- expected: no warnings

**Manual checks:**
- `/errores/keyerror` renders all sections with ES text
- `/errors/keyerror` renders all sections with EN text
- `/errores/foobar` returns 404
- Authenticated user on `/errores/keyerror` sees exactly one footer

## Suggested Review Order

**Data contract**

- `CodingError` interface + `ERRORS` array; all downstream rendering derives from this shape.
  [`errors.ts:1`](../../frontend/app/errores/errors.ts#L1)

- First entry (keyerror) is the golden example; check field consistency across all 13 errors.
  [`errors.ts:28`](../../frontend/app/errores/errors.ts#L28)

**Shared rendering**

- Single component used by both `/errores/[slug]` and `/errors/[slug]`; locale switching via `useLang()`.
  [`ErrorContent.tsx:22`](../../frontend/components/errores/ErrorContent.tsx#L22)

- Related errors section; graceful label fallback when a slug is not in ERRORS.
  [`ErrorContent.tsx:122`](../../frontend/components/errores/ErrorContent.tsx#L122)

- Index component; verify locale-aware card links (`/errores/slug` vs `/errors/slug`).
  [`ErrorsIndexContent.tsx:1`](../../frontend/components/errores/ErrorsIndexContent.tsx#L1)

**Route shells**

- ES slug shell: `generateStaticParams`, `generateMetadata` with `¿Qué significa...?` title, JSON-LD.
  [`errores/[slug]/page.tsx:1`](../../frontend/app/errores/[slug]/page.tsx#L1)

- EN slug shell: mirrors ES shell with `What is a...?` title and EN canonical URL.
  [`errors/[slug]/page.tsx:1`](../../frontend/app/errors/[slug]/page.tsx#L1)

- ES and EN index metadata shells (static `metadata` export only).
  [`errores/page.tsx:1`](../../frontend/app/errores/page.tsx#L1)

**Peripherals**

- Sitemap: verify `/errores`, `/errors`, and all 26 per-slug entries appear.
  [`sitemap.ts:1`](../../frontend/app/sitemap.ts#L1)

- Providers: verify `/errores` and `/errors` in `PUBLIC_FOOTER_PATHS`; prefixes updated.
  [`providers.tsx:1`](../../frontend/app/providers.tsx#L1)
