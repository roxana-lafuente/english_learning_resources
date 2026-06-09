import { expect, test } from "@playwright/test";

// ---------------------------------------------------------------------------
// Forgot password link on login page
// ---------------------------------------------------------------------------

test.describe("Login page — forgot password link", () => {
  test("displays a 'Forgot your password?' link", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("link", { name: /forgot your password/i })
    ).toBeVisible();
  });

  test("'Forgot your password?' link navigates to /forgot-password", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByRole("link", { name: /forgot your password/i }).click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });
});

// ---------------------------------------------------------------------------
// /forgot-password page
// ---------------------------------------------------------------------------

test.describe("/forgot-password page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/forgot-password");
  });

  test("renders the page heading and email field", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /reset your password/i })
    ).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
  });

  test("renders a 'Send reset link' submit button", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: /send reset link/i })
    ).toBeVisible();
  });

  test("shows success message after submitting a registered email", async ({
    page,
  }) => {
    await page.getByLabel(/email/i).fill("good@example.com");
    await page.getByRole("button", { name: /send reset link/i }).click();
    await expect(page.locator('[role="status"]')).toBeVisible();
    await expect(page.locator('[role="status"]')).toContainText(
      /check your inbox/i
    );
  });

  test("shows the same success message for an unknown email (no enumeration)", async ({
    page,
  }) => {
    await page.getByLabel(/email/i).fill("unknown@example.com");
    await page.getByRole("button", { name: /send reset link/i }).click();
    await expect(page.locator('[role="status"]')).toBeVisible();
    await expect(page.locator('[role="status"]')).toContainText(
      /check your inbox/i
    );
  });

  test("has a 'Log in' back-link pointing to /login", async ({ page }) => {
    await expect(page.getByRole("link", { name: /log in/i })).toHaveAttribute(
      "href",
      "/login"
    );
  });
});

// ---------------------------------------------------------------------------
// /reset-password page
// ---------------------------------------------------------------------------

test.describe("/reset-password page — valid token", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/reset-password?token=valid-reset-token");
  });

  test("renders the page heading and password fields", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /set a new password/i })
    ).toBeVisible();
    await expect(page.getByLabel(/^password$/i)).toBeVisible();
    await expect(page.getByLabel(/confirm password/i)).toBeVisible();
  });

  test("shows error when passwords do not match", async ({ page }) => {
    await page.getByLabel(/^password$/i).fill("newpassword1");
    await page.getByLabel(/confirm password/i).fill("different123");
    await page.getByRole("button", { name: /set new password/i }).click();
    await expect(
      page.locator('[role="alert"]:not(#__next-route-announcer__)')
    ).toContainText(/do not match/i);
  });

  test("redirects to /login on successful password reset", async ({ page }) => {
    await page.getByLabel(/^password$/i).fill("newpassword1");
    await page.getByLabel(/confirm password/i).fill("newpassword1");
    await page.getByRole("button", { name: /set new password/i }).click();
    await expect(page).toHaveURL(/\/login/);
  });
});

test.describe("/reset-password page — invalid token", () => {
  test("shows 'Invalid reset link' error for a garbage token", async ({
    page,
  }) => {
    await page.goto("/reset-password?token=garbage-token-xyz");
    await page.getByLabel(/^password$/i).fill("newpassword1");
    await page.getByLabel(/confirm password/i).fill("newpassword1");
    await page.getByRole("button", { name: /set new password/i }).click();
    await expect(
      page.locator('[role="alert"]:not(#__next-route-announcer__)')
    ).toContainText(/invalid reset link/i);
  });

  test("shows 'Reset link has expired' error for an expired token", async ({
    page,
  }) => {
    await page.goto("/reset-password?token=expired-reset-token");
    await page.getByLabel(/^password$/i).fill("newpassword1");
    await page.getByLabel(/confirm password/i).fill("newpassword1");
    await page.getByRole("button", { name: /set new password/i }).click();
    await expect(
      page.locator('[role="alert"]:not(#__next-route-announcer__)')
    ).toContainText(/expired/i);
  });
});
