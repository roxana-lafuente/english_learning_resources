import { expect, test } from "@playwright/test";

// Credentials understood by the mock backend (see e2e/mock-backend.mjs).
const NEW_EMAIL = "signup-new@example.com";
const NEW_PASSWORD = "newpassword123";
const EXISTING_EMAIL = "signup-existing@example.com";
const WEAK_PASSWORD = "abc"; // shorter than 8 characters
const NUMERIC_PASSWORD = "12345678"; // all-numeric, rejected as too weak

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

  test("new email signs up and redirects to /onboarding", async ({ page }) => {
    // New users have no level — mock auth/me so onboarding shows the choose screen
    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: "00000000-0000-0000-0000-000000000020",
          email: NEW_EMAIL,
          name: "New User",
          native_language: null,
          provider: null,
          subscription_status: "free",
          level: null,
        },
      })
    );

    await fillSignupForm(page, {
      name: "New User",
      email: NEW_EMAIL,
      password: NEW_PASSWORD,
      confirm: NEW_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page).toHaveURL(/\/onboarding/, { timeout: 10_000 });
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

  test("password shorter than 8 characters shows too-short error", async ({ page }) => {
    await fillSignupForm(page, {
      name: "Test User",
      email: NEW_EMAIL,
      password: WEAK_PASSWORD,
      confirm: WEAK_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(/at least 8 characters/i);
  });

  test("all-numeric password shows too-weak error", async ({ page }) => {
    await fillSignupForm(page, {
      name: "Test User",
      email: NEW_EMAIL,
      password: NUMERIC_PASSWORD,
      confirm: NUMERIC_PASSWORD,
    });
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(/at least one letter/i);
  });
});

// ---------------------------------------------------------------------------
// Direct signup (no plan) — redirects to /learn, no buyer-intent
// ---------------------------------------------------------------------------

test.describe("Signup — direct (no plan)", () => {
  test("signing up without a plan redirects to /learn and does not call intent API", async ({
    page,
  }) => {
    let intentCalled = false;
    await page.route("**/api/v1/users/me/intent", (route) => {
      intentCalled = true;
      route.fulfill({ status: 204, body: "" });
    });

    await page.goto("/signup");

    // No plan banner should be shown.
    await expect(page.getByText(/signing up for/i)).not.toBeVisible();

    await page.getByLabel("Name").fill("Direct User");
    await page.getByLabel("Email").fill(NEW_EMAIL);
    await page.getByLabel("Password", { exact: true }).fill(NEW_PASSWORD);
    await page.getByLabel("Confirm password").fill(NEW_PASSWORD);
    await page.getByRole("button", { name: /create account/i }).click();

    await page.waitForURL("**/learn", { timeout: 10_000 });

    // Intent API must NOT have been called.
    expect(intentCalled).toBe(false);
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
