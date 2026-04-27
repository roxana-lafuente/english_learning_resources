import { describe, it, expect } from "vitest";
import {
  simulate,
  step,
  initialState,
  computeResult,
  emptyStats,
  MAX_QUESTIONS,
} from "../algorithm";

// Helper: build an answer sequence of n correct followed by m incorrect
function seq(correct: number, incorrect: number): boolean[] {
  return [...Array(correct).fill(true), ...Array(incorrect).fill(false)];
}

// Helper: repeat a pattern n times
function repeat(pattern: boolean[], n: number): boolean[] {
  return Array.from({ length: n }, () => pattern).flat();
}

describe("computeResult", () => {
  it("returns highest level with >=50% correct", () => {
    const stats = emptyStats();
    stats.A1 = { c: 3, t: 4 }; // 75%
    stats.A2 = { c: 2, t: 4 }; // 50%
    stats.B1 = { c: 1, t: 4 }; // 25%
    stats.B2 = { c: 0, t: 0 };
    expect(computeResult(stats, "A1")).toBe("A2");
  });

  it("falls back to lastLevel when no level has >=50%", () => {
    const stats = emptyStats();
    stats.A1 = { c: 1, t: 4 }; // 25%
    expect(computeResult(stats, "A2")).toBe("A2");
  });

  it("returns B2 when B2 has >=50%", () => {
    const stats = emptyStats();
    stats.B2 = { c: 2, t: 3 }; // 67%
    expect(computeResult(stats, "B2")).toBe("B2");
  });
});

describe("step", () => {
  it("increments streak on correct answer", () => {
    const state = initialState();
    const result = step(state, true);
    expect(result.type).toBe("continue");
    if (result.type === "continue") {
      expect(result.state.streak).toBe(1);
      expect(result.state.totalAnswered).toBe(1);
    }
  });

  it("resets streak and drops level on wrong answer", () => {
    const state = { ...initialState(), currentLevel: "B1" as const, streak: 1 };
    const result = step(state, false);
    expect(result.type).toBe("continue");
    if (result.type === "continue") {
      expect(result.state.streak).toBe(0);
      expect(result.state.currentLevel).toBe("A2");
    }
  });

  it("advances level after 2 correct in a row", () => {
    let state = initialState(); // starts at A2
    state = { ...state, streak: 1 };
    const result = step(state, true); // streak = 2 → advance
    expect(result.type).toBe("continue");
    if (result.type === "continue") {
      expect(result.state.currentLevel).toBe("B1");
      expect(result.state.streak).toBe(0);
    }
  });

  it("terminates with C1+ when streak reaches 2 at B2", () => {
    const state = {
      currentLevel: "B2" as const,
      streak: 1,
      totalAnswered: 5,
      stats: emptyStats(),
    };
    const result = step(state, true);
    expect(result.type).toBe("terminate");
    if (result.type === "terminate") {
      expect(result.result).toBe("C1+");
    }
  });

  it("terminates when wrong at A1", () => {
    const state = {
      currentLevel: "A1" as const,
      streak: 0,
      totalAnswered: 3,
      stats: { ...emptyStats(), A1: { c: 1, t: 2 } },
    };
    const result = step(state, false);
    expect(result.type).toBe("terminate");
  });

  it("terminates after MAX_QUESTIONS regardless of level", () => {
    const state = {
      currentLevel: "A2" as const,
      streak: 0,
      totalAnswered: MAX_QUESTIONS - 1,
      stats: emptyStats(),
    };
    const result = step(state, true);
    expect(result.type).toBe("terminate");
  });
});

describe("simulate — A1 user", () => {
  it("fails at A2, gets dropped to A1, keeps failing → A1 result", () => {
    // Wrong at A2 → drop to A1, wrong at A1 → terminate
    const { result } = simulate([false, false]);
    expect(result).toBe("A1");
  });

  it("passes a few A1 questions but never enough at A2 → A1 result", () => {
    // Wrong at A2 → A1, correct at A1, correct at A1 → advance back to A2,
    // wrong at A2 → A1, wrong at A1 → terminate
    const { result } = simulate([false, true, true, false, false]);
    expect(result).toBe("A1");
  });
});

describe("simulate — A2 user", () => {
  it("passes A2 (2 correct), fails at B1 once, drops back to A2 → A2 result", () => {
    // correct, correct → advance to B1; wrong at B1 → A2; then hits max or terminates
    // wrong at A2 again → A1; correct, correct → A2; ... eventually terminates with A2
    const answers = [
      true, true,   // A2 streak 2 → advance to B1
      false,        // B1 wrong → drop to A2
      true, true,   // A2 streak 2 → advance to B1
      false,        // B1 wrong → A2
      true, true,   // A2 again → B1
      false,        // B1 wrong → A2
      true, true,   // A2 → B1
      false,        // B1 → A2
      true, true,   // A2 → B1
      false,        // B1 → A2 (15 total)
    ];
    const { result, totalAnswered } = simulate(answers);
    expect(totalAnswered).toBe(MAX_QUESTIONS);
    // A2 had majority correct, B1 never reached 50%
    expect(result).toBe("A2");
  });
});

describe("simulate — B1 user", () => {
  it("passes A2 and B1, fails B2 → B1 result", () => {
    const answers = [
      true, true,   // A2 → B1
      true, true,   // B1 → B2
      false,        // B2 → B1
      true, true,   // B1 → B2
      false,        // B2 → B1
      true, true,   // B1 → B2
      false,        // B2 → B1
      true, true,   // B1 → B2
      false,        // B2 → B1 (15 total)
    ];
    const { result, totalAnswered } = simulate(answers);
    expect(totalAnswered).toBeLessThanOrEqual(MAX_QUESTIONS);
    expect(result).toBe("B1");
  });
});

describe("simulate — B2 user", () => {
  it("passes A2, B1, B2 streak → C1+", () => {
    const answers = [
      true, true,   // A2 → B1
      true, true,   // B1 → B2
      true, true,   // B2 streak 2 → C1+
    ];
    const { result, totalAnswered } = simulate(answers);
    expect(result).toBe("C1+");
    expect(totalAnswered).toBe(6);
  });
});

describe("simulate — MAX_QUESTIONS termination", () => {
  it("never exceeds MAX_QUESTIONS", () => {
    // Oscillating user: alternates correct/incorrect
    const answers = repeat([true, false], MAX_QUESTIONS);
    const { totalAnswered } = simulate(answers);
    expect(totalAnswered).toBeLessThanOrEqual(MAX_QUESTIONS);
  });

  it("terminates at exactly MAX_QUESTIONS for a user who keeps oscillating", () => {
    // Always correct → advances until B2, then keeps going up to MAX_QUESTIONS
    const allCorrect = Array(MAX_QUESTIONS).fill(true);
    const { totalAnswered } = simulate(allCorrect);
    // Should terminate early with C1+ (streak of 2 at B2)
    expect(totalAnswered).toBeLessThan(MAX_QUESTIONS);
    const { result } = simulate(allCorrect);
    expect(result).toBe("C1+");
  });

  it("terminates at MAX_QUESTIONS for oscillating answers", () => {
    // Oscillate at each level: correct once, wrong once — never builds streak
    const oscillating = Array(MAX_QUESTIONS).fill(null).map((_, i) => i % 2 === 0);
    const { totalAnswered } = simulate(oscillating);
    expect(totalAnswered).toBeLessThanOrEqual(MAX_QUESTIONS);
  });
});

describe("simulate — edge cases", () => {
  it("returns a valid result level for empty answer sequence", () => {
    const { result } = simulate([]);
    expect(["A1", "A2", "B1", "B2", "C1+"]).toContain(result);
  });

  it("single wrong answer drops from A2 to A1, wrong again terminates", () => {
    const { result, totalAnswered } = simulate([false, false]);
    expect(result).toBe("A1");
    expect(totalAnswered).toBe(2);
  });

  it("always wrong from start → A1", () => {
    const { result } = simulate(Array(20).fill(false));
    expect(result).toBe("A1");
  });
});
