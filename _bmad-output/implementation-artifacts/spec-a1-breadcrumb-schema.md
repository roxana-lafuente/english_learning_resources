---
title: 'Add BreadcrumbList schema to A1 topic and lesson pages'
type: 'chore'
created: '2026-06-15'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** A1 topic and lesson pages lacked BreadcrumbList structured data, missing a rich-result opportunity for deep hierarchy pages in Google Search.

**Approach:** Add a `BreadcrumbList` JSON-LD script block to both dynamic page files. Lesson pages get a 4-level trail; topic pages get a 3-level trail and gain their first structured data block.

## Suggested Review Order

- Lesson page: breadcrumb added before existing LearningResource schema
  [`[lessonSlug]/page.tsx:191`](../../frontend/app/a1/[topicSlug]/[lessonSlug]/page.tsx#L191)

- Topic page: SITE_URL const added, breadcrumb block added before Header
  [`[topicSlug]/page.tsx:19`](../../frontend/app/a1/[topicSlug]/page.tsx#L19)
