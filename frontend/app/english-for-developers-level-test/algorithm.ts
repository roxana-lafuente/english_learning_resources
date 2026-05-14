/**
 * Pure algorithm logic for the placement test.
 *
 * Strategy: ask every question of the current level, then decide pass/fail
 * by accuracy threshold. Pass -> advance to next level; fail -> terminate
 * with the highest-passed level as the result. This trades a few extra
 * questions for much higher placement accuracy than a streak-based
 * adaptive scheme, since each level gets a full sample instead of being
 * decided by one or two answers.
 *
 * The algorithm is pure: it doesn't know about pools or exercises. The
 * caller passes `levelComplete` to signal "this answer was the last one
 * in the current level's pool" so the algorithm can decide pass/fail.
 */

export type TestLevel = "A1" | "A2" | "B1" | "B2";
export type ResultLevel = TestLevel | "C1+";

/** Fraction of correct answers needed to "pass" a level and advance. */
export const PASS_THRESHOLD = 0.6;

export const LEVEL_ORDER: TestLevel[] = ["A1", "A2", "B1", "B2"];

const LEVEL_UP: Partial<Record<TestLevel, TestLevel>> = {
  A1: "A2",
  A2: "B1",
  B1: "B2",
};

export type LevelStats = Record<TestLevel, { c: number; t: number }>;

export function emptyStats(): LevelStats {
  return {
    A1: { c: 0, t: 0 },
    A2: { c: 0, t: 0 },
    B1: { c: 0, t: 0 },
    B2: { c: 0, t: 0 },
  };
}

export type AlgState = {
  currentLevel: TestLevel;
  totalAnswered: number;
  stats: LevelStats;
};

export type StepResult =
  | { type: "continue"; state: AlgState }
  | { type: "terminate"; result: ResultLevel; state: AlgState };

export function initialState(): AlgState {
  return { currentLevel: "A1", totalAnswered: 0, stats: emptyStats() };
}

/** Highest level the user passed (>= PASS_THRESHOLD), or A1 as the default
 *  when nothing was passed. We never report "below A1" since the app's
 *  content starts at A1 anyway. */
function highestPassed(stats: LevelStats): TestLevel {
  for (const level of [...LEVEL_ORDER].reverse()) {
    const s = stats[level];
    if (s.t > 0 && s.c / s.t >= PASS_THRESHOLD) return level;
  }
  return "A1";
}

/**
 * Step the algorithm with the user's most recent answer.
 *
 * @param state           Current algorithm state.
 * @param wasCorrect      Whether this answer was correct.
 * @param levelComplete   True when this answer was the last one in the
 *                        current level's pool. The algorithm uses this
 *                        signal to decide pass/fail for the level.
 */
export function step(
  state: AlgState,
  wasCorrect: boolean,
  levelComplete: boolean,
): StepResult {
  const { currentLevel, totalAnswered, stats } = state;
  const newStats: LevelStats = {
    ...stats,
    [currentLevel]: {
      c: stats[currentLevel].c + (wasCorrect ? 1 : 0),
      t: stats[currentLevel].t + 1,
    },
  };
  const newTotal = totalAnswered + 1;

  if (!levelComplete) {
    return {
      type: "continue",
      state: { currentLevel, totalAnswered: newTotal, stats: newStats },
    };
  }

  // Level just finished — decide pass / fail based on accuracy.
  const ls = newStats[currentLevel];
  const accuracy = ls.t > 0 ? ls.c / ls.t : 0;

  if (accuracy >= PASS_THRESHOLD) {
    const next = LEVEL_UP[currentLevel];
    if (!next) {
      // Passed B2 -> the user is at C1 or above.
      return {
        type: "terminate",
        result: "C1+",
        state: { currentLevel, totalAnswered: newTotal, stats: newStats },
      };
    }
    return {
      type: "continue",
      state: { currentLevel: next, totalAnswered: newTotal, stats: newStats },
    };
  }

  // Failed this level. Result is the highest level they DID pass; if
  // they failed at A1 with nothing passed, place them at A1.
  return {
    type: "terminate",
    result: highestPassed(newStats),
    state: { currentLevel, totalAnswered: newTotal, stats: newStats },
  };
}

/**
 * Convenience helper used by tests and ad-hoc simulations.
 *
 * Each input element is { correct: boolean, levelComplete: boolean }.
 * Returns the final result, total questions answered, and per-level stats.
 */
export function simulate(
  steps: Array<{ correct: boolean; levelComplete: boolean }>,
): { result: ResultLevel; totalAnswered: number; stats: LevelStats } {
  let state = initialState();
  for (const s of steps) {
    const r = step(state, s.correct, s.levelComplete);
    if (r.type === "terminate") {
      return {
        result: r.result,
        totalAnswered: r.state.totalAnswered,
        stats: r.state.stats,
      };
    }
    state = r.state;
  }
  // Ran out of steps without terminating; report current best estimate.
  return {
    result: highestPassed(state.stats),
    totalAnswered: state.totalAnswered,
    stats: state.stats,
  };
}
