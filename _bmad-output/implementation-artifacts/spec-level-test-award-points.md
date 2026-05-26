---
title: 'Award points for correct answers in level test'
type: 'feature'
created: '2026-05-25'
status: 'done'
baseline_commit: 'd9e3f90e2ac38fc399af633ce0dfbf228536d8df'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Signed-in users who complete the level test receive no FL score points, even though every correct answer demonstrates real English ability.

**Approach:** Track correct answers by exercise level client-side during the test. Submit a `correct_per_level` map alongside the final result. The backend awards `count × _LEVEL_BASE[level]` points, reusing the same base-points table as regular exercises.

## Boundaries & Constraints

**Always:**
- Points are awarded only for correct answers (not skipped, not wrong).
- Points per answer follow `_LEVEL_BASE` from `scoring.py`: A1=5, A2=10, B1=15, B2=20, C1=25, C2=30.
- Points are awarded only when the user is signed in (`current_user` is not None).
- `correct_per_level` is optional in the request body; omitting it is valid (awards 0 points).
- Add `award_level_test_answers` to `scoring.py` — do not change `award_exercise`.

**Ask First:**
- None anticipated.

**Never:**
- Do not award points on incorrect or skipped answers.
- Do not change the regular lesson scoring path (`award_exercise`, `award_lesson`, `award_level_up`).
- Do not add per-answer HTTP calls during the test — batch everything into the existing `/result` call.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Signed-in, 3×A1 correct + 2×A2 correct | `POST /result {level, correct_per_level: {A1:3, A2:2}}` | `user.fl_score += 3×5 + 2×10 = 35` | N/A |
| Signed-in, 0 correct | `POST /result {level, correct_per_level: {}}` | `fl_score` unchanged | N/A |
| Not signed in | `POST /result {level, correct_per_level: {A1:5}}` | level saved (existing behaviour), no points, 204 | N/A |
| `correct_per_level` omitted | `POST /result {level}` | backward-compatible — treats as empty, awards 0 | N/A |

</frozen-after-approval>

## Code Map

- `backend/app/services/scoring.py` -- add `award_level_test_answers(user, correct_per_level, db)`; reuses `_LEVEL_BASE`
- `backend/app/api/v1/level_test.py` -- extend `LevelTestResultIn` with optional `correct_per_level`; call new scoring function
- `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- add `level` to `Exercise` interface; track correct-per-level state; include it in `saveResult` POST body
- `backend/tests/test_level_test.py` -- new or extended test file covering the scenarios in the I/O matrix

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/services/scoring.py` -- add `award_level_test_answers(user: User, correct_per_level: dict[CEFRLevel, int], db: Session) -> None` that does `user.fl_score += sum(_LEVEL_BASE.get(lvl, 5) * cnt for lvl, cnt in correct_per_level.items()); db.flush()` — keeps all points logic in one place
- [x] `backend/app/api/v1/level_test.py` -- add `correct_per_level: dict[CEFRLevel, int] = {}` field to `LevelTestResultIn`; in `save_level_test_result`, call `award_level_test_answers(current_user, body.correct_per_level, db)` before `db.commit()` when user is signed in
- [x] `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- add `level: string` to the `Exercise` interface; add `correctPerLevel` ref (`Record<string, number>`, init `{}`); in `handleAnswer`, when `wasCorrect && !isSkipped`, increment `correctPerLevel.current[exercise.level]`; pass `correct_per_level: correctPerLevel.current` in the `saveResult` JSON body
- [x] `backend/tests/test_level_test.py` -- add tests for: (a) signed-in user submitting `correct_per_level` receives correct `fl_score` delta, (b) not-signed-in request returns 204 and no DB row updated, (c) omitted `correct_per_level` is backward-compatible

**Acceptance Criteria:**
- Given a signed-in user with `fl_score=0`, when they answer 3 A1 questions and 2 A2 questions correctly in the level test and the result is submitted, then `fl_score` equals 35 (3×5 + 2×10).
- Given a signed-in user, when `correct_per_level` is omitted from the result POST, then `fl_score` is unchanged.
- Given an unauthenticated request to `POST /result`, then the response is 204 and no `fl_score` is modified.
- Given the level test frontend, when the user answers a question correctly, then the exercise's level (from the API response) is used to bucket the point credit.

## Spec Change Log

## Design Notes

The `Exercise` interface in `LevelTestContent.tsx` currently lacks a `level` field even though the API returns it (`LevelTestExerciseOut.level`). Adding it is a non-breaking read — the field is already present in the API response, just ignored by the frontend type.

`correct_per_level` uses the CEFRLevel enum on the backend (`{"A1": 3, "A2": 2}`). Pydantic will coerce string keys to the enum on deserialization.

## Suggested Review Order

**Scoring logic**

- New function: awards `count × _LEVEL_BASE[level]` using the shared base table.
  [`scoring.py:70`](../../backend/app/services/scoring.py#L70)

**API schema + validation**

- Extended request body with optional `correct_per_level`; non-negative validator guards against score subtraction.
  [`level_test.py:41`](../../backend/app/api/v1/level_test.py#L41)

- Call site: awards points only when user is signed in and map is non-empty.
  [`level_test.py:88`](../../backend/app/api/v1/level_test.py#L88)

**Frontend tracking**

- `Exercise` interface gains `level` field, sourced directly from API response.
  [`LevelTestContent.tsx:24`](../../frontend/app/english-for-developers-level-test/LevelTestContent.tsx#L24)

- Ref declared; incremented on every correct, non-skipped answer using `exercise.level`.
  [`LevelTestContent.tsx:985`](../../frontend/app/english-for-developers-level-test/LevelTestContent.tsx#L985)

- Snapshot spread into `finalize`; ref reset on test restart.
  [`LevelTestContent.tsx:1073`](../../frontend/app/english-for-developers-level-test/LevelTestContent.tsx#L1073)

**Tests**

- Backend: 7 scenarios covering points math, backward compat, unauthenticated, and negative-count rejection.
  [`test_level_test.py:1`](../../backend/tests/test_level_test.py#L1)

## Verification

**Commands:**
- `cd backend && .venv/bin/python -m pytest tests/test_level_test.py -v` -- expected: all new tests pass
- `cd backend && .venv/bin/ruff check app/services/scoring.py app/api/v1/level_test.py` -- expected: no lint errors
- `cd frontend && npm run type-check` -- expected: no TypeScript errors
