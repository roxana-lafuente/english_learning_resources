import { expect, test } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

const USER = {
  userId: "00000000-0000-0000-0000-000000000001",
  email: "good@example.com",
  name: "Good User",
  accessToken: "mock-access-token",
};

test(
  "user submits testimonial through the banner modal, logs out, and the testimonial appears on the landing page",
  async ({ page, context }) => {
    // Inject an authenticated session.
    await context.addCookies([await sessionCookie(USER)]);

    // The banner shows when the user qualifies and hasn't submitted yet.
    await page.route("**/api/v1/testimonials/me/status", (route) =>
      route.fulfill({ json: { has_submitted: false, qualifies: true } })
    );

    // The POST endpoint returns a successful reward response.
    await page.route("**/api/v1/testimonials", async (route) => {
      if (route.request().method() === "POST") {
        await route.fulfill({
          status: 201,
          json: { rewarded: true, reward_days: 30 },
        });
      } else {
        await route.continue();
      }
    });

    // Set up the published endpoint before logging out so it is ready when
    // the landing page loads after the redirect.
    await page.route("**/api/v1/testimonials/published", (route) =>
      route.fulfill({
        json: [
          {
            text: "My PR reviews are clearer than ever.",
            author: "Good User",
            rating: 5,
          },
        ],
      })
    );

    // -----------------------------------------------------------------------
    // Navigate to an authenticated page — the banner should appear.
    // -----------------------------------------------------------------------
    await page.goto("/account");

    await expect(page.getByText("Are you enjoying the app?")).toBeVisible();

    // -----------------------------------------------------------------------
    // Step 1: banner → open modal
    // -----------------------------------------------------------------------
    await page.getByRole("button", { name: /share my experience/i }).click();

    // -----------------------------------------------------------------------
    // Step 2: rating — click 5 stars
    // -----------------------------------------------------------------------
    await page.getByRole("button", { name: "5 stars" }).click();

    // -----------------------------------------------------------------------
    // Step 3: text + consent
    // -----------------------------------------------------------------------
    await page
      .getByPlaceholder(/I stopped freezing/i)
      .fill("My PR reviews are clearer than ever.");

    await page.getByRole("checkbox").check();

    await page.getByRole("button", { name: /^submit$/i }).click();

    // -----------------------------------------------------------------------
    // Step 4: success screen
    // -----------------------------------------------------------------------
    await expect(page.getByText(/thank you/i)).toBeVisible();
    await page.getByRole("button", { name: /close/i }).click();

    // -----------------------------------------------------------------------
    // Log out
    // -----------------------------------------------------------------------
    await page.getByRole("button", { name: /log out/i }).click();
    await page.waitForURL(/\/(en\/?)?$/);

    // -----------------------------------------------------------------------
    // Landing page: the published testimonial must be visible
    // -----------------------------------------------------------------------
    await expect(
      page.getByRole("heading", { name: /what developers are saying/i })
    ).toBeVisible();

    await expect(
      page.getByText(/My PR reviews are clearer than ever/)
    ).toBeVisible();

    await expect(page.getByText("Good User")).toBeVisible();
  }
);
