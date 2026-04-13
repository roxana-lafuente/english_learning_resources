import { expect, test } from "@playwright/test";

// Credentials the mock backend accepts as valid.
const GOOD_EMAIL = "good@example.com";
const GOOD_PASSWORD = "goodpassword123";

test.describe("Login page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("bad email shows error", async ({ page }) => {
    await page.getByLabel("Email").fill("nobody@example.com");
    await page.getByLabel("Password").fill("somepassword");
    await page.getByRole("button", { name: /log in/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(
      /invalid email or password/i
    );
  });

  test("bad password shows error", async ({ page }) => {
    await page.getByLabel("Email").fill(GOOD_EMAIL);
    await page.getByLabel("Password").fill("wrongpassword");
    await page.getByRole("button", { name: /log in/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(
      /invalid email or password/i
    );
  });

  test("bad email and bad password shows error", async ({ page }) => {
    await page.getByLabel("Email").fill("nobody@example.com");
    await page.getByLabel("Password").fill("wrongpassword");
    await page.getByRole("button", { name: /log in/i }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(
      /invalid email or password/i
    );
  });

  test("good email and password redirects away from login", async ({
    page,
  }) => {
    await page.getByLabel("Email").fill(GOOD_EMAIL);
    await page.getByLabel("Password").fill(GOOD_PASSWORD);
    await page.getByRole("button", { name: /log in/i }).click();

    await expect(page).not.toHaveURL(/\/login/);
  });
});

test.describe("OAuth buttons", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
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
