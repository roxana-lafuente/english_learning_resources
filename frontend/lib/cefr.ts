export const CEFR_LABELS: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper Intermediate",
  C1: "Advanced",
  C2: "Proficient",
  "C1+": "Advanced and beyond",
};

export const CEFR_LEVELS = Object.entries(CEFR_LABELS).map(([code, name]) => ({
  code,
  label: `${code} — ${name}`,
}));
