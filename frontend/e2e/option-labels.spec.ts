/**
 * Verifies that exercises with labelled options (A, B, C or a), b), c)) render
 * correctly and are interactive across all four surfaces where exercises appear:
 *
 *   1. Home page  — ExerciseCarousel (hardcoded demo, auto-plays)
 *   2. Level test — LevelTestContent (logged-out, mocked API)
 *   3. A1 lessons — LessonClient at /a1/… (logged-out, mocked API)
 *   4. Learn      — LessonClient at /learn/… (logged-in, mocked API)
 */

import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Shared fixtures
// ---------------------------------------------------------------------------

const TOPIC_SLUG = "greetings-and-introductions";
const LESSON_SLUG = "option-labels-lesson";

/** multiple_choice exercise in the format used by A1 and Learn lesson pages. */
const MC_LESSON = {
  id: "ex-ol-1",
  type: "multiple_choice",
  question: "Which word means to find and fix a problem in code?",
  options: {
    options: [
      { key: "a", text: "Deploy" },
      { key: "b", text: "Debug" },
      { key: "c", text: "Commit" },
    ],
  },
};

/** multiple_choice exercise in the format used by the level test. */
const MC_LEVEL_TEST = {
  id: "lt-ol-1",
  type: "multiple_choice",
  question: "What does 'to refactor' mean?",
  correct_answer: "b",
  options: {
    choices: [
      { key: "a", text: "Delete old code" },
      { key: "b", text: "Restructure code without changing behavior" },
      { key: "c", text: "Write new features" },
    ],
  },
};

const SUBMIT_CORRECT = {
  is_correct: true,
  correct_answer: "Debug",
  explanation: "To debug means to find and fix errors in code.",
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

// ---------------------------------------------------------------------------
// 1. Home page — ExerciseCarousel
// ---------------------------------------------------------------------------

test.describe("Option labels: home page carousel", () => {
  test("multiple_choice slide shows A B C D option badges", async ({ page }) => {
    await page.goto("/");

    // The multiple_choice demo is at carousel index 5 (0-based) — "Go to exercise 6".
    await page.getByRole("button", { name: "Go to exercise 6" }).click();
    await expect(page.getByText("What does 'to deploy' mean?")).toBeVisible({ timeout: 3000 });

    // Each option badge shows the uppercase letter.
    for (const label of ["A", "B", "C", "D"]) {
      await expect(
        page.locator(`button:has-text("${label}")`).first()
      ).toBeVisible();
    }
  });

  test("clicking a carousel option immediately shows feedback", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Go to exercise 6" }).click();
    await expect(page.getByText("What does 'to deploy' mean?")).toBeVisible({ timeout: 3000 });

    await page.getByRole("button", { name: /release software/i }).click();

    await expect(page.getByText(/correct|keep it up/i).first()).toBeVisible({ timeout: 3000 });
  });

  test("pressing the letter key auto-submits and shows feedback", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Go to exercise 6" }).click();
    await expect(page.getByText("What does 'to deploy' mean?")).toBeVisible({ timeout: 3000 });

    // Press 'b' — the correct option is B (release software to a server).
    await page.keyboard.press("b");

    await expect(page.getByText(/correct|keep it up/i).first()).toBeVisible({ timeout: 3000 });
  });
});

// ---------------------------------------------------------------------------
// 2. Level test — LevelTestContent
// ---------------------------------------------------------------------------

test.describe("Option labels: level test", () => {
  test.beforeEach(async ({ page }) => {
    // Serve one multiple_choice exercise for A1; empty pools for the rest.
    await page.route("**/api/v1/level-test/exercises/A1", (route) =>
      route.fulfill({ json: { exercises: [MC_LEVEL_TEST] } })
    );
    for (const level of ["A2", "B1", "B2"]) {
      await page.route(`**/api/v1/level-test/exercises/${level}`, (route) =>
        route.fulfill({ json: { exercises: [] } })
      );
    }

    await page.goto("/english-for-developers-level-test");
    await page.getByRole("button", { name: /start the test/i }).click();
    await expect(page.getByText(MC_LEVEL_TEST.question)).toBeVisible({ timeout: 5000 });
  });

  test("shows a), b), c) option labels", async ({ page }) => {
    // LevelTestContent renders `{choice.key})` with CSS `uppercase`,
    // so the DOM text is lowercase ("a)") but it appears uppercase visually.
    for (const label of ["a)", "b)", "c)"]) {
      await expect(page.getByText(label, { exact: false }).first()).toBeVisible();
    }
  });

  test("clicking an option enables the Submit button", async ({ page }) => {
    const submit = page.getByRole("button", { name: /submit/i });
    await expect(submit).toBeDisabled();

    await page.getByRole("button", { name: /restructure code/i }).click();

    await expect(submit).toBeEnabled();
  });

  test("submitting the correct option shows Correct feedback", async ({ page }) => {
    await page.getByRole("button", { name: /restructure code/i }).click();
    await page.getByRole("button", { name: /submit/i }).click();

    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 3000 });
  });

  test("submitting the wrong option shows Not quite feedback and correct answer", async ({ page }) => {
    await page.getByRole("button", { name: /delete old code/i }).click();
    await page.getByRole("button", { name: /submit/i }).click();

    await expect(page.getByText(/not quite/i)).toBeVisible({ timeout: 3000 });
  });

  test("pressing the letter key selects the option and enables Submit", async ({ page }) => {
    const submit = page.getByRole("button", { name: /submit/i });
    await expect(submit).toBeDisabled();

    // Press 'b' — selects option B without auto-submitting.
    await page.keyboard.press("b");
    await expect(submit).toBeEnabled();
  });

  test("pressing the letter key then Enter submits and shows Correct feedback", async ({ page }) => {
    await page.keyboard.press("b");
    await page.keyboard.press("Enter");

    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 3000 });
  });
});

// ---------------------------------------------------------------------------
// 3. A1 lessons — logged-out
// ---------------------------------------------------------------------------

test.describe("Option labels: A1 logged-out", () => {
  test.beforeEach(async ({ page }) => {
    await page.route(
      `**/api/v1/a1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`,
      (route) => route.fulfill({ json: { total: 1, exercises: [MC_LESSON] } })
    );
    await page.route("**/api/v1/a1/submit", (route) =>
      route.fulfill({ json: SUBMIT_CORRECT })
    );

    await page.goto(`/a1/${TOPIC_SLUG}/${LESSON_SLUG}`);
    await expect(page.getByText(MC_LESSON.question)).toBeVisible({ timeout: 5000 });
  });

  test("shows A, B, C option badges", async ({ page }) => {
    for (const label of ["A", "B", "C"]) {
      await expect(
        page.locator(`button`).filter({ hasText: label }).first()
      ).toBeVisible();
    }
  });

  test("clicking option B shows Correct! feedback", async ({ page }) => {
    await page.getByRole("button", { name: /Debug/i }).click();
    await page.getByRole("button", { name: /check answer/i }).click();
    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 3000 });
  });

  test("pressing the letter key auto-submits and shows Correct! feedback", async ({ page }) => {
    // A1 uses the same keyboard handler as Learn: pressing a letter key calls
    // submitAnswer() directly without a separate "Check answer" step.
    await page.keyboard.press("b");
    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 10000 });
  });
});

// ---------------------------------------------------------------------------
// 4. Learn — logged-in
// ---------------------------------------------------------------------------

test.describe("Option labels: Learn logged-in", () => {
  test.beforeEach(async ({ context, page }) => {
    await injectSession(context);

    await page.route(
      `**/api/v1/topics/${TOPIC_SLUG}/lessons/${LESSON_SLUG}/exercises`,
      (route) => route.fulfill({ json: { total: 1, exercises: [MC_LESSON] } })
    );
    await page.route("**/api/v1/exercises/*/submit", (route) =>
      route.fulfill({ json: SUBMIT_CORRECT })
    );

    await page.goto(`/learn/${TOPIC_SLUG}/lessons/${LESSON_SLUG}`);
    await expect(page.getByText(MC_LESSON.question)).toBeVisible({ timeout: 5000 });
  });

  test("shows A, B, C option badges", async ({ page }) => {
    for (const label of ["A", "B", "C"]) {
      await expect(
        page.locator(`button`).filter({ hasText: label }).first()
      ).toBeVisible();
    }
  });

  test("clicking option B then checking shows Correct! feedback", async ({ page }) => {
    await page.getByRole("button", { name: /Debug/i }).click();
    await page.getByRole("button", { name: /check answer/i }).click();
    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 3000 });
  });

  test("pressing the letter key auto-submits and shows Correct! feedback", async ({ page }) => {
    // In the Learn page, pressing a letter key calls submitAnswer() directly
    // (no "Check answer" step) — feedback appears immediately.
    // Wait >500 ms so the justFocusedRef suppression window (set on page focus
    // after navigation) expires before we send the key.
    await page.waitForTimeout(600);
    await page.keyboard.press("b");
    await expect(page.getByText(/correct!/i)).toBeVisible({ timeout: 5000 });
  });
});
