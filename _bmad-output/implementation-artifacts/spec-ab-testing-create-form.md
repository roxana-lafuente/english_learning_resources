---
title: 'A/B Testing: Create Experiment Form + Primary Metric'
type: 'feature'
created: '2026-06-03'
status: 'done'
baseline_commit: 'eb4d280e01aec74396074f51d2de0582fa0f2af5'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Admins must use raw curl/API calls to create experiments, and there is no way to declare which event type (e.g. "signup", "purchase") is the winning metric for an experiment. The conversion rate on the dashboard always uses all events summed, making comparisons meaningless when multiple event types are tracked.

**Approach:** Add `primary_metric` (nullable string) to the `Experiment` DB model; update `conversion_rate` to use only that metric's count when set. Add a "Create experiment" inline form to the Nomad A/B Tests tab. Show `primary_metric` on each existing experiment card.

## Boundaries & Constraints

**Always:**
- `primary_metric` is optional (nullable). Experiments without it fall back to total-events for `conversion_rate` (preserving existing behaviour).
- Slug is auto-derived from name (lowercase, spaces→hyphens, strip non-alphanumeric) but remains editable before submit.
- Form requires at least 2 variants, exactly one marked control.
- Variant weights must each be ≥ 1.
- On successful create, the new experiment is prepended to the local `experiments` state list — no full reload.

**Ask First:**
- If admins need to add more than 2 variants from the form (start with fixed control + 1 variant_a, add-row button optional).

**Never:**
- Do not add a migration that breaks existing experiment rows (use `server_default` or nullable for `primary_metric`).
- Do not change the `ExperimentPatchIn` endpoint in this spec (editing primary_metric post-create is out of scope).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Behavior |
|---|---|---|
| Create with primary_metric | Valid form, metric = "signup" | POST succeeds; card appears with "Metric: signup"; conversion_rate uses only signup events |
| Create without primary_metric | Valid form, metric field empty | POST succeeds; card shows "Metric: all events"; conversion_rate uses total events |
| Duplicate slug | Slug already exists in DB | Backend returns 409; form shows inline error "Slug already in use" |
| Missing required field | Name empty or <2 variants | Form-level validation prevents submit; no API call |
| Non-unique control | 0 or 2+ variants marked control | Form validation error before submit |

</frozen-after-approval>

## Code Map

- `backend/app/models/experiment.py` -- add `primary_metric: Mapped[Optional[str]]` to `Experiment`
- `backend/alembic/versions/` -- new migration adding nullable `primary_metric` column
- `backend/app/api/v1/admin.py` -- update `ExperimentOut`, `ExperimentCreateIn`; update `conversion_rate` logic in `list_experiments` and `create_experiment`
- `backend/tests/test_experiments.py` -- add tests for primary_metric create + conversion_rate filtering
- `frontend/app/nomad/page.tsx` -- add `primary_metric` to `ExperimentItem` type; add create form; show metric on card

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/models/experiment.py` -- Add `primary_metric: Mapped[Optional[str]] = mapped_column(String(255), nullable=True, default=None)` to `Experiment`
- [x] `backend/alembic/versions/<hash>_add_primary_metric_to_experiments.py` -- `alembic revision --autogenerate -m "add primary metric to experiments"`; verify column is nullable with no server default (existing rows → NULL)
- [x] `backend/app/api/v1/admin.py` -- Add `primary_metric: Optional[str] = None` to `ExperimentCreateIn`. Add `primary_metric: Optional[str]` to `ExperimentOut`. In both `list_experiments` and `create_experiment` (and the PATCH helper), change `conversion_rate` calculation: if `exp.primary_metric` is set, use `event_counts.get(exp.primary_metric, 0)` as numerator instead of `total_events`. Pass `primary_metric=exp.primary_metric` into every `ExperimentOut(...)` constructor call.
- [x] `backend/tests/test_experiments.py` -- Add: (1) test that `primary_metric` is returned in `GET /admin/experiments`; (2) test that `conversion_rate` uses only the primary metric's event count when set; (3) test that `conversion_rate` falls back to total events when `primary_metric` is None.
- [x] `frontend/app/nomad/page.tsx` -- Add `primary_metric: string | null` to `ExperimentItem` type. In each experiment card show `primary_metric ?? "all events"` as a small label next to the status badge (e.g. "Metric: signup"). Add inline "New experiment" form above the experiments list (toggle with a "+ New experiment" button). Form fields: Name (required), Slug (auto-derived, editable), Primary metric (optional text, placeholder "signup"), two variant rows (Name + Weight + Control checkbox); Submit calls `POST /api/v1/admin/experiments`; on success prepend result to `experiments` state and hide the form; on 409 show "Slug already in use" inline.

**Acceptance Criteria:**
- Given the A/B Tests tab is open, when "New experiment" is clicked, then a create form appears with Name, Slug, Primary metric, and two variant rows pre-filled (control + variant_a at weight 50 each).
- Given a valid form submission, when the POST succeeds, then the new experiment card appears at the top of the list and the form is hidden.
- Given `primary_metric = "signup"` is set, when stats are fetched, then `conversion_rate` for each variant equals `signup_event_count / assignment_count`.
- Given `primary_metric` is null, when stats are fetched, then `conversion_rate` equals `total_events / assignment_count` (existing behaviour).
- Given a duplicate slug, when the form is submitted, then an inline error "Slug already in use" appears and no state change occurs.
- Given the name field changes, when the user has not manually edited the slug, then the slug updates automatically (kebab-case derived from name).

## Design Notes

**Auto-slug derivation** (client-side, runs on name `onChange` unless slug was manually edited):
```ts
name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
```

**Conversion rate numerator logic:**
```python
primary_count = event_counts.get(exp.primary_metric, 0) if exp.primary_metric else total_events
conversion_rate = round(primary_count / assignment_count, 4) if assignment_count > 0 else 0.0
```

## Suggested Review Order

**Backend model + migration**

- `primary_metric` nullable column on `Experiment`
  [`experiment.py:56`](../../backend/app/models/experiment.py#L56)

- Migration: nullable `VARCHAR(255)`, no server default
  [`3031428d24bd_add_primary_metric_to_experiments.py:1`](../../backend/alembic/versions/3031428d24bd_add_primary_metric_to_experiments.py#L1)

**Backend API changes**

- `ExperimentCreateIn`: slug format validator, `primary_metric` field with max_length, `VariantIn.name` min_length=1
  [`admin.py:833`](../../backend/app/api/v1/admin.py#L833)

- `create_experiment`: IntegrityError → 409, `primary_metric` stored and returned
  [`admin.py:926`](../../backend/app/api/v1/admin.py#L926)

- `conversion_rate` logic: `event_counts.get(primary_metric)` when set, else `total_events`
  [`admin.py:888`](../../backend/app/api/v1/admin.py#L888)

**Frontend: create form**

- Toggle button + form state reset on close
  [`page.tsx:1780`](../../frontend/app/nomad/page.tsx#L1780)

- Create form: fields, auto-slug, slug sanitization, validation, submit + 409 handling
  [`page.tsx:1800`](../../frontend/app/nomad/page.tsx#L1800)

**Tests**

- 17 tests: 3 new (primary_metric returned, conversion_rate filter, fallback, duplicate slug 409)
  [`test_experiments.py:1`](../../backend/tests/test_experiments.py#L1)

## Verification

**Commands:**
- `cd backend && .venv/bin/alembic upgrade head` -- expected: migration applies cleanly
- `cd backend && .venv/bin/pytest tests/test_experiments.py -v` -- expected: all tests pass
- `cd backend && .venv/bin/ruff check . && .venv/bin/python -m mypy .` -- expected: no new errors
- `cd frontend && npm run type-check && npm run lint` -- expected: no new errors
