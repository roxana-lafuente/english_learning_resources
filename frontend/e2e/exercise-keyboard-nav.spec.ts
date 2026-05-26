import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

const TOPIC_SLUG = "greetings-and-introductions";
const LESSON_SLUG = "keyboard-nav-lesson";

const EXERCISE_1 = {
  id: "ex-kn-1",
  type: "multiple_choice",
  question: "What does 'hello' mean?",
  options: {
    options: [
      { key: "a", text: "Goodbye" },
      { key: "b", text: "Hello" },
      { key: "c", text: "Thank you" },
    ],
  },
};

const EXERCISE_2 = {
  id: "ex-kn-2",
  type: "multiple_choice",
  question: "What does 'bye' mean?",
  options: {
    options: [
      { key: "a", text: "Hello" },
      { key: "b", text: "Goodbye" },
      { key: "c", text: "Please" },
    ],
  },
};

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "test@example.com",
      name: "Test User",
    }),
  ]);
}

test.describe("Exercise keyboard navigation", () => {
  test.beforeEach(async ({ context, page }) => {
    await injectSession(context);

    await page.route(`**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`, (route) =>
      route.fulfill({
        json: { total: 2, exercises: [EXERCISE_1, EXERCISE_2] },
      })
    );

    await page.route("**/api/v1/exercises/*/submit", (route) =>
      route.fulfill({
        json: {
          is_correct: true,
          correct_answer: "b",
          explanation: "Hello means hello.",
        },
      })
    );

    await page.goto(`/learn/${TOPIC_SLUG}/lessons/${LESSON_SLUG}`);
    await expect(page.getByText(EXERCISE_1.question)).toBeVisible();
    // Submit the answer so feedback is showing
    await page.keyboard.press("b");
    await expect(page.getByText(/correct!/i)).toBeVisible();
  });

  test("Space does not advance to the next exercise after answering", async ({
    page,
  }) => {
    await page.keyboard.press("Space");
    await expect(page.getByText(/correct!/i)).toBeVisible();
    await expect(
      page.getByText(EXERCISE_1.question)
    ).toBeVisible();
  });

  test("letter keys do not advance to the next exercise after answering", async ({
    page,
  }) => {
    for (const key of ["a", "b", "c", "x", "z"]) {
      await page.keyboard.press(key);
    }
    await expect(page.getByText(/correct!/i)).toBeVisible();
    await expect(page.getByText(EXERCISE_1.question)).toBeVisible();
  });

  test("arrow keys do not advance to the next exercise after answering", async ({
    page,
  }) => {
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText(/correct!/i)).toBeVisible();
    await expect(page.getByText(EXERCISE_1.question)).toBeVisible();
  });

  test("Tab does not advance to the next exercise after answering", async ({
    page,
  }) => {
    await page.keyboard.press("Tab");
    await expect(page.getByText(/correct!/i)).toBeVisible();
    await expect(page.getByText(EXERCISE_1.question)).toBeVisible();
  });

  test("Enter advances to the next exercise after answering", async ({
    page,
  }) => {
    await page.keyboard.press("Enter");
    await expect(page.getByText(EXERCISE_2.question)).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/correct!/i)).not.toBeVisible();
  });
});
