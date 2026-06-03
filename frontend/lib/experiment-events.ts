/**
 * Canonical experiment event types used by track() calls and the primary
 * metric dropdown. Import this constant instead of hardcoding strings.
 */
export const EXPERIMENT_EVENT_TYPES = [
  { value: "lesson_complete", label: "Lesson complete" },
  { value: "level_test_complete", label: "Level test complete" },
  { value: "sign_up", label: "Sign up" },
  { value: "returning_user", label: "Returning user" },
] as const;

export type ExperimentEventType =
  (typeof EXPERIMENT_EVENT_TYPES)[number]["value"];
