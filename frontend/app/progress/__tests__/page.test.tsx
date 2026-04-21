import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ProgressPage from "../page";

vi.mock("next-auth/react", () => {
  const stableSession = { accessToken: "test-token", user: { name: "Test User" } };
  return {
    useSession: () => ({ data: stableSession, status: "authenticated" }),
  };
});

vi.mock("next/navigation", () => {
  const stableRouter = { replace: vi.fn() };
  return { useRouter: () => stableRouter };
});

vi.mock("@/components/layout/Header", () => ({ default: () => null }));

function makeProgressData(skillOverrides: object[] = []) {
  return {
    skills: [
      { skill: "grammar", correct: 0, total: 0, accuracy: null },
      { skill: "listening", correct: 0, total: 0, accuracy: null },
      { skill: "speaking", correct: 0, total: 0, accuracy: null },
      { skill: "reading", correct: 0, total: 0, accuracy: null },
      { skill: "writing", correct: 0, total: 0, accuracy: null },
      ...skillOverrides,
    ].slice(0, 5),
    streak: { current_streak: 0, practiced_today: false, week_practiced: [false, false, false, false, false, false, false] },
    leaderboard: { all_time_rank: null, weekly_rank: null },
  };
}

beforeEach(() => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => makeProgressData(),
  } as Response);
});

describe("ProgressPage", () => {
  it("renders skill names", async () => {
    render(<ProgressPage />);
    expect(await screen.findByText("Grammar")).toBeInTheDocument();
    expect(screen.getByText("Listening")).toBeInTheDocument();
  });

  it("shows 0% next to the progress bar when no exercises done", async () => {
    render(<ProgressPage />);
    const zeros = await screen.findAllByText("0%");
    expect(zeros.length).toBeGreaterThan(0);
  });

  it("shows percentage next to the progress bar when exercises done", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        skills: [
          { skill: "grammar", correct: 8, total: 10, accuracy: null },
          { skill: "listening", correct: 0, total: 0, accuracy: null },
          { skill: "speaking", correct: 0, total: 0, accuracy: null },
          { skill: "reading", correct: 0, total: 0, accuracy: null },
          { skill: "writing", correct: 0, total: 0, accuracy: null },
        ],
        streak: { current_streak: 0, practiced_today: false, week_practiced: Array(7).fill(false) },
        leaderboard: { all_time_rank: null, weekly_rank: null },
      }),
    } as Response);
    render(<ProgressPage />);
    expect(await screen.findByText("80%")).toBeInTheDocument();
  });

  it("shows accuracy badge only when percentage is above 0", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        skills: [
          { skill: "grammar", correct: 7, total: 10, accuracy: null },
          { skill: "listening", correct: 0, total: 0, accuracy: null },
          { skill: "speaking", correct: 0, total: 0, accuracy: null },
          { skill: "reading", correct: 0, total: 0, accuracy: null },
          { skill: "writing", correct: 0, total: 0, accuracy: null },
        ],
        streak: { current_streak: 0, practiced_today: false, week_practiced: Array(7).fill(false) },
        leaderboard: { all_time_rank: null, weekly_rank: null },
      }),
    } as Response);
    render(<ProgressPage />);
    expect(await screen.findByText("70% accuracy")).toBeInTheDocument();
    expect(screen.queryAllByText(/^0% accuracy$/)).toHaveLength(0);
  });

  it("shows 'No exercises yet' for skills with no data", async () => {
    render(<ProgressPage />);
    const labels = await screen.findAllByText("No exercises yet");
    expect(labels.length).toBeGreaterThan(0);
  });

  it("shows error message when API fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response);
    render(<ProgressPage />);
    expect(await screen.findByText(/could not load progress/i)).toBeInTheDocument();
  });
});
