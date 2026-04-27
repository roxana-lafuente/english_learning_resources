import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const TOPIC_SLUG = "daily-standup";
const LESSON_SLUG = "intro";

const TOPIC_BASE = {
  id: "t-1",
  title: "Daily standup",
  slug: TOPIC_SLUG,
  description: "Practice daily standup conversations.",
  order_index: 1,
  lesson_count: 1,
  level: "A1",
  completed: false,
  total_exercises: 5,
  completed_exercises: 0,
};

const TOPIC_DETAIL = {
  topic_id: "t-1",
  topic_slug: TOPIC_SLUG,
  topic_title: "Daily standup",
  topic_description: "Practice daily standup conversations.",
  lessons: [
    {
      id: "l-1",
      slug: LESSON_SLUG,
      title: "Intro",
      difficulty_level: 1,
      exercise_count: 1,
      completed: false,
    },
  ],
};

// A single theory exercise — no typing needed, just click Finish.
const EXERCISE = {
  id: "ex-1",
  type: "theory",
  question: "Present Simple",
  content: "Use present simple for regular actions and facts.",
  options: {
    examples: [{ sentence: "I write code every day.", note: "Regular action" }],
  },
};

type StreakPayload = {
  current_streak: number;
  practiced_today: boolean;
  week_practiced: boolean[];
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

/**
 * Wires up all API routes needed for the learn flow.
 * The `streakBefore` / `streakAfter` payloads are served before and after
 * the lesson-complete POST fires respectively.
 */
async function mockLearnApi(
  page: Page,
  opts: {
    streakBefore: StreakPayload;
    streakAfter: StreakPayload;
    completionResponse?: Record<string, unknown>;
  }
) {
  let lessonCompleted = false;
  const completionResponse = opts.completionResponse ?? {};

  // Topics list — returns updated completed_exercises after the lesson is done
  await page.route("**/api/v1/topics", (route) =>
    route.fulfill({
      json: {
        topics: [
          { ...TOPIC_BASE, completed_exercises: lessonCompleted ? 1 : 0 },
        ],
        upcoming_topics: [],
        user_level: "A1",
      },
    })
  );

  // Topic detail — always the same
  await page.route(`**/api/v1/topics/${TOPIC_SLUG}/lessons`, (route) =>
    route.fulfill({ json: TOPIC_DETAIL })
  );

  // Exercises for the lesson
  await page.route(`**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`, (route) =>
    route.fulfill({ json: { total: 1, exercises: [EXERCISE] } })
  );

  // Submit answer (theory exercise auto-submits "understood")
  await page.route("**/api/v1/exercises/*/submit", (route) =>
    route.fulfill({
      json: { is_correct: true, correct_answer: "understood", explanation: "" },
    })
  );

  // Lesson complete — flip the flag so subsequent topic/streak fetches update
  await page.route(
    `**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/complete`,
    (route) => {
      lessonCompleted = true;
      route.fulfill({ status: 200, json: completionResponse });
    }
  );

  // Streak — switches payload once the lesson is marked complete
  await page.route("**/api/v1/streaks/me", (route) =>
    route.fulfill({
      json: lessonCompleted ? opts.streakAfter : opts.streakBefore,
    })
  );
}

/** Navigate the full learn flow: topics → topic detail → lesson → finish. */
async function completeLesson(page: Page) {
  await page.goto("/learn");
  await page.getByRole("link", { name: /daily standup/i }).click();
  await page.getByRole("link", { name: /intro/i }).click();

  // Theory exercise — click the Finish button (no typing needed)
  await page.getByRole("button", { name: /finish/i }).click();
  await expect(page.getByText("Lesson complete!")).toBeVisible();

  // Return to the topic detail page, then to the full topics list
  await page.getByRole("link", { name: /continue learning/i }).click();
  await page.getByRole("link", { name: /all topics/i }).click();
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

test.describe("Learn flow", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("user completes a lesson and continues an existing streak", async ({
    page,
  }) => {
    await mockLearnApi(page, {
      streakBefore: {
        current_streak: 3,
        practiced_today: false,
        week_practiced: [true, true, true, false, false, false, false],
      },
      streakAfter: {
        current_streak: 4,
        practiced_today: true,
        week_practiced: [true, true, true, true, false, false, false],
      },
    });

    await completeLesson(page);

    // Progress bar: 1 of 5 exercises done → 20 %
    await expect(page.locator('div[style*="width: 20%"]').first()).toBeVisible();

    // Streak badge is orange (practiced_today=true) and shows 4
    const streakBadge = page.getByTestId("streak-badge");
    await expect(streakBadge).toBeVisible();
    await expect(streakBadge).toContainText("4");
  });

  test("user completes a lesson and restarts a lapsed streak", async ({
    page,
  }) => {
    await mockLearnApi(page, {
      streakBefore: {
        current_streak: 0,
        practiced_today: false,
        week_practiced: Array(7).fill(false),
      },
      streakAfter: {
        current_streak: 1,
        practiced_today: true,
        week_practiced: [false, false, false, false, false, false, true],
      },
    });

    // Before the lesson the streak badge is gray (not practiced today) and shows 0
    await page.goto("/learn");
    const streakBadge = page.getByTestId("streak-badge");
    await expect(streakBadge).toContainText("0");

    await page.getByRole("link", { name: /daily standup/i }).click();
    await page.getByRole("link", { name: /intro/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();
    await expect(page.getByText("Lesson complete!")).toBeVisible();

    await page.getByRole("link", { name: /continue learning/i }).click();
    await page.getByRole("link", { name: /all topics/i }).click();

    // Progress bar moved to 20 %
    await expect(page.locator('div[style*="width: 20%"]').first()).toBeVisible();

    // Streak badge is now orange and shows 1
    const updatedBadge = page.getByTestId("streak-badge");
    await expect(updatedBadge).toBeVisible();
    await expect(updatedBadge).toContainText("1");
  });

  test("level-up modal appears when backend signals leveled_up", async ({
    page,
  }) => {
    const noStreak: StreakPayload = {
      current_streak: 0,
      practiced_today: false,
      week_practiced: Array(7).fill(false),
    };
    await mockLearnApi(page, {
      streakBefore: noStreak,
      streakAfter: noStreak,
      completionResponse: { leveled_up: true, new_level: "A2" },
    });

    await page.goto("/learn");
    await page.getByRole("link", { name: /daily standup/i }).click();
    await page.getByRole("link", { name: /intro/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    // Lesson completion screen is shown
    await expect(page.getByText("Lesson complete!")).toBeVisible();

    // Level-up modal appears on top
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.getByText("Level up")).toBeVisible();
    await expect(modal.getByRole("heading", { name: "A2" })).toBeVisible();
    await expect(modal.getByRole("button", { name: /Start A2/i })).toBeVisible();
  });

  test("level-up modal is not shown when backend does not signal leveled_up", async ({
    page,
  }) => {
    const noStreak: StreakPayload = {
      current_streak: 0,
      practiced_today: false,
      week_practiced: Array(7).fill(false),
    };
    await mockLearnApi(page, {
      streakBefore: noStreak,
      streakAfter: noStreak,
      completionResponse: { leveled_up: false, new_level: null },
    });

    await page.goto("/learn");
    await page.getByRole("link", { name: /daily standup/i }).click();
    await page.getByRole("link", { name: /intro/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Lesson complete!")).toBeVisible();
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
});
