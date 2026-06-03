---
title: 'A/B Testing: user_context — Target Logged-In or Logged-Out Users'
type: 'feature'
created: '2026-06-03'
status: 'done'
baseline_commit: 'df840d4f734d9ad7716f582a96bd55f6fc4b6417'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** All experiments currently assign both authenticated and anonymous users indiscriminately. Metrics like `sign_up` only make sense for logged-out users, and `returning_user` only makes sense for logged-in users — mixing both poisons the stats.

**Approach:** Add a `user_context` field (`logged_in` / `logged_out` / `all`) to the `Experiment` model. The assign endpoint respects it: if the user's identity doesn't match the experiment's context, return `"control"` without creating an assignment. Add the field to the create form (dropdown) and show it on each experiment card.

## Boundaries & Constraints

**Always:**
- `user_context` defaults to `"all"` — existing experiments and new ones with no selection behave as before.
- The assign endpoint must never 4xx when context is mismatched — return `{ variant_name: "control" }` silently (same graceful contract as before).
- Migration uses `server_default='all'` so existing rows are not null.
- Show `user_context` on the experiment card next to `primary_metric`.

**Ask First:**
- If `user_context` should also be enforced on the `/event` endpoint (skip event if user context mismatches). For now, enforce only at assignment time.

**Never:**
- Do not change `ExperimentPatchIn` — editing `user_context` post-create is out of scope.
- Do not touch the `useExperiment` hook — context filtering is server-side only.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Behavior |
|---|---|---|
| `logged_out` experiment, anon user | `anon_id` set, no Bearer | Normal assignment flow |
| `logged_out` experiment, auth user | Bearer present | Return `"control"`, no DB write |
| `logged_in` experiment, auth user | Bearer present | Normal assignment flow |
| `logged_in` experiment, anon user | `anon_id` set, no Bearer | Return `"control"`, no DB write |
| `all` experiment, any user | Either identity | Normal assignment flow (existing behaviour) |
| Create without selecting context | Form default `"all"` | POST body includes `user_context: "all"` |

</frozen-after-approval>

## Code Map

- `backend/app/models/experiment.py` -- add `ExperimentUserContext` enum + `user_context` mapped column to `Experiment`
- `backend/alembic/versions/` -- new migration: create `experimentusercontext` PG enum type, add nullable-with-server-default column
- `backend/app/api/v1/experiments.py` -- assign endpoint: after fetching experiment, gate on `user_context` before proceeding
- `backend/app/api/v1/admin.py` -- add `user_context` to `ExperimentCreateIn`, `ExperimentOut`, `create_experiment` call, and every `ExperimentOut(...)` constructor
- `backend/tests/test_experiments.py` -- add tests for context mismatch (auth user → logged_out experiment returns control, and vice versa)
- `frontend/app/nomad/page.tsx` -- add `user_context` to `ExperimentItem` type; add `createUserContext` state + select field in create form; show on card

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/models/experiment.py` -- Add `class ExperimentUserContext(str, enum.Enum): LOGGED_IN = "logged_in"; LOGGED_OUT = "logged_out"; ALL = "all"`. Add `user_context: Mapped[ExperimentUserContext] = mapped_column(Enum(ExperimentUserContext, name="experimentusercontext"), nullable=False, default=ExperimentUserContext.ALL)`.
- [x] `backend/alembic/versions/<hash>_add_user_context_to_experiments.py` -- `op.execute("CREATE TYPE experimentusercontext AS ENUM ('logged_in', 'logged_out', 'all')")`. `op.add_column("experiments", sa.Column("user_context", postgresql.ENUM(..., name="experimentusercontext", create_type=False), nullable=False, server_default="all"))`. Downgrade: drop column, `op.execute("DROP TYPE experimentusercontext")`.
- [x] `backend/app/api/v1/experiments.py` -- In `assign_experiment`, after `exp = db.query(...)` and the null check, add: if `exp.user_context == LOGGED_IN` and `current_user is None` → return `JSONResponse({"variant_name": "control"})`. If `exp.user_context == LOGGED_OUT` and `current_user is not None` → return `JSONResponse({"variant_name": "control"})`.
- [x] `backend/app/api/v1/admin.py` -- Add `user_context: ExperimentUserContext = ExperimentUserContext.ALL` to `ExperimentCreateIn`. Add `user_context: str` to `ExperimentOut`. Pass `user_context=body.user_context` in `create_experiment` DB insert. Pass `user_context=exp.user_context` in every `ExperimentOut(...)` call in `list_experiments` and `create_experiment`.
- [x] `backend/tests/test_experiments.py` -- Add: (1) test that `logged_out` experiment returns `"control"` for authenticated user at `/assign`; (2) test that `logged_in` experiment returns `"control"` for anon user at `/assign`; (3) test that `user_context` is returned in `GET /admin/experiments`.
- [x] `frontend/app/nomad/page.tsx` -- Add `user_context: "logged_in" | "logged_out" | "all"` to `ExperimentItem`. Add `const [createUserContext, setCreateUserContext] = useState<"logged_in" | "logged_out" | "all">("all")`. Reset `createUserContext` to `"all"` in the form close/reset handler. Add a `<select>` in the create form with options: `all` = "All users", `logged_in` = "Logged-in users only", `logged_out` = "Logged-out users only". Include `user_context: createUserContext` in the POST body. On each experiment card, show `user_context` label next to the primary_metric label.

**Acceptance Criteria:**
- Given a `logged_out` experiment, when an authenticated user calls `/assign`, then the response is `{ variant_name: "control" }` and no `ExperimentAssignment` row is created.
- Given a `logged_in` experiment, when an anonymous user (no Bearer, with anon_id) calls `/assign`, then the response is `{ variant_name: "control" }` and no `ExperimentAssignment` row is created.
- Given `user_context = "all"` (default), when any user calls `/assign`, then assignment proceeds normally (existing behaviour preserved).
- Given the create form, when "Logged-out users only" is selected and the form is submitted, then the created experiment card shows "Audience: logged-out".
- Given the A/B Tests tab, when experiments are listed, then each card shows the audience label alongside the metric label.

## Design Notes

**Migration pattern for PG enum column with server_default:**
```python
op.execute("CREATE TYPE experimentusercontext AS ENUM ('logged_in', 'logged_out', 'all')")
op.add_column(
    "experiments",
    sa.Column(
        "user_context",
        postgresql.ENUM("logged_in", "logged_out", "all",
                        name="experimentusercontext", create_type=False),
        nullable=False,
        server_default="all",
    ),
)
```

**Assign gate (insert after experiment null-check, before identity resolution):**
```python
if exp.user_context == ExperimentUserContext.LOGGED_IN and current_user is None:
    return JSONResponse({"variant_name": "control"})
if exp.user_context == ExperimentUserContext.LOGGED_OUT and current_user is not None:
    return JSONResponse({"variant_name": "control"})
```

## Suggested Review Order

**Enum + model (data contract)**

- `ExperimentUserContext` enum — three values, mirrors PG type `experimentusercontext`
  [`experiment.py:33`](../../backend/app/models/experiment.py#L33)

- `user_context` mapped column — non-nullable, ORM default = ALL
  [`experiment.py:65`](../../backend/app/models/experiment.py#L65)

**Assignment gate (core logic)**

- Context gate in `assign_variant` — rejects mismatched identity before assignment is written
  [`experiments.py:130`](../../backend/app/api/v1/experiments.py#L130)

**Admin API**

- `ExperimentCreateIn.user_context` — defaults to ALL, Pydantic-validated as enum
  [`admin.py:839`](../../backend/app/api/v1/admin.py#L839)

- `ExperimentOut.user_context` — output field; `.value` serialized at all three call sites
  [`admin.py:825`](../../backend/app/api/v1/admin.py#L825)

**Migration**

- PG enum type created then column added with `server_default="all"`
  [`06e15a417f59_add_user_context_to_experiments.py:23`](../../backend/alembic/versions/06e15a417f59_add_user_context_to_experiments.py#L23)

**Frontend**

- `ExperimentItem.user_context` type + card audience label
  [`page.tsx:91`](../../frontend/app/nomad/page.tsx#L91)

- Audience `<select>` in create form + POST body inclusion
  [`page.tsx:1879`](../../frontend/app/nomad/page.tsx#L1879)

**Tests**

- Logged-out experiment rejects auth user, no assignment row written
  [`test_experiments.py:631`](../../backend/tests/test_experiments.py#L631)

- Logged-in experiment rejects anon user, no assignment row written
  [`test_experiments.py:678`](../../backend/tests/test_experiments.py#L678)

- `user_context` field returned in admin list endpoint
  [`test_experiments.py:702`](../../backend/tests/test_experiments.py#L702)

## Verification

**Commands:**
- `cd backend && .venv/bin/alembic upgrade head` -- expected: migration applies cleanly
- `cd backend && .venv/bin/pytest tests/test_experiments.py -v` -- expected: all tests pass
- `cd backend && .venv/bin/ruff check . && .venv/bin/python -m mypy .` -- expected: no new errors
- `cd frontend && npm run type-check && npm run lint` -- expected: no new errors
