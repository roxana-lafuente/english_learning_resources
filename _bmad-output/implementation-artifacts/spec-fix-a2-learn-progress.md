---
title: 'Fix A2 progress tracking in authenticated learn flow'
type: 'bugfix'
created: '2026-07-19'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** Topic cards on the `/learn` page stripped the CEFR level suffix from topic slugs before building the `href` (`daily-standup-a2` → `daily-standup`), so both A1 and A2 topic cards generated the same URL. The backend's `find_topic_by_slug` resolves ambiguous display slugs by trying `-a1` before `-a2`, meaning A2 topic cards silently loaded A1 content. Users solving A2 exercises were actually solving A1 exercises, so A2 card progress and level progress never updated.

**Approach:** Remove the `.replace(/-[abc][12]$/, "")` calls so topic card links use the full DB slug (`/learn/daily-standup-a2`). Also update the lesson-page slug-cleanup redirect to only strip the full topic-slug prefix from lesson slugs (not the level suffix from the topic slug, which is now load-bearing).

## Suggested Review Order

1. [TopicCard href — one-line fix](../../frontend/app/learn/LearnContent.tsx) — remove level-suffix strip; A2 cards now link to `/learn/daily-standup-a2`
2. [Lesson card href in topic page](../../frontend/app/learn/%5BtopicSlug%5D/page.tsx) — same strip removed from lesson-card links
3. [Slug-cleanup redirect in lesson page](../../frontend/app/learn/%5BtopicSlug%5D/lessons/%5BlessonSlug%5D/page.tsx) — now only strips `{topicSlug}-` prefix from lesson slug; no longer strips level suffix from topic slug
