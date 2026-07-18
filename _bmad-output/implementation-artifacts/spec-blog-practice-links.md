---
title: 'Practice section on blog articles linking to A1/A2 topic pages'
type: 'feature'
created: '2026-07-18'
status: 'done'
baseline_commit: '5a47d46545a3daf704106d3447b2d05e5c18028b'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Blog articles about scrum, standup, and developer English have zero links to the free A1/A2 exercise pages that practise exactly those topics, breaking the topic-cluster signal and leaving organic traffic with no onward path into the product.

**Approach:** Add a shared `PracticeLinksSection` component that renders a "Practice this in exercises" block (bilingual, matching the existing "Related articles" style), then inject it with hardcoded links into the 5 blog articles whose topics have matching A1/A2 exercise pages.

## Boundaries & Constraints

**Always:**
- Section appears immediately before `<BlogCTA />` in each article, after the "Related articles" block.
- Links use plain slugs `/a1/[topic]` and `/a2/[topic]` — no locale prefix; middleware resolves locale via cookie, matching the existing related-links pattern in these files.
- Both `en` and `es` i18n keys must be added; section heading and subtitle come from `T.blog.*`.
- Only articles with confirmed matching topic slugs receive the section (5 articles listed below).

**Ask First:**
- If a topic slug doesn't resolve to a working page (404) during verification.

**Never:**
- Do not add the section to articles with no matching A1/A2 topic.
- Do not change the related-articles section, `BlogCTA`, or `BlogAuthor` components.
- Do not add per-article bilingual link labels to the `content` object — keep labels as plain English strings in the component props (topic names are CEFR labels, language-neutral).

</frozen-after-approval>

## Code Map

- `frontend/components/blog/PracticeLinksSection.tsx` — new shared component; renders heading + subtitle + grid of topic cards
- `frontend/lib/i18n.tsx:blog` — add `practiceTitle` + `practiceSubtitle` to `en.blog` and `es.blog`
- `frontend/app/scrum/ScrumContent.tsx:459` — inject before `<BlogCTA />` (after related-articles div)
- `frontend/app/ingles-para-el-standup/InglesParaElStandupContent.tsx` — inject before `<BlogCTA />`
- `frontend/app/standup-phrases/StandupPhrasesContent.tsx` — inject before `<BlogCTA />`
- `frontend/app/talking-about-code/TalkingAboutCodeContent.tsx` — inject before `<BlogCTA />`
- `frontend/app/one-on-one-en-ingles/OneOnOneEnInglesContent.tsx` — inject before `<BlogCTA />`

## Tasks & Acceptance

**Execution:**
- [x] `frontend/lib/i18n.tsx` — Add to `en.blog`: `practiceTitle: "Practice this in exercises"`, `practiceSubtitle: "Try these free exercises to practise what you just read:"`. Add to `es.blog`: `practiceTitle: "Practica esto en ejercicios"`, `practiceSubtitle: "Prueba estos ejercicios gratuitos para practicar lo que acabas de leer:"`.
- [x] `frontend/components/blog/PracticeLinksSection.tsx` — Create component. Props: `links: { level: "A1" | "A2"; topicTitle: string; href: string }[]`. Uses `useT()` for heading/subtitle. Renders a `border-t border-neutral-200 pt-12 mb-16` section matching the existing related-articles style: `text-[20px] font-bold` heading, subtitle paragraph, then a `grid grid-cols-1 sm:grid-cols-2 gap-4` of link cards. Each card: orange level badge (`text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)]`), topic title, hover border effect — matching the related-articles card style.
- [x] `frontend/app/scrum/ScrumContent.tsx` — Import and add `<PracticeLinksSection>` before `<BlogCTA />`. Links: `[{level:"A1",topicTitle:"Daily Standup",href:"/a1/daily-standup"},{level:"A2",topicTitle:"Daily Standup",href:"/a2/daily-standup"},{level:"A1",topicTitle:"Sprint Review",href:"/a1/sprint-review"},{level:"A2",topicTitle:"Sprint Review",href:"/a2/sprint-review"},{level:"A2",topicTitle:"Sprint Planning",href:"/a2/sprint-planning"},{level:"A2",topicTitle:"Sprint Retrospective",href:"/a2/sprint-retrospective"}]`.
- [x] `frontend/app/ingles-para-el-standup/InglesParaElStandupContent.tsx` — Import and add `<PracticeLinksSection>` before `<BlogCTA />`. Links: `[{level:"A1",topicTitle:"Daily Standup",href:"/a1/daily-standup"},{level:"A2",topicTitle:"Daily Standup",href:"/a2/daily-standup"}]`.
- [x] `frontend/app/standup-phrases/StandupPhrasesContent.tsx` — Import and add `<PracticeLinksSection>` before `<BlogCTA />`. Links: `[{level:"A1",topicTitle:"Daily Standup",href:"/a1/daily-standup"},{level:"A2",topicTitle:"Daily Standup",href:"/a2/daily-standup"}]`.
- [x] `frontend/app/talking-about-code/TalkingAboutCodeContent.tsx` — Import and add `<PracticeLinksSection>` before `<BlogCTA />`. Links: `[{level:"A1",topicTitle:"Talking about Code",href:"/a1/talking-about-code"},{level:"A2",topicTitle:"Talking about Code",href:"/a2/talking-about-code"}]`.
- [x] `frontend/app/one-on-one-en-ingles/OneOnOneEnInglesContent.tsx` — Import and add `<PracticeLinksSection>` before `<BlogCTA />`. Links: `[{level:"A1",topicTitle:"Talking about Your Work",href:"/a1/talking-about-your-work"},{level:"A2",topicTitle:"Talking about Your Work",href:"/a2/talking-about-your-work"}]`.

**Acceptance Criteria:**
- Given any of the 5 articles, when an anonymous user visits the page, then a "Practice this in exercises" section appears before the `<BlogCTA />` with at least one link.
- Given a user on the Spanish locale, when they view any of the 5 articles, then the section heading and subtitle render in Spanish.
- Given a user clicks a practice link, when the link resolves, then the target A1 or A2 topic page returns 200.

## Design Notes

Card style to match existing related-articles grid in `ScrumContent.tsx`:

```tsx
<Link href={link.href} className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
  <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">{link.level} · Free</p>
  <p className="text-[15px] font-semibold text-neutral-900">{link.topicTitle}</p>
</Link>
```

## Verification

**Commands:**
- `cd frontend && npx tsc --noEmit` — expected: no type errors
- `cd frontend && npm run lint` — expected: no lint errors

**Manual checks:**
- Visit `/scrum` → verify "Practice this in exercises" section appears between related-articles and the orange CTA block, with 6 links.
- Visit `/ingles-para-el-standup` in Spanish locale → verify heading shows "Practica esto en ejercicios".
- Click `/a1/daily-standup` link → verify 200 (not 404).

## Suggested Review Order

**Component design**

- New shared component: heading + subtitle from i18n, 2-col card grid.
  [`PracticeLinksSection.tsx:1`](../../frontend/components/blog/PracticeLinksSection.tsx#L1)

**i18n**

- Two new keys in `en.blog` and `es.blog` blocks; `useT()` binds them.
  [`i18n.tsx:310`](../../frontend/lib/i18n.tsx#L310)

**Injection points**

- Scrum: 6 links (standup A1/A2, sprint-review A1/A2, planning A2, retrospective A2).
  [`ScrumContent.tsx:474`](../../frontend/app/scrum/ScrumContent.tsx#L474)

- Standup articles: 2 links each (daily-standup A1 + A2).
  [`InglesParaElStandupContent.tsx:913`](../../frontend/app/ingles-para-el-standup/InglesParaElStandupContent.tsx#L913)

- Standup phrases: same 2 links.
  [`StandupPhrasesContent.tsx:838`](../../frontend/app/standup-phrases/StandupPhrasesContent.tsx#L838)

- Talking about code: 2 links (A1 + A2).
  [`TalkingAboutCodeContent.tsx:419`](../../frontend/app/talking-about-code/TalkingAboutCodeContent.tsx#L419)

- 1-on-1: 2 links to talking-about-your-work A1 + A2.
  [`OneOnOneEnInglesContent.tsx:748`](../../frontend/app/one-on-one-en-ingles/OneOnOneEnInglesContent.tsx#L748)
