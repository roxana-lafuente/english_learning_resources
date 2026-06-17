import { expect, test } from "@playwright/test";

test.describe("Listening challenge signup", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/listening-challenge");
  });

  test("renders the page heading and form fields", async ({ page }) => {
    await expect(
      page.getByRole("heading", { level: 1, name: /listening skills/i })
    ).toBeVisible();
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /join the challenge/i })
    ).toBeVisible();
  });

  test("blocks submission with empty name", async ({ page }) => {
    await page.getByLabel("Email").fill("roxannitha+e2e@gmail.com");
    await page.getByRole("button", { name: /join the challenge/i }).click();
    await expect(page.getByText(/please enter your name/i)).toBeVisible();
    await expect(page).toHaveURL(/\/listening-challenge/);
  });

  test("blocks submission with invalid email", async ({ page }) => {
    await page.getByLabel("Name").fill("Roxy");
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByRole("button", { name: /join the challenge/i }).click();
    await expect(
      page.getByText(/please enter a valid email address/i)
    ).toBeVisible();
    await expect(page).toHaveURL(/\/listening-challenge/);
  });

  test("submits valid form and redirects to thank-you page", async ({
    page,
  }) => {
    await page.getByLabel("Name").fill("Roxy");
    await page.getByLabel("Email").fill("roxannitha+e2e@gmail.com");
    await page.getByRole("button", { name: /join the challenge/i }).click();
    await expect(page).toHaveURL(/\/listening-challenge-thank-you/, {
      timeout: 10_000,
    });
    await expect(
      page.getByRole("heading", { name: /you're in/i })
    ).toBeVisible();
  });
});
