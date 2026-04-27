import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TopicsPage from "../page";

// ---------------------------------------------------------------------------
// Module mocks
// ---------------------------------------------------------------------------

vi.mock("next-auth/react", () => {
  const stableSession = { accessToken: "test-token", user: { name: "Test User" } };
  return {
    useSession: () => ({ data: stableSession, status: "authenticated" }),
  };
});

const mockReplace = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

vi.mock("@/components/layout/Header", () => ({ default: () => null }));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeTopic(overrides: object) {
  return {
    id: "t1",
    title: "Greetings and Introductions",
    slug: "greetings-and-introductions-a1",
    description: "Learn to greet people.",
    description_es: null,
    order_index: 1,
    lesson_count: 3,
    level: "A1",
    completed: false,
    total_exercises: 100,
    completed_exercises: 0,
    is_premium: false,
    ...overrides,
  };
}

function mockFetch(topics: object[], options?: { upcomingTopics?: object[]; subscriptionStatus?: string; userLevel?: string | null }) {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      topics,
      upcoming_topics: options?.upcomingTopics ?? [],
      user_subscription_status: options?.subscriptionStatus ?? "free",
      user_level: options?.userLevel !== undefined ? options.userLevel : "A1",
    }),
  } as Response);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

beforeEach(() => {
  global.fetch = vi.fn();
  mockReplace.mockClear();
});

describe("TopicsPage", () => {
  it("shows a progress bar and percentage for a topic with partial progress", async () => {
    mockFetch([makeTopic({ total_exercises: 100, completed_exercises: 40 })]);
    render(<TopicsPage />);

    // Multiple elements may show the same % (level bar + topic card bar)
    expect(await screen.findAllByText(/40%/)).not.toHaveLength(0);
    const bars = document.querySelectorAll("[style*='width: 40%']");
    expect(bars.length).toBeGreaterThan(0);
  });

  it("shows 0% when no exercises are completed", async () => {
    mockFetch([makeTopic({ total_exercises: 100, completed_exercises: 0 })]);
    render(<TopicsPage />);

    await screen.findByText("Greetings and Introductions");
    const bars = document.querySelectorAll("[style*='width: 0%']");
    expect(bars.length).toBeGreaterThan(0);
  });

  it("shows 100% for a completed topic", async () => {
    mockFetch([makeTopic({ total_exercises: 50, completed_exercises: 50, completed: true })]);
    render(<TopicsPage />);

    expect(await screen.findAllByText(/100%/)).not.toHaveLength(0);
    const bars = document.querySelectorAll("[style*='width: 100%']");
    expect(bars.length).toBeGreaterThan(0);
  });

  it("shows 0% bar when total_exercises is zero", async () => {
    mockFetch([makeTopic({ total_exercises: 0, completed_exercises: 0 })]);
    render(<TopicsPage />);

    await screen.findByText("Greetings and Introductions");
    const bars = document.querySelectorAll("[style*='width: 0%']");
    expect(bars.length).toBeGreaterThan(0);
  });

  it("renders topic titles", async () => {
    mockFetch([
      makeTopic({ id: "t1", title: "Greetings and Introductions" }),
      makeTopic({ id: "t2", title: "Daily standup", slug: "daily-standup-a1" }),
    ]);
    render(<TopicsPage />);

    expect(await screen.findByText("Greetings and Introductions")).toBeInTheDocument();
    expect(await screen.findByText("Daily standup")).toBeInTheDocument();
  });

  it("shows completed badge for a completed topic", async () => {
    mockFetch([makeTopic({ completed: true, completed_exercises: 100, total_exercises: 100 })]);
    render(<TopicsPage />);

    expect(await screen.findByText(/completed/i)).toBeInTheDocument();
  });

  it("shows error message when the API fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response);
    render(<TopicsPage />);

    expect(await screen.findByText(/could not load topics/i)).toBeInTheDocument();
  });

  it("redirects to the level test when user_level is null", async () => {
    mockFetch([], { userLevel: null });
    render(<TopicsPage />);

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/english-for-developers-level-test");
    });
  });

  it("does not redirect when user_level is set", async () => {
    mockFetch([makeTopic({})], { userLevel: "A1" });
    render(<TopicsPage />);

    await screen.findByText("Greetings and Introductions");
    expect(mockReplace).not.toHaveBeenCalledWith("/english-for-developers-level-test");
  });
});
