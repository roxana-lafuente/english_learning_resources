---
title: 'Fix completion endpoint to derive lesson progress from attempts'
type: 'refactor'
created: '2026-07-16'
status: 'in-review'
baseline_commit: '7a48492'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The `GET /api/v1/admin/completion` endpoint queries `user_progress`, a table that has never been written to, so every metric shows zero. Real lesson activity lives in the `attempts` table.

**Approach:** Rewrite the endpoint to derive "started" and "completed" from `attempts` (a lesson is started when any attempt exists on its exercises; completed when all exercises have at least one correct attempt). Drop the `user_progress` table and remove all references to it.

## Boundaries & Constraints

**Always:**
- Define "lesson completed" as: every exercise in the lesson has at least one `is_correct=True` attempt by that user.
- The endpoint returns the same `CompletionOut` schema so the frontend needs no changes.
- Create a proper Alembic `drop_table` migration for `user_progress`.
- Remove `UserProgress` from `models/__init__.py`, `user.py`, `lesson.py`, and `progress.py`.

**Ask First:**
- If any migration or model change would cause a test failure that isn't clearly a stale reference to UserProgress, halt and confirm before proceeding.

**Never:**
- Write to or read from `user_progress` anywhere after this change.
- Change the frontend or the `CompletionOut` / `TopicCompletionRow` Pydantic schemas.
- Drop the `score` concept — derive avg score as `avg(correct exercises / total exercises * 100)` across all **started** lessons per topic (not just completed ones).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Topic with no attempts | Topic + lessons exist, zero attempts | `lessons_started=0`, `lessons_completed=0`, `completion_pct=0`, `avg_score=null` | — |
| Lesson partially done | User has correct attempt on some but not all exercises | `lessons_started=1`, `lessons_completed=0` | — |
| Lesson fully done | User has correct attempt on every exercise | `lessons_started=1`, `lessons_completed=1` | — |
| Multiple users, same lesson | 1 user completes, 1 user starts only | `lessons_started=1` (distinct), `lessons_completed=1` (distinct) | — |

</frozen-after-approval>

## Code Map

- `backend/app/api/v1/admin.py` -- completion endpoint to rewrite; imports UserProgress to remove
- `backend/app/models/progress.py` -- UserProgress model to delete
- `backend/app/models/__init__.py` -- import + `__all__` entry to remove
- `backend/app/models/user.py` -- `progress` relationship to remove
- `backend/app/models/lesson.py` -- `user_progress` relationship to remove
- `backend/alembic/versions/` -- new migration to drop user_progress table
- `backend/app/models/attempt.py` -- source of truth; Exercise.id → Lesson.id join chain
- `backend/app/models/exercise.py` -- needed for "all exercises in lesson" subquery

## Tasks & Acceptance

**Execution:**
- [ ] `backend/alembic/versions/<new>.py` -- add `drop_table('user_progress')` migration with proper downgrade -- required before model removal
- [ ] `backend/app/models/progress.py` -- delete file -- table no longer exists
- [ ] `backend/app/models/__init__.py` -- remove `UserProgress` import and `__all__` entry -- keeps model registry clean
- [ ] `backend/app/models/user.py` -- remove `progress` relationship and TYPE_CHECKING import for UserProgress -- avoids broken FK reference
- [ ] `backend/app/models/lesson.py` -- remove `user_progress` relationship and TYPE_CHECKING import for UserProgress -- avoids broken FK reference
- [ ] `backend/app/api/v1/admin.py` -- rewrite `get_completion()` to query attempts+exercises instead of user_progress; remove UserProgress import -- makes the Content tab show real data

**Acceptance Criteria:**
- Given topics with lessons and attempts exist, when `GET /api/v1/admin/completion` is called, then `overall_started > 0` and per-topic rows reflect actual attempt activity.
- Given a lesson where every exercise has a correct attempt by at least one user, when the endpoint is called, then that lesson counts toward `lessons_completed`.
- Given a lesson where only some exercises have correct attempts, when the endpoint is called, then it counts in `lessons_started` but not `lessons_completed`.
- Given `alembic upgrade head` is run, then the `user_progress` table is absent from the database.
- Given `ruff check`, `mypy`, and `pytest` are run, then all pass with no new errors.

## Design Notes

The rewritten query logic:

- **lessons_started** (per topic): count of distinct lesson IDs where at least one attempt exists on any exercise in that lesson.
- **lessons_completed** (per topic): count of distinct lesson IDs where, for every exercise in that lesson, at least one `is_correct=True` attempt exists from any user. Use a subquery: lessons where `exercise_count = correct_exercise_count`.
- **avg_score**: for each **started** lesson (any attempt exists), score = (exercises with at least one correct attempt / total exercises) × 100. Average this across all started lessons per topic. Using started lessons (not just completed) gives a meaningful partial-progress signal; completed-only always yields 100%.

The "any user" definition means it counts at the product level (is this lesson being completed by anyone), not per-user completion rate. This matches how the frontend presents it.

## Spec Change Log

- **2026-07-15** avg_score bad_spec fix: original formula scoped to completed lessons (correct_ex == total_ex), which always yields 100%. Amended to compute avg_score over all started lessons (any attempt) instead, so partial progress is reflected. Frontend schema unchanged (field is still `avg_score: float | null`).

## Verification

**Commands:**
- `cd backend && .venv/bin/alembic upgrade head` -- expected: applies drop migration with no errors
- `cd backend && .venv/bin/ruff check app/` -- expected: no errors
- `cd backend && .venv/bin/mypy app/ --ignore-missing-imports` -- expected: no errors
- `cd backend && .venv/bin/pytest tests/ -q` -- expected: all pass
