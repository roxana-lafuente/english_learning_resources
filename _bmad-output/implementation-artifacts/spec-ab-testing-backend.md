---
title: 'A/B Testing Backend Infrastructure'
type: 'feature'
created: '2026-06-03'
status: 'done'
baseline_commit: 'b64129db64fbc96c4eecdcb349f0a35c4070c5b8'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** No mechanism exists to run A/B experiments on Lingua-e. Changes to copy, flows, or features are shipped to all users simultaneously with no way to measure which variant drives better outcomes (signups, retention, purchases).

**Approach:** Add four DB tables (experiments, variants, assignments, events) and five API endpoints: a public assign endpoint, a public event-tracking endpoint, and three admin endpoints (list with stats, create, update status/winner). Assignment is deterministic via hash-based bucketing with DB persistence for analytics.

## Boundaries & Constraints

**Always:**
- An experiment that is `stopped` always returns the control variant; `winner_picked` always returns the winner variant.
- Assignment is idempotent: same user/anon_id always gets the same variant within a running experiment.
- `user_id` and `anon_id` are both nullable but at least one must be non-null (DB CHECK constraint).
- Admin endpoints require `is_admin=True` via existing `get_admin_user` dependency.
- Public endpoints (`/assign`, `/event`) accept an optional `Authorization` header to identify logged-in users; fall back to `anon_id` if unauthenticated.

**Ask First:**
- If the hash bucketing algorithm should use a different strategy (e.g. user-level holdout groups across all experiments).
- If partial-rollout weights (e.g. 10% / 90%) are needed before launch vs. always 50/50 initially.

**Never:**
- Do not add frontend components or the Nomad dashboard tab in this spec (deferred).
- Do not implement multi-armed bandit or automatic winner selection.
- Do not expose raw event rows via API (only aggregated stats).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output | Error Handling |
|---|---|---|---|
| First assignment, experiment running | POST /assign, known slug, new anon_id | 200 `{variant_name: "control"}` or `"variant_a"` (hash bucket) | — |
| Repeated assignment | Same experiment + same anon_id | Same variant as first call | — |
| Experiment stopped | POST /assign, status=stopped | 200 control variant name regardless | — |
| Experiment winner picked | POST /assign, status=winner_picked | 200 winner variant name | — |
| Unknown experiment slug | POST /assign | 200 `{variant_name: "control"}` (graceful fallback, never 404) | — |
| Track event | POST /event, known slug + event_type | 204 No Content | Unknown slug → 204 silently (never break callers) |
| Admin list with stats | GET /admin/experiments | Per-variant: assignments, event counts by type, conversion rate | — |
| Pick winner | PATCH /admin/experiments/{slug} `{status: winner_picked, winner_variant_id}` | 200, variant `is_winner=True`, experiment `status=winner_picked` | 404 if slug not found |

</frozen-after-approval>

## Code Map

- `backend/app/models/experiment.py` -- new: Experiment, ExperimentVariant, ExperimentAssignment, ExperimentEvent models
- `backend/app/api/v1/experiments.py` -- new: public assign + event endpoints
- `backend/app/api/v1/admin.py` -- extend: add admin experiment CRUD + stats endpoints
- `backend/app/main.py` -- register new experiments router
- `backend/alembic/versions/` -- new migration for the four tables
- `backend/tests/test_experiments.py` -- new: unit + integration tests

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/models/experiment.py` -- Create four SQLAlchemy models: `Experiment` (id UUID PK, slug str UNIQUE, name str, status enum[running/stopped/winner_picked], created_at/updated_at); `ExperimentVariant` (id UUID PK, experiment_id FK, name str, is_control bool default False, is_winner bool default False, weight int default 50, created_at); `ExperimentAssignment` (id UUID PK, experiment_id FK, variant_id FK, user_id UUID nullable FK users.id, anon_id str nullable, created_at; CHECK user_id IS NOT NULL OR anon_id IS NOT NULL; UNIQUE (experiment_id, user_id) partial; UNIQUE (experiment_id, anon_id) partial); `ExperimentEvent` (id UUID PK, experiment_id FK, variant_id FK, user_id UUID nullable, anon_id str nullable, event_type str, created_at)
- [x] `backend/alembic/versions/<hash>_add_ab_testing_tables.py` -- Generate migration via `alembic revision --autogenerate -m "add ab testing tables"` and verify the four tables are created with correct constraints
- [x] `backend/app/api/v1/experiments.py` -- Create router with prefix `/api/v1/experiments`. `POST /assign`: body `{experiment_slug, anon_id?}`; resolve user from optional Bearer token; look up experiment; if not found or stopped → return control; if winner_picked → return winner; check DB for existing assignment; if none, hash(experiment_id + user_id or anon_id) mod total_weight to pick variant, write assignment; return `{variant_name: str}`. `POST /event`: body `{experiment_slug, event_type, anon_id?}`; resolve user; look up experiment; if not found silently return 204; write ExperimentEvent; return 204.
- [x] `backend/app/api/v1/admin.py` -- Add three admin endpoints under existing `/api/v1/admin` router: `GET /experiments` returns list of experiments with per-variant stats (assignment_count, event counts keyed by event_type, conversion_rate = events/assignments for primary event); `POST /experiments` creates experiment + initial variants from body `{slug, name, variants: [{name, is_control, weight}]}`; `PATCH /experiments/{slug}` accepts `{status?, winner_variant_id?}` — if winner_variant_id provided, set that variant `is_winner=True`, clear others, set status=winner_picked.
- [x] `backend/app/main.py` -- Register the experiments router
- [x] `backend/tests/test_experiments.py` -- Test: assign returns same variant on repeat call; assign falls back to control when stopped; assign returns winner when winner_picked; unknown slug returns control; event endpoint is idempotent (no error on repeat); admin stats return correct counts

**Acceptance Criteria:**
- Given a running experiment with two variants (50/50 weight), when the same anon_id calls `/assign` twice, then the same `variant_name` is returned both times.
- Given a stopped experiment, when any user calls `/assign`, then the control variant is always returned.
- Given a winner-picked experiment, when any user calls `/assign`, then the winning variant is always returned.
- Given an unknown experiment slug, when `/assign` is called, then a 200 with `variant_name: "control"` is returned (no 404, no 500).
- Given a recorded assignment and event, when admin calls `GET /admin/experiments`, then per-variant assignment_count and event_count appear correctly.
- Given a PATCH with `winner_variant_id`, when admin calls the endpoint, then only that variant has `is_winner=True` and the experiment status is `winner_picked`.

## Design Notes

**Hash bucketing:** Use `hashlib.md5(f"{experiment_id}:{user_id or anon_id}".encode()).hexdigest()` → `int(hex, 16) % total_weight` where `total_weight = sum(v.weight for v in variants)`. Walk variants in creation order, accumulating weight, until the bucket falls inside — that variant wins. This is deterministic and requires no random state.

**Graceful fallback contract:** Both public endpoints must never return 4xx/5xx to callers for business-logic failures (unknown slug, stopped experiment, etc.). Only structural errors (DB down, malformed JSON) may return 5xx. This makes it safe to call from frontend without try/catch.

**Partial-index uniques (PostgreSQL):** Use `UniqueConstraint` with `postgresql_where` clauses instead of `nullable=True` columns with a plain UNIQUE — the latter allows multiple NULLs but breaks the one-assignment-per-user guarantee.

## Verification

**Commands:**
- `cd backend && ruff check app/models/experiment.py app/api/v1/experiments.py` -- expected: no errors
- `cd backend && alembic upgrade head` -- expected: migration applies cleanly
- `cd backend && pytest tests/test_experiments.py -v` -- expected: all tests pass
- `cd backend && ruff check . && mypy .` -- expected: no new errors

## Spec Change Log

## Suggested Review Order

**DB schema and constraints**

- Four models, partial-index uniques, FK cascades, and CHECK constraints
  [`experiment.py:27`](../../backend/app/models/experiment.py#L27)

**Assignment logic (entry point)**

- Graceful fallback contract + hash bucketing + TOCTOU race guard
  [`experiments.py:61`](../../backend/app/api/v1/experiments.py#L61)

- Idempotent assign endpoint: DB lookup first, then hash bucket on miss
  [`experiments.py:106`](../../backend/app/api/v1/experiments.py#L106)

**Event tracking**

- Skip event (return 204) when no prior assignment — no misattribution
  [`experiments.py:207`](../../backend/app/api/v1/experiments.py#L207)

**Admin endpoints**

- `list_experiments`: per-variant stats (assignment count, event counts, conversion rate)
  [`admin.py:850`](../../backend/app/api/v1/admin.py#L850)

- `create_experiment`: input validation — non-empty variants, exactly one control, weight ≥ 1
  [`admin.py:831`](../../backend/app/api/v1/admin.py#L831)

- `update_experiment`: winner guard — `body.status` cannot override a winner_picked transition
  [`admin.py:959`](../../backend/app/api/v1/admin.py#L959)

**Migration**

- Four tables with partial-index uniques and FK cascades
  [`03d5de4f2635_add_ab_testing_tables.py:1`](../../backend/alembic/versions/03d5de4f2635_add_ab_testing_tables.py#L1)

- Follow-up migration: FK + CHECK on `experiment_events`
  [`b5a0f90e5f33_add_fk_and_check_to_experiment_events.py:1`](../../backend/alembic/versions/b5a0f90e5f33_add_fk_and_check_to_experiment_events.py#L1)

**Tests**

- 13 tests: idempotency, stopped/winner paths, unknown slug, stats, auth user path
  [`test_experiments.py:1`](../../backend/tests/test_experiments.py#L1)

