import { expect, test } from "@playwright/test";

// Credentials understood by the mock backend (see e2e/mock-backend.mjs).
const NEW_EMAIL = "signup-new@example.com";
const NEW_PASSWORD = "newpassword123";
const EXISTING_EMAIL = "signup-existing@example.com";
const WEAK_PASSWORD = "abc"; // shorter than 8 characters

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

async function fillSignupForm(
  page: import("@playwright/test").Page,
  opts: { name?: string; email?: string; password?: string; confirm?: string }
) {
  if (opts.name !== undefined)
    await page.getByLabel("Name").fill(opts.name);
  if (opts.email !== undefined)
    await page.getByLabel("Email").fill(opts.email);
  if (opts.password !== undefined)
    await page.getByLabel("Password", { exact: true }).fill(opts.password);
  if (opts.confirm !== undefined)
    await page.getByLabel("Confirm password").fill(opts.confirm);
}

// ---------------------------------------------------------------------------
// Email / password form
// ---------------------------------------------------------------------------

test.describe("Signup — email/password form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/signup");
  });

  test("non-email address is blocked by the browser before reaching the server", async ({
    page,
  }) => {
    await fillSignupForm(page, {
      name: "Test User",
      email: "not-an-email",
      password: NEW_PASSWORD,
      confirm: NEW_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    // Browser constraint validation blocks submission — no error alert from our JS.
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).not.toBeAttached({ timeout: 2_000 });
    await expect(page).toHaveURL(/\/signup/);
  });

  test("existing email shows error", async ({ page }) => {
    await fillSignupForm(page, {
      name: "Test User",
      email: EXISTING_EMAIL,
      password: NEW_PASSWORD,
      confirm: NEW_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(/already exists/i);
  });

  test("new email signs up and redirects to /welcome", async ({ page }) => {
    await fillSignupForm(page, {
      name: "New User",
      email: NEW_EMAIL,
      password: NEW_PASSWORD,
      confirm: NEW_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page).toHaveURL(/\/welcome/, { timeout: 10_000 });
  });

  test("empty password is blocked by the browser before reaching the server", async ({
    page,
  }) => {
    await fillSignupForm(page, { name: "Test User", email: NEW_EMAIL });
    // Leave password and confirm empty.
    await page.getByRole("button", { name: /create account/i }).click();

    // Browser required-field validation blocks submission.
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).not.toBeAttached({ timeout: 2_000 });
    await expect(page).toHaveURL(/\/signup/);
  });

  test("weak password shows error", async ({ page }) => {
    await fillSignupForm(page, {
      name: "Test User",
      email: NEW_EMAIL,
      password: WEAK_PASSWORD,
      confirm: WEAK_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// OAuth buttons
// ---------------------------------------------------------------------------

test.describe("Signup — OAuth buttons", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/signup");
  });

  test("Continue with Google initiates Google OAuth redirect", async ({
    page,
  }) => {
    let googleRedirectSeen = false;
    await page.route("https://accounts.google.com/**", async (route) => {
      googleRedirectSeen = true;
      await route.abort();
    });

    await page.getByRole("button", { name: /continue with google/i }).click();

    await expect
      .poll(() => googleRedirectSeen, { timeout: 5_000 })
      .toBe(true);
  });

  test("Continue with Microsoft initiates Microsoft OAuth redirect", async ({
    page,
  }) => {
    let microsoftRedirectSeen = false;
    await page.route("https://login.microsoftonline.com/**", async (route) => {
      microsoftRedirectSeen = true;
      await route.abort();
    });

    await page
      .getByRole("button", { name: /continue with microsoft/i })
      .click();

    await expect
      .poll(() => microsoftRedirectSeen, { timeout: 5_000 })
      .toBe(true);
  });
});
