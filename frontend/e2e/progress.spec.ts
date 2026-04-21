import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const PROGRESS_WITH_ATTEMPTS = {
  skills: [
    { skill: "grammar", correct: 14, total: 20, accuracy: 85 },
    { skill: "listening", correct: 8, total: 10, accuracy: 90 },
    { skill: "speaking", correct: 0, total: 0, accuracy: null },
    { skill: "reading", correct: 18, total: 22, accuracy: 95 },
    { skill: "writing", correct: 5, total: 15, accuracy: 70 },
  ],
  streak: {
    current_streak: 5,
    practiced_today: true,
    week_practiced: [true, true, true, true, true, false, false],
  },
  leaderboard: {
    all_time_rank: 3,
    weekly_rank: 1,
  },
};

const PROGRESS_NO_ATTEMPTS = {
  skills: [
    { skill: "grammar", correct: 0, total: 0, accuracy: null },
    { skill: "listening", correct: 0, total: 0, accuracy: null },
    { skill: "speaking", correct: 0, total: 0, accuracy: null },
    { skill: "reading", correct: 0, total: 0, accuracy: null },
    { skill: "writing", correct: 0, total: 0, accuracy: null },
  ],
  streak: {
    current_streak: 0,
    practiced_today: false,
    week_practiced: Array(7).fill(false),
  },
  leaderboard: {
    all_time_rank: 7,
    weekly_rank: 7,
  },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "good@example.com",
      name: "Good User",
    }),
  ]);
}

interface ProgressPayload {
  skills: {
    skill: string;
    correct: number;
    total: number;
    accuracy: number | null;
  }[];
  streak: {
    current_streak: number;
    practiced_today: boolean;
    week_practiced: boolean[];
  };
  leaderboard: {
    all_time_rank: number | null;
    weekly_rank: number | null;
  };
}

async function mockProgressApi(page: Page, payload: ProgressPayload) {
  await page.route("**/api/v1/progress/me", (route) =>
    route.fulfill({ json: payload })
  );
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

test.describe("Progress page", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("shows all five skill bars", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    for (const skill of ["Grammar", "Listening", "Speaking", "Reading", "Writing"]) {
      await expect(page.getByText(skill, { exact: true }).first()).toBeVisible();
    }
  });

  test("shows percentage for skills with attempts", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // Grammar: 14/20 → 70%
    const skillsSection = page.locator("section").filter({ hasText: /Skills/i });
    await expect(skillsSection.getByText("70%").first()).toBeVisible();
    // Listening: 8/10 → 80%
    await expect(skillsSection.getByText("80%").first()).toBeVisible();
  });

  test("shows 'No exercises yet' for speaking (zero attempts)", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    await expect(page.getByText("No exercises yet")).toBeVisible();
  });

  test("shows current streak count", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // The streak section contains a "5" (current_streak: 5)
    const streakSection = page.locator("section").filter({ hasText: /Streak/i });
    await expect(streakSection.getByText("5")).toBeVisible();
  });

  test("streak flame icon is orange when practiced today", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // The streak number is rendered in text-orange-500 when practiced_today is true
    await expect(page.locator(".text-orange-500").filter({ hasText: "5" })).toBeVisible();
  });

  test("streak flame icon is gray when not practiced today", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_NO_ATTEMPTS);
    await page.goto("/progress");

    await expect(page.locator(".text-neutral-400").filter({ hasText: "0" }).first()).toBeVisible();
  });

  test("shows all-time rank as ordinal", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // all_time_rank: 3 → "3rd"
    await expect(page.getByText("3rd")).toBeVisible();
  });

  test("shows weekly rank as ordinal", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // weekly_rank: 1 → "1st"
    await expect(page.getByText("1st")).toBeVisible();
  });

  test("progress link is visible in nav when authenticated", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    await expect(page.getByRole("link", { name: /progress/i })).toBeVisible();
  });

  test("shows week practice grid in streak section", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // 5 practiced days → 5 orange circles in the streak section
    const streakSection = page.locator("section").filter({ hasText: /Streak/i });
    const orangeCircles = streakSection.locator(".bg-orange-500");
    await expect(orangeCircles).toHaveCount(5);
  });

  test("completing a comprehensive lesson updates the dashboard", async ({ page }) => {
    // 1. Initial state: no progress
    await mockProgressApi(page, PROGRESS_NO_ATTEMPTS);
    await page.goto("/progress");
    await expect(page.getByText("No exercises yet")).toHaveCount(5);

    // 2. Simulate completing a lesson with all skills
    const updatedProgress: ProgressPayload = {
      skills: [
        { skill: "grammar", correct: 3, total: 3, accuracy: 100 },
        { skill: "listening", correct: 1, total: 1, accuracy: 100 },
        { skill: "speaking", correct: 0, total: 0, accuracy: null },
        { skill: "reading", correct: 2, total: 2, accuracy: 100 },
        { skill: "writing", correct: 2, total: 2, accuracy: 100 },
      ],
      streak: {
        current_streak: 1,
        practiced_today: true,
        week_practiced: [true, false, false, false, false, false, false],
      },
      leaderboard: {
        all_time_rank: 1,
        weekly_rank: 1,
      },
    };

    // Update the mock
    await mockProgressApi(page, updatedProgress);

    // 3. Navigate back to progress and verify updates
    await page.goto("/progress");

    // Verify skill percentages (3/3=100%, 1/1=100%, 2/2=100%)
    const skillsSection = page.locator("section").filter({ hasText: /Skills/i });
    await expect(skillsSection.getByText("100%").first()).toBeVisible();

    // Speaking should still say "No exercises yet"
    const speakingSection = page.locator("div").filter({ hasText: "Speaking" }).filter({ hasText: "No exercises yet" }).last();
    await expect(speakingSection).toBeVisible();

    // Streak should show 1
    const streakSection = page.locator("section").filter({ hasText: /Streak/i });
    await expect(streakSection.getByText("1")).toBeVisible();
  });

  test("shows accuracy badge for skills with attempts", async ({ page }) => {
    await mockProgressApi(page, PROGRESS_WITH_ATTEMPTS);
    await page.goto("/progress");

    // Grammar: 14/20 → 70% accuracy badge
    await expect(page.getByText(/70% accuracy/)).toBeVisible();
    // Listening: 8/10 → 80% accuracy badge
    await expect(page.getByText(/80% accuracy/)).toBeVisible();
  });
});
