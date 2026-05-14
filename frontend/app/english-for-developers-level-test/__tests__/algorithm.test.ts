import { describe, expect, it } from "vitest";
import {
  PASS_THRESHOLD,
  emptyStats,
  initialState,
  simulate,
  step,
} from "../algorithm";

const POOL = 5;

/** Build a sequence that asks `pool` questions at the current level with
 *  `correctCount` correct answers, marking the last one as levelComplete. */
function level(correctCount: number, pool = POOL): { correct: boolean; levelComplete: boolean }[] {
  const out: { correct: boolean; levelComplete: boolean }[] = [];
  for (let i = 0; i < pool; i++) {
    out.push({
      correct: i < correctCount,
      levelComplete: i === pool - 1,
    });
  }
  return out;
}

describe("initialState", () => {
  it("starts at A1 with empty stats", () => {
    const s = initialState();
    expect(s.currentLevel).toBe("A1");
    expect(s.totalAnswered).toBe(0);
    expect(s.stats).toEqual(emptyStats());
  });
});

describe("PASS_THRESHOLD", () => {
  it("is 0.6 — three out of five correct passes a level", () => {
    expect(PASS_THRESHOLD).toBe(0.6);
  });
});

describe("step — within a level (levelComplete = false)", () => {
  it("continues at the same level and tracks stats", () => {
    let s = initialState();
    const r1 = step(s, true, false);
    expect(r1.type).toBe("continue");
    if (r1.type !== "continue") return;
    expect(r1.state.currentLevel).toBe("A1");
    expect(r1.state.stats.A1).toEqual({ c: 1, t: 1 });

    s = r1.state;
    const r2 = step(s, false, false);
    expect(r2.type).toBe("continue");
    if (r2.type !== "continue") return;
    expect(r2.state.currentLevel).toBe("A1");
    expect(r2.state.stats.A1).toEqual({ c: 1, t: 2 });
  });
});

describe("step — at end of a level", () => {
  it("advances to the next level when accuracy >= 0.6", () => {
    // 3 of 5 correct at A1 = 60%, exactly threshold -> advance.
    const r = simulate(level(3));
    // Test isn't over (only one level done); simulate() returns highest passed.
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(5);
    expect(r.stats.A1).toEqual({ c: 3, t: 5 });
    expect(r.stats.A2).toEqual({ c: 0, t: 0 });
  });

  it("terminates at A1 when the user fails A1", () => {
    // 2 of 5 correct at A1 = 40% -> fail at A1.
    const r = simulate(level(2));
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(5);
  });

  it("terminates with C1+ after passing A1, A2, B1, B2", () => {
    const r = simulate([
      ...level(5), // A1 pass (perfect)
      ...level(5), // A2 pass
      ...level(5), // B1 pass
      ...level(5), // B2 pass -> C1+
    ]);
    expect(r.result).toBe("C1+");
    expect(r.totalAnswered).toBe(20);
  });
});

describe("simulate — placement scenarios", () => {
  it("perfect A1, fail A2 -> places at A1", () => {
    const r = simulate([...level(5), ...level(2)]);
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(10);
    expect(r.stats.A1.c).toBe(5);
    expect(r.stats.A2.c).toBe(2);
  });

  it("pass A1, pass A2, fail B1 -> places at A2", () => {
    const r = simulate([...level(4), ...level(3), ...level(1)]);
    expect(r.result).toBe("A2");
    expect(r.totalAnswered).toBe(15);
  });

  it("pass A1, A2, B1, fail B2 -> places at B1", () => {
    const r = simulate([...level(5), ...level(4), ...level(3), ...level(2)]);
    expect(r.result).toBe("B1");
    expect(r.totalAnswered).toBe(20);
  });

  it("0/5 at A1 -> places at A1 (no level passed)", () => {
    const r = simulate(level(0));
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(5);
  });
});

describe("simulate — exact threshold edges", () => {
  it("3 of 5 (= 60%) passes the level", () => {
    const r = simulate([...level(3), ...level(2)]);
    // A1 passed (3/5), A2 failed (2/5) -> A1.
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(10);
  });

  it("2 of 5 (= 40%) fails the level", () => {
    const r = simulate(level(2));
    expect(r.result).toBe("A1");
  });
});

describe("simulate — incomplete sequences", () => {
  it("returns highest-passed estimate when input runs out mid-level", () => {
    // 3 correct at A1 but levelComplete never set -> A1 still passing best estimate.
    const r = simulate([
      { correct: true, levelComplete: false },
      { correct: true, levelComplete: false },
      { correct: true, levelComplete: false },
    ]);
    expect(r.totalAnswered).toBe(3);
    // A1 has 3/3 = 100% so passes -> result is A1.
    expect(r.result).toBe("A1");
  });

  it("returns A1 by default when no answers were given", () => {
    const r = simulate([]);
    expect(r.result).toBe("A1");
    expect(r.totalAnswered).toBe(0);
  });
});
