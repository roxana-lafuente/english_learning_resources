---
title: 'Blog article: /ingles-tecnico-para-programadores'
type: 'feature'
created: '2026-07-16'
status: 'done'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** GSC shows "ingles tecnico para programadores" with 7 impressions and 0 clicks over 16 months — our top untargeted Spanish-language query. The existing `/ingles-para-programadores` is a general workflow guide; no page targets the specific "technical vocabulary" intent (reading error messages, API docs, code comments, naming conventions).

**Approach:** Add a bilingual blog article at `/ingles-tecnico-para-programadores` following the exact existing article pattern (page.tsx + Content component), focused on practical technical English vocabulary that Spanish-speaking developers encounter daily in code. Add it to the blog index, sitemap, and PUBLIC_FOOTER_PATHS.

## Boundaries & Constraints

**Always:**
- Follow the exact file pattern of existing articles: `page.tsx` (metadata + JSON-LD Article + BreadcrumbList schemas) + `InglesTecnicoProgramadoresContent.tsx` (`"use client"`, bilingual `content` object with `en` + `es`, `useLang()`, `BlogAuthor`, `BlogCTA`, `Header`, `Footer`)
- Article date: 2026-07-16
- Meta description: 140-160 characters
- No em dashes in any user-facing text
- `options.examples[].sentence` always in English — never translated
- The article must be clearly distinct from `/ingles-para-programadores` (general workflow guide): this one focuses exclusively on vocabulary and reading comprehension in technical contexts
- Add route to `PUBLIC_FOOTER_PATHS` in `frontend/app/providers.tsx` immediately to prevent double-footer bug

**Ask First:**
- If article structure or content angle needs to change materially from the brief below

**Never:**
- Duplicate content from `/ingles-para-programadores` (daily standups, meetings, PRs, emails, interviews — those live there)
- Use generic English-learning advice; every example must come from real code, docs, or error messages

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Unauthenticated visitor | GET /ingles-tecnico-para-programadores | Full article renders, Header + Footer visible, no auth redirect | N/A |
| Language toggle | User switches lang | All article content switches between `en` and `es` via `useLang()` | N/A |
| Blog listing | /blog loaded | Article card appears with correct title + description from i18n | N/A |

</frozen-after-approval>

## Code Map

- `frontend/app/ingles-tecnico-para-programadores/page.tsx` — new route: SEO metadata + Article + BreadcrumbList JSON-LD
- `frontend/app/ingles-tecnico-para-programadores/InglesTecnicoProgramadoresContent.tsx` — bilingual article body
- `frontend/lib/i18n.tsx` — add `ingles tecnicoProgramadoresTitle` + `inglesTenicoProgramadoresDescription` in both `en.blog` and `es.blog`
- `frontend/app/blog/BlogContent.tsx` — add entry to `POSTS` array
- `frontend/app/sitemap.ts` — add `["/ingles-tecnico-para-programadores", "monthly", 0.8]`
- `frontend/app/providers.tsx` — add `"/ingles-tecnico-para-programadores"` to `PUBLIC_FOOTER_PATHS`

## Tasks & Acceptance

**Execution:**
- [ ] `frontend/app/ingles-tecnico-para-programadores/page.tsx` -- CREATE -- page shell with metadata (`title`, `description`, `openGraph`, `twitter`, `alternates.canonical`) and JSON-LD schemas (Article + BreadcrumbList)
- [ ] `frontend/app/ingles-tecnico-para-programadores/InglesTecnicoProgramadoresContent.tsx` -- CREATE -- bilingual article covering: (1) error messages in English — how to read and search them, (2) API documentation vocabulary — common patterns like `deprecated`, `returns`, `throws`, `nullable`, (3) code comment conventions — `TODO`, `FIXME`, `HACK`, `NOTE` and what devs expect them to mean, (4) naming conventions in English — camelCase vs snake_case, why English-named variables/functions matter in open-source, (5) technical jargon glossary — 15–20 high-frequency terms (`legacy`, `edge case`, `race condition`, `footgun`, `idempotent`, `backfill`) with Spanish translation + example sentence in English
- [ ] `frontend/lib/i18n.tsx` -- EDIT -- add `inglesTenicoProgramadoresTitle` and `inglesTenicoProgramadoresDescription` keys in both `en.blog` and `es.blog` blocks
- [ ] `frontend/app/blog/BlogContent.tsx` -- EDIT -- append entry to `POSTS` array: `{ slug: "/ingles-tecnico-para-programadores", title: T.blog.inglesTenicoProgramadoresTitle, description: T.blog.inglesTenicoProgramadoresDescription, tag: "vocabulary", date: "2026-07-16" }`
- [ ] `frontend/app/sitemap.ts` -- EDIT -- add `["/ingles-tecnico-para-programadores", "monthly", 0.8]`
- [ ] `frontend/app/providers.tsx` -- EDIT -- add `"/ingles-tecnico-para-programadores"` to `PUBLIC_FOOTER_PATHS`

**Acceptance Criteria:**
- Given an unauthenticated user, when visiting `/ingles-tecnico-para-programadores`, then the full article renders with Header and Footer — no login redirect, no double footer
- Given any visitor, when toggling language, then all article text switches between English and Spanish
- Given the `/blog` page, when rendered, then the new article card appears with correct title and description
- Given `view-source` on the article page, then `<script type="application/ld+json">` includes both an Article schema and a BreadcrumbList schema
- Given `curl https://lingua-e.com/sitemap.xml`, then `/ingles-tecnico-para-programadores` appears in the output

## Spec Change Log

## Design Notes

The article's tone is practical, not academic. Every section should have at least one real-world example a developer has actually seen (e.g., a Node.js or Python error message, a GitHub README snippet, a JSDoc comment). The bilingual structure mirrors `/ingles-para-programadores`: Spanish subtitle under each English heading, body prose in the active language.

The glossary section (15-20 terms) is the article's anchor — it is what people bookmark and share. Terms to include: `legacy`, `edge case`, `race condition`, `footgun`, `idempotent`, `backfill`, `shim`, `bikeshedding`, `yak shaving`, `rubber duck debugging`, `DRY`, `YAGNI`, `KISS`, `tech debt`, `greenfield`, `brownfield`.

## Verification

**Commands:**
- `npm run build` -- expected: no TypeScript errors, no missing i18n key warnings
- `npm run lint` -- expected: exit 0

**Manual checks (if no CLI):**
- Visit `/ingles-tecnico-para-programadores` as logged-out user: single footer visible, article content loads
- Visit `/blog`: new card appears
- Toggle language: all text switches

## Suggested Review Order

**Article content**

- Entry point: bilingual article body with 5 sections + 16-term glossary
  [`InglesTecnicoProgramadoresContent.tsx:1`](../../frontend/app/ingles-tecnico-para-programadores/InglesTecnicoProgramadoresContent.tsx#L1)

- Page shell: metadata, canonical URL, Article + BreadcrumbList JSON-LD
  [`page.tsx:1`](../../frontend/app/ingles-tecnico-para-programadores/page.tsx#L1)

**Integration wiring**

- Blog listing keys added in both `en` and `es` locales
  [`i18n.tsx:298`](../../frontend/lib/i18n.tsx#L298)

- New post appended to POSTS array; sorted by date descending
  [`BlogContent.tsx:217`](../../frontend/app/blog/BlogContent.tsx#L217)

- Sitemap entry added with `monthly` / `0.8` priority
  [`sitemap.ts:119`](../../frontend/app/sitemap.ts#L119)

- Route added to PUBLIC_FOOTER_PATHS to prevent double-footer for auth users
  [`providers.tsx:41`](../../frontend/app/providers.tsx#L41)

**Internal linking**

- Cross-link added to related articles section in the companion guide
  [`InglesProgramadoresContent.tsx:360`](../../frontend/app/ingles-para-programadores/InglesProgramadoresContent.tsx#L360)
