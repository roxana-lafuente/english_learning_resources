/**
 * Pure algorithm logic for the adaptive placement test.
 * Extracted from LevelTestContent.tsx so it can be unit-tested independently.
 */

export type TestLevel = "A1" | "A2" | "B1" | "B2";
export type ResultLevel = "A1" | "A2" | "B1" | "B2" | "C1+";

export const STREAK_TO_ADVANCE = 2;
export const MAX_QUESTIONS = 15;

export const LEVEL_UP: Partial<Record<TestLevel, TestLevel>> = {
  A1: "A2",
  A2: "B1",
  B1: "B2",
};
export const LEVEL_DOWN: Partial<Record<TestLevel, TestLevel>> = {
  A2: "A1",
  B1: "A2",
  B2: "B1",
};

export type LevelStats = Record<TestLevel, { c: number; t: number }>;

export function emptyStats(): LevelStats {
  return { A1: { c: 0, t: 0 }, A2: { c: 0, t: 0 }, B1: { c: 0, t: 0 }, B2: { c: 0, t: 0 } };
}

export function computeResult(stats: LevelStats, lastLevel: TestLevel): ResultLevel {
  for (const level of ["B2", "B1", "A2", "A1"] as TestLevel[]) {
    const s = stats[level];
    if (s.t > 0 && s.c / s.t >= 0.5) return level;
  }
  return lastLevel;
}

export type AlgState = {
  currentLevel: TestLevel;
  streak: number;
  totalAnswered: number;
  stats: LevelStats;
};

export type StepResult =
  | { type: "continue"; state: AlgState }
  | { type: "terminate"; result: ResultLevel; state: AlgState };

export function initialState(): AlgState {
  return {
    currentLevel: "A2",
    streak: 0,
    totalAnswered: 0,
    stats: emptyStats(),
  };
}

export function step(state: AlgState, wasCorrect: boolean): StepResult {
  const { currentLevel, streak, totalAnswered, stats } = state;

  const newStats: LevelStats = {
    ...stats,
    [currentLevel]: {
      c: stats[currentLevel].c + (wasCorrect ? 1 : 0),
      t: stats[currentLevel].t + 1,
    },
  };
  const newTotal = totalAnswered + 1;

  let newLevel: TestLevel = currentLevel;
  let newStreak = streak;

  if (wasCorrect) {
    newStreak = streak + 1;
    if (newStreak >= STREAK_TO_ADVANCE) {
      newStreak = 0;
      const up = LEVEL_UP[currentLevel];
      if (!up) {
        // At B2, passed — C1+
        const finalState: AlgState = { currentLevel, streak: newStreak, totalAnswered: newTotal, stats: newStats };
        return { type: "terminate", result: "C1+", state: finalState };
      }
      newLevel = up;
    }
  } else {
    newStreak = 0;
    const down = LEVEL_DOWN[currentLevel];
    if (!down) {
      // At A1, failed
      const finalState: AlgState = { currentLevel, streak: 0, totalAnswered: newTotal, stats: newStats };
      return { type: "terminate", result: computeResult(newStats, currentLevel), state: finalState };
    }
    newLevel = down;
  }

  const nextState: AlgState = {
    currentLevel: newLevel,
    streak: newStreak,
    totalAnswered: newTotal,
    stats: newStats,
  };

  if (newTotal >= MAX_QUESTIONS) {
    return { type: "terminate", result: computeResult(newStats, newLevel), state: nextState };
  }

  return { type: "continue", state: nextState };
}

/** Simulate a full test given a sequence of correct/incorrect answers. */
export function simulate(answers: boolean[]): { result: ResultLevel; totalAnswered: number } {
  let state = initialState();
  for (const wasCorrect of answers) {
    const r = step(state, wasCorrect);
    if (r.type === "terminate") return { result: r.result, totalAnswered: r.state.totalAnswered };
    state = r.state;
  }
  // Ran out of answers without terminating — compute from current stats
  return { result: computeResult(state.stats, state.currentLevel), totalAnswered: state.totalAnswered };
}
