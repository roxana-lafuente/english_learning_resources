import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

const TOPIC_SLUG = "greetings-and-introductions";
const LESSON_SLUG = "greetings";

const MATCHING_EXERCISE = {
  id: "ex-matching",
  type: "matching",
  question: "Match the greeting with the correct situation.",
  options: {
    pairs: [
      { left: "Hello", right: "Greeting" },
      { left: "Bye", right: "Farewell" },
      { left: "Hi", right: "Greeting" },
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

async function mockMatchingApi(page: Page) {
  await page.route(`**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`, (route) =>
    route.fulfill({ json: { total: 1, exercises: [MATCHING_EXERCISE] } })
  );

  await page.route("**/api/v1/exercises/*/submit", (route) =>
    route.fulfill({
      json: { is_correct: true, correct_answer: "matched", explanation: "Well done!" },
    })
  );
}

test.describe("Matching Exercise E2E", () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ context, page }) => {
    await injectSession(context);
    await mockMatchingApi(page);
    await page.goto(`/learn/${TOPIC_SLUG}/lessons/${LESSON_SLUG}`);
  });

  test("user matches all pairs correctly", async ({ page }) => {
    // 1. Hello -> Greeting
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();
    await expect(page.getByRole("button", { name: "Hello", exact: true })).toHaveClass(/opacity-60/);

    // 2. Bye -> Farewell
    await page.getByRole("button", { name: "Bye", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();
    await expect(page.getByRole("button", { name: "Bye", exact: true })).toHaveClass(/opacity-60/);

    // 3. Hi -> Greeting
    await page.getByRole("button", { name: "Hi", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();

    // Check answer button should be enabled now
    const checkBtn = page.getByRole("button", { name: /check answer/i });
    await expect(checkBtn).toBeEnabled();
    await checkBtn.click();

    // Verify feedback
    await expect(page.getByText(/correct!/i)).toBeVisible();
  });

  test("user tries a wrong match", async ({ page }) => {
    // Select wrong pair: Hello -> Farewell
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();

    // Selections should be cleared after delay (300ms)
    await expect(page.getByRole("button", { name: "Hello", exact: true })).not.toHaveClass(/border-\[rgb\(255,55,1\)\]/);
    await expect(page.getByRole("button", { name: "Farewell", exact: true })).not.toHaveClass(/border-\[rgb\(255,55,1\)\]/);

    // Check answer button should still be disabled
    await expect(page.getByRole("button", { name: /check answer/i })).toBeDisabled();
  });

  test("user mixes correct and incorrect attempts", async ({ page }) => {
    // 1. Correct match: Hello -> Greeting
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();
    await expect(page.getByRole("button", { name: "Hello", exact: true })).toHaveClass(/opacity-60/);

    // 2. Incorrect match: Bye -> Greeting (Greeting is NOT disabled yet because it's needed for 'Hi')
    await page.getByRole("button", { name: "Bye", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();
    
    // Should NOT be matched
    await expect(page.getByRole("button", { name: "Bye", exact: true })).not.toHaveClass(/opacity-60/);

    // Wait for timeout to clear selections
    await page.waitForTimeout(400);

    // 3. Complete the rest correctly
    await page.getByRole("button", { name: "Bye", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();
    await page.getByRole("button", { name: "Hi", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();

    await expect(page.getByRole("button", { name: /check answer/i })).toBeEnabled();
  });

  test("all matching attempts wrong initially", async ({ page }) => {
    // 1. Hello -> Farewell (Wrong)
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();
    await page.waitForTimeout(400);

    // 2. Bye -> Greeting (Wrong)
    await page.getByRole("button", { name: "Bye", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();
    await page.waitForTimeout(400);

    // 3. Hi -> Farewell (Wrong)
    await page.getByRole("button", { name: "Hi", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();
    await page.waitForTimeout(400);

    await expect(page.getByRole("button", { name: /check answer/i })).toBeDisabled();
    
    // Check no matches were made
    await expect(page.locator(".opacity-60")).toHaveCount(0);
  });

  test("user fails some matching attempts before succeeding", async ({ page }) => {
    // Attempt 1: Hello -> Farewell (Wrong)
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Farewell", exact: true }).click();
    await page.waitForTimeout(400);
    
    // Finally match one
    await page.getByRole("button", { name: "Hello", exact: true }).click();
    await page.getByRole("button", { name: "Greeting", exact: true }).click();
    await expect(page.getByRole("button", { name: "Hello", exact: true })).toHaveClass(/opacity-60/);
  });
});
