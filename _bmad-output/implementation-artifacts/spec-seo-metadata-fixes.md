---
title: 'SEO metadata fixes for existing pages'
type: 'chore'
created: '2026-06-11'
status: 'done'
context: []
---

<frozen-after-approval>

## Intent

**Problem:** Key pages have generic or short titles and descriptions that fail to target the keywords where the site is already ranking. The brand query "lingua e" sits at position 5.3 with 0% CTR over 15 impressions — a direct signal the SERP snippet is not compelling. "Scrum english" is at position 20 and "cefr" at position 66 with 7 impressions, both undertitled. Missed clicks compound daily.

**Approach:** Update page titles, H1s, meta descriptions, and sitemap `lastModified` on five existing pages (homepage, /scrum, /cefr, /coding-acronyms, global layout default). No new routes, no backend changes, no URL renames.

## Boundaries & Constraints

**Always:**
- Page-level titles are the partial string fed into the `%s | Lingua-e` template in `layout.tsx`, except the homepage which overrides the full default title
- Descriptions must be 140–160 characters
- H1 must match or closely paraphrase the keyword focus of the page title
- No em dashes in any user-facing text — use colon or comma instead
- If a content file defines separate en/es locale strings, update only the English string (Search Console data is English-locale only)

**Ask First:**
- If the content title constant (`C.title`) is used in more than just the H1 (e.g. breadcrumb, OG, schema) — check before changing, to avoid silent regressions

**Never:**
- Change URL slugs or add redirects
- Touch robots.txt or noindex tags
- Modify A1 lesson page metadata (those have a separate formula-based system)

</frozen-after-approval>

## Code Map

- `frontend/app/layout.tsx:23-30` -- global default title + description; homepage inherits this default
- `frontend/app/page.tsx:15-23` -- homepage metadata export (overrides layout default)
- `frontend/app/scrum/page.tsx:4-8` -- scrum metadata export
- `frontend/app/scrum/ScrumContent.tsx:64` -- `C.title` constant, used as H1
- `frontend/app/cefr/page.tsx:4-7` -- CEFR metadata export
- `frontend/app/cefr/CefrContent.tsx:144` -- `C.title` constant, used as H1
- `frontend/app/coding-acronyms/page.tsx:4-7` -- coding-acronyms metadata export
- `frontend/app/coding-acronyms/CodingAcronymsContent.tsx:179` -- `C.title` constant, used as H1
- `frontend/app/sitemap.ts:11` -- `lastModified` hardcoded to `2026-05-22`

## Tasks & Acceptance

**Execution:**

- [ ] `frontend/app/layout.tsx` -- Update the `default` title to `"Lingua-e: Free English for Software Developers"` and the global default description to `"Interactive English lessons for software developers. Practice standups, code reviews, and technical conversations. Free, no sign-up required."` (143 chars) -- fallback description used by any page without its own

- [ ] `frontend/app/page.tsx` -- Update homepage title to `"Lingua-e: Free English for Software Developers"` and description to `"Interactive English lessons built for software developers. Practice standups, code reviews, and technical conversations. Free, no sign-up required."` (149 chars) -- "Free" and "no sign-up" are proven CTR drivers; directly targets the brand query "lingua e" at position 5.3 with 0% CTR

- [ ] `frontend/app/scrum/page.tsx` -- Update title to `"Scrum English: Vocabulary for Every Ceremony"` and description to `"The essential Scrum vocabulary in English: daily standup, sprint planning, sprint review, and retrospective. Phrases and examples for developers."` (143 chars) -- targets "scrum english" at position 20

- [ ] `frontend/app/scrum/ScrumContent.tsx` -- Update `C.title` at line ~64 to `"Scrum English: vocabulary for every ceremony"` -- H1 must match the keyword focus of the page title; check if `C.title` is used in schema or breadcrumb and keep those correct

- [ ] `frontend/app/cefr/page.tsx` -- Update title to `"What is CEFR? English Levels A1 to C2 for Developers"` and description to `"Understand CEFR English levels from A1 to C2. See what each level means for a developer, and how to test your English level for free."` (134 chars) -- targets "cefr" at position 65.6 with 7 impressions; question-format title matches informational intent

- [ ] `frontend/app/cefr/CefrContent.tsx` -- Update `C.title` at line ~144 to `"What is CEFR? English levels A1 to C2 for developers"` -- H1 match

- [ ] `frontend/app/coding-acronyms/page.tsx` -- Update title to `"Coding Acronyms in English: LGTM, WIP, PR and More"` and description to `"The most common coding acronyms used in software teams: LGTM, WIP, PR, AFK, and more. Meanings, usage examples, and context for Spanish-speaking developers."` (156 chars) -- targets Spanish queries "codigos en ingles" and "codigos en inglés" (4 combined impressions)

- [ ] `frontend/app/coding-acronyms/CodingAcronymsContent.tsx` -- Update `C.title` at line ~179 to `"Coding acronyms in English: LGTM, WIP, PR and more"` -- H1 match

- [ ] `frontend/app/sitemap.ts` -- Update `lastModified` to `new Date("2026-06-11T00:00:00.000Z")` -- signals freshness to Google crawler after metadata changes

**Acceptance Criteria:**

- Given a user visits `/en`, when the page loads, then the browser tab title is `"Lingua-e: Free English for Software Developers"` and the meta description contains "Free, no sign-up required"
- Given a user visits `/en/scrum`, when the page loads, then the tab title is `"Scrum English: Vocabulary for Every Ceremony | Lingua-e"` and the H1 contains "Scrum English"
- Given a user visits `/en/cefr`, when the page loads, then the tab title starts with "What is CEFR" and the H1 matches
- Given a user visits `/en/coding-acronyms`, when the page loads, then the title and H1 both contain "Coding acronyms in English"
- Given Google fetches `/sitemap.xml`, when parsed, then `<lastmod>` entries show `2026-06-11`
- Given `npm run lint && npm run type-check` runs, then both pass with no errors

## Spec Change Log

## Verification

**Commands:**
- `cd frontend && npm run lint` -- expected: no errors
- `cd frontend && npm run type-check` -- expected: no type errors

**Manual checks:**
- Visit each updated route in browser, verify tab title and H1 text
- Fetch `https://lingua-e.com/sitemap.xml` and verify `<lastmod>` date
