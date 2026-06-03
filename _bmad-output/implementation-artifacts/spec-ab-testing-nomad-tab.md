---
title: 'A/B Testing: Nomad Dashboard Tab'
type: 'feature'
created: '2026-06-03'
status: 'done'
baseline_commit: '58402320e2100345c7c9b606eeb7476c3c17f8f4'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The A/B testing backend and `useExperiment` hook are live, but there is no UI for admins to monitor running experiments, compare variant performance, stop experiments, or declare a winner.

**Approach:** Add an "A/B Tests" tab to the existing Nomad admin dashboard (`frontend/app/nomad/page.tsx`). It lists all experiments with per-variant stats and provides Stop and Pick Winner action buttons, consistent with the page's existing tab and fetch patterns.

## Boundaries & Constraints

**Always:**
- Lazy-load experiment data: fetch only when `activeTab === "experiments"`, following the existing churn/actions/content/feedback tab pattern.
- All PATCH actions must optimistically update local state on success so the UI reflects the new status without a full reload.
- Bearer token from `session.accessToken` on every request (same pattern as other admin calls in this file).
- Status badge colors: `running` → green, `stopped` → gray, `winner_picked` → orange.

**Ask First:**
- If a "Create experiment" form is needed in this tab (not in the deferred-work description — start without it).

**Never:**
- Do not add a create-experiment form in this spec.
- Do not add tests (the Nomad page has no existing test coverage — keep consistent).
- Do not create a new file — all changes go into `frontend/app/nomad/page.tsx`.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Behavior |
|---|---|---|
| Tab first opened | No cached data | Spinner shown; GET /admin/experiments fetched; list rendered |
| No experiments | Empty array `[]` | Empty state message: "No experiments yet." |
| Stop button clicked | Experiment `status=running` | PATCH `{ status: "stopped" }`; on success update experiment in local state |
| Pick Winner clicked | Any variant button | PATCH `{ winner_variant_id }`; on success set experiment `status=winner_picked`, mark winner in local state |
| PATCH fails | Non-2xx response | Button re-enables; no state mutation |
| Experiment `winner_picked` | `is_winner=true` on one variant | Winner variant row highlighted; no Stop/Pick Winner buttons shown |

</frozen-after-approval>

## Code Map

- `frontend/app/nomad/page.tsx` -- all changes: new types, new state, new lazy-load effect, new tab entry, new tab render block

## Tasks & Acceptance

**Execution:**
- [x] `frontend/app/nomad/page.tsx` -- Add types: `VariantStats` (`variant_id`, `variant_name`, `is_control`, `is_winner`, `weight`, `assignment_count`, `event_counts: Record<string, number>`, `conversion_rate`) and `ExperimentItem` (`id`, `slug`, `name`, `status`, `created_at`, `variants: VariantStats[]`).
- [x] `frontend/app/nomad/page.tsx` -- Extend the `activeTab` union type to include `"experiments"` and add `{ id: "experiments", label: "A/B Tests" }` to the `TABS` array.
- [x] `frontend/app/nomad/page.tsx` -- Add state: `const [experiments, setExperiments] = useState<ExperimentItem[] | null>(null)` and `const [experimentsLoading, setExperimentsLoading] = useState(false)`. Add a `useEffect` that fires when `status === "authenticated" && activeTab === "experiments" && experiments === null && !experimentsLoading`: fetch `${apiUrl}/api/v1/admin/experiments` with Bearer, set state on success.
- [x] `frontend/app/nomad/page.tsx` -- Add the tab render block `{activeTab === "experiments" && ...}` after the last existing tab block (before the closing `</div>`). Layout: loading spinner → empty state → list of experiment cards. Each card shows: experiment name + slug + status badge; for each variant: name, `assignment_count`, `event_counts` (formatted as `event_type: N` pairs), `conversion_rate` as a percentage, control/winner badges. Action buttons: "Stop" (only when `status === "running"`) calls PATCH `{ status: "stopped" }`; "Pick winner" next to each variant row (only when `status !== "winner_picked"`) calls PATCH `{ winner_variant_id: variant.variant_id }`. On PATCH success, replace the matching experiment in `experiments` state with the updated response.

**Acceptance Criteria:**
- Given the "A/B Tests" tab is clicked, when no data has been loaded yet, then a loading spinner appears and `GET /api/v1/admin/experiments` is called exactly once.
- Given the API returns an empty array, when the tab renders, then "No experiments yet." is displayed.
- Given a running experiment, when the "Stop" button is clicked and PATCH succeeds, then the experiment card shows `status=stopped` and the Stop button disappears without a page reload.
- Given any experiment that is not `winner_picked`, when "Pick winner" is clicked on a variant and PATCH succeeds, then that variant row shows a winner badge, status becomes `winner_picked`, and no Stop/Pick Winner buttons are shown.
- Given a PATCH failure, when either action button is clicked, then the button re-enables and no state change occurs.

## Design Notes

**Lazy-load pattern** (copy from the existing feedback tab at line ~858):
```ts
useEffect(() => {
  if (status !== "authenticated" || activeTab !== "experiments"
      || experiments !== null || experimentsLoading) return;
  setExperimentsLoading(true);
  fetch(`${apiUrl}/api/v1/admin/experiments`, {
    headers: { Authorization: `Bearer ${authHeader}` },
  })
    .then((r) => r.json())
    .then(setExperiments)
    .finally(() => setExperimentsLoading(false));
}, [status, session, apiUrl, activeTab, experiments, experimentsLoading]);
```

**Optimistic update on PATCH:** Replace the matching item by `slug` in the `experiments` array using the full `ExperimentItem` returned by the backend — no partial merges needed.

## Suggested Review Order

**Types**

- `VariantStats` and `ExperimentItem` — shape of admin experiments API response
  [`page.tsx:72`](../../frontend/app/nomad/page.tsx#L72)

**ExperimentCard component (entry point)**

- `handleStop` and `handlePickWinner`: PATCH calls, in-flight state, `onUpdate` callback
  [`page.tsx:734`](../../frontend/app/nomad/page.tsx#L734)

- Pick Winner disabled while Stop in flight or any pick in flight; null guards on `conversion_rate` and `event_counts`
  [`page.tsx:800`](../../frontend/app/nomad/page.tsx#L800)

**State and lazy-load effect**

- `experiments` state, `experimentsLoading`, one-shot fetch with `r.ok` guard and `.catch`
  [`page.tsx:912`](../../frontend/app/nomad/page.tsx#L912)

**TABS and tab render block**

- "A/B Tests" tab entry in TABS array
  [`page.tsx:1101`](../../frontend/app/nomad/page.tsx#L1101)

- Spinner → empty state → `ExperimentCard` list with `onUpdate` replacing matched slug
  [`page.tsx:1754`](../../frontend/app/nomad/page.tsx#L1754)

## Verification

**Commands:**
- `cd frontend && npm run type-check` -- expected: no new errors
- `cd frontend && npm run lint` -- expected: no new errors
