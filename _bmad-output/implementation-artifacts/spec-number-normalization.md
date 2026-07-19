---
title: 'Number normalization in typed-answer validators'
type: 'bugfix'
created: '2026-07-19'
status: 'done'
route: 'one-shot'
---

## Intent

**Problem:** Learners who type "3" when the audio says "three" (or vice versa) are marked wrong, because `_validate_listen_and_type`, `_validate_fill_gap`, and `_validate_listen_and_fill_gap` do exact string comparison after lowercasing and punctuation stripping — digit ↔ word equivalence is never checked.

**Approach:** Add `_normalise_numbers(text)` that maps digit strings 0-20 to their English word form. Apply it symmetrically inside `_normalise` and `_word_list` so every affected validator inherits the fix without per-validator changes. Scope is limited to 0-20 to avoid false positives on version numbers, ports, and status codes.

## Suggested Review Order

1. [_normalise_numbers + updated _normalise + _word_list](../../backend/app/services/exercise.py) — new helper and two one-line call-site additions
2. [New tests: TestListenAndType](../../backend/tests/test_exercise_service.py) — digit↔word, zero, and beyond-20 boundary cases
3. [New tests: TestFillGap + TestListenAndFillGap](../../backend/tests/test_exercise_service.py) — same coverage for gap validators
