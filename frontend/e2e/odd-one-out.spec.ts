import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

const TOPIC_SLUG = "greetings-and-introductions";
const LESSON_SLUG = "odd-one-out-lesson";

// Correct answer is "dog" (key "c"). Tests verify that both paths submit the
// word text — never the key letter — matching the backend's correct_answer.
const EXERCISE = {
  id: "ex-odd-1",
  type: "odd_one_out",
  question: "Which one does NOT belong?",
  options: {
    options: [
      { key: "a", text: "desk" },
      { key: "b", text: "computer" },
      { key: "c", text: "dog" },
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

test.describe("Odd one out exercise", () => {
  test.beforeEach(async ({ context, page }) => {
    await injectSession(context);

    await page.route(`**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`, (route) =>
      route.fulfill({ json: { total: 1, exercises: [EXERCISE] } })
    );

    await page.route("**/api/v1/exercises/*/submit", (route) =>
      route.fulfill({
        json: {
          is_correct: true,
          correct_answer: "dog",
          explanation: "A dog is not found in a typical office.",
        },
      })
    );

    await page.goto(`/learn/${TOPIC_SLUG}/lessons/${LESSON_SLUG}`);
    await expect(page.getByText(EXERCISE.question)).toBeVisible();
  });

  test("clicking an option submits the word text, not the key letter", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "dog", exact: true }).click();

    const [request] = await Promise.all([
      page.waitForRequest("**/api/v1/exercises/*/submit"),
      page.getByRole("button", { name: /check answer/i }).click(),
    ]);

    const body = JSON.parse(request.postData() ?? "{}") as {
      user_answer: string;
    };
    expect(body.user_answer).toBe("dog");
    await expect(page.getByText(/correct!/i)).toBeVisible();
  });

  test("pressing the keyboard shortcut submits the word text, not the key letter", async ({
    page,
  }) => {
    const [request] = await Promise.all([
      page.waitForRequest("**/api/v1/exercises/*/submit"),
      page.keyboard.press("c"),
    ]);

    const body = JSON.parse(request.postData() ?? "{}") as {
      user_answer: string;
    };
    expect(body.user_answer).toBe("dog");
    await expect(page.getByText(/correct!/i)).toBeVisible();
  });
});
