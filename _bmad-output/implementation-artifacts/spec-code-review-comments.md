---
title: "Blog article: Code Review Comments in English"
type: feature
created: "2026-06-13"
status: done
route: one-shot
---

# Blog article: Code Review Comments in English

## Intent

**Problem:** Spanish-speaking developers working in international teams often write code review comments that sound unintentionally blunt or confusing in English because they do not know the distinction between imperative commands and collaborative suggestion forms.

**Approach:** Create a bilingual (EN/ES) blog article at `/code-review-comments` following the existing Lingua-e article pattern. The article covers: orders vs suggestions, must-have vs nice-to-have severity labels, blocking vs non-blocking, when to request a separate PR, a real personal story about 30 comments on a senior colleague's PR, and a phrase library for responding to reviews. Wire into blog index, sitemap, and i18n translations.

## Suggested Review Order

1. [page.tsx](../../frontend/app/code-review-comments/page.tsx) — metadata, JSON-LD schemas, page shell
2. [CodeReviewCommentsContent.tsx](../../frontend/app/code-review-comments/CodeReviewCommentsContent.tsx) — full bilingual content object and rendered sections
3. [i18n.tsx](../../frontend/lib/i18n.tsx) — `codeReviewCommentsTitle` / `codeReviewCommentsDescription` in EN + ES
4. [BlogContent.tsx](../../frontend/app/blog/BlogContent.tsx) — new POSTS entry for `/code-review-comments`
5. [sitemap.ts](../../frontend/app/sitemap.ts) — new sitemap entry + updated `lastModified`
