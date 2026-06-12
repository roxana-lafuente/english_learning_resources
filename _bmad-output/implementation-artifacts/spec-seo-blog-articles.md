---
title: 'Three new SEO blog articles'
type: 'feature'
created: '2026-06-11'
status: 'in-progress'
baseline_commit: 'eae445df439ddda5022647f9c2656303f6fdbc70'
context: []
---

<frozen-after-approval>

## Intent

**Problem:** The blog has no article targeting "english for developers" (high-intent pillar keyword with no matching page), "codigos en ingles" (Spanish-speaker query with impressions but no matching content), or a practical career angle on CEFR distinct from the existing /cefr explainer.

**Approach:** Add three bilingual blog articles at `/english-for-developers`, `/codigos-en-ingles`, and `/cefr-for-developers`, following the exact existing article pattern (page.tsx + Content component). Add all three to the blog index and sitemap.

## Boundaries & Constraints

**Always:**
- Follow the exact file structure of existing articles: `page.tsx` (metadata + BreadcrumbList + Article schema) + `{Slug}Content.tsx` (`"use client"`, `content = { en: {…}, es: {…} }`, `useLang()`, `BlogAuthor`, `BlogCTA`, `Header`, `Footer`)
- No em dashes in any user-facing text
- Article dates are fixed: `english-for-developers` = 2026-06-09, `codigos-en-ingles` = 2026-06-10, `cefr-for-developers` = 2026-06-11
- Meta descriptions must be 140-160 characters
- `/cefr-for-developers` must be clearly distinct from `/cefr`: focus on career requirements and level progression, not level definitions (link to /cefr for those)

**Ask First:**
- If article content needs external data or API calls (it should not — all content is static)

**Never:**
- Add interactive exercises
- Change URL slugs of existing pages
- Add individual article links to the footer (footer links to /blog only)

</frozen-after-approval>

## Code Map

- `frontend/app/blog/BlogContent.tsx:12-90` -- POSTS array; add 3 new entries
- `frontend/lib/i18n.tsx:199-244` -- `en.blog` keys; add title+description for each new article
- `frontend/lib/i18n.tsx:923-968` -- `es.blog` keys; add title+description for each new article
- `frontend/app/sitemap.ts:80-136` -- paths array; add 3 new slugs
- `frontend/app/coding-interviews/page.tsx` + `CodingInterviewsContent.tsx` -- reference pattern for new files
- `frontend/components/blog/BlogCTA.tsx` -- existing CTA component; import in each new Content file
- `frontend/components/blog/BlogAuthor.tsx` -- existing author component; import in each new Content file

## Tasks & Acceptance

**Execution:**

- [x] `frontend/lib/i18n.tsx` -- Add `englishForDevelopersTitle` / `englishForDevelopersDescription`, `codigosEnInglesTitle` / `codigosEnInglesDescription`, `cefrForDevelopersTitle` / `cefrForDevelopersDescription` to both `en.blog` and `es.blog` sections -- blog index reads from `T.blog.*`

- [x] `frontend/app/english-for-developers/page.tsx` -- Create: metadata title `"English for Developers: How to Practice the English You Use at Work"`, description 140-160 chars, BreadcrumbList + Article schemas, `datePublished: "2026-06-09"`, `dateModified: "2026-06-09"` -- mirrors coding-interviews/page.tsx pattern

- [x] `frontend/app/english-for-developers/EnglishForDevelopersContent.tsx` -- Create bilingual content with sections: (1) why developer English differs from general English, (2) the 5 key work situations (standup, code review, 1:1, incident, technical docs), (3) how context-based practice works, (4) where to start: internal links to `/a1`, `/scrum`, `/coding-acronyms`, `/cefr`, `/coding-interviews` -- pillar page linking to all major topics

- [x] `frontend/app/codigos-en-ingles/page.tsx` -- Create: metadata title `"Coding Terms in English: The Developer's Spanish-to-English Glossary"`, description 140-160 chars, schemas, `datePublished: "2026-06-10"` -- targets "codigos en ingles" search query

- [x] `frontend/app/codigos-en-ingles/CodigosEnInglesContent.tsx` -- Create bilingual content: glossary of 15-20 common dev terms (PR, WIP, LGTM, deploy, staging, hotfix, standup, sprint, backlog, merge, rebase, fork, commit, branch, issue, release, CI/CD) each with English term, Spanish meaning, and a one-sentence usage example. Internal links to `/coding-acronyms`, `/scrum`, `/a1` -- serves Spanish speakers looking up tech terms in English

- [x] `frontend/app/cefr-for-developers/page.tsx` -- Create: metadata title `"CEFR for Developers: Which English Level Do You Need for Your Tech Career?"`, description 140-160 chars, schemas, `datePublished: "2026-06-11"` -- career-angle complement to /cefr

- [x] `frontend/app/cefr-for-developers/CefrForDevelopersContent.tsx` -- Create bilingual content with sections: (1) quick CEFR summary linking to /cefr for full level definitions, (2) level requirements by career situation (remote role at local company, international team, FAANG/Big Tech, open source, conference talks), (3) how to find your current level (link to `/english-for-developers-level-test`), (4) how to improve from A1 (link to `/a1`) -- career-focused; does not redefine the levels

- [x] `frontend/app/blog/BlogContent.tsx` -- Add 3 entries to POSTS: `{ slug: "/english-for-developers", title: T.blog.englishForDevelopersTitle, description: T.blog.englishForDevelopersDescription, tag: T.blog.tagGuide, date: "2026-06-09" }` and analogues for the other two articles -- keeps blog index in sync with new content

- [x] `frontend/app/sitemap.ts` -- Add `["/english-for-developers", "monthly", 0.8]`, `["/codigos-en-ingles", "monthly", 0.8]`, `["/cefr-for-developers", "monthly", 0.8]` to the paths array -- signals new URLs to Google crawler

**Acceptance Criteria:**

- Given a user visits `/en/english-for-developers`, the tab title is "English for Developers: How to Practice the English You Use at Work | Lingua-e" and the page has at least 4 sections with internal links to `/a1` and `/scrum`
- Given a user visits `/es/codigos-en-ingles`, the page renders Spanish headings and the glossary shows Spanish meanings for dev terms
- Given a user visits `/en/cefr-for-developers`, the H1 contains "CEFR for Developers" and the page does not duplicate the level-definition content from /cefr
- Given the blog index loads at `/en/blog`, all 3 new articles appear and the list is sorted newest-first
- Given `npm run lint && npm run type-check` runs, both pass with no errors

## Spec Change Log

## Verification

**Commands:**
- `cd frontend && npm run lint` -- expected: no errors
- `cd frontend && npm run type-check` -- expected: no type errors
