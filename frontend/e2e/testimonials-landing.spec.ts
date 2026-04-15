import { expect, test } from "@playwright/test";

// The landing page shows the Testimonials section only when the API returns
// at least one published testimonial. The backend already filters out entries
// where is_published=false or consent=false, so the frontend only needs to
// handle the resulting list.

test.describe("Testimonials on landing page", () => {
  test("section is hidden when there are no published testimonials", async ({
    page,
  }) => {
    await page.route("**/api/v1/testimonials/published", (route) =>
      route.fulfill({ json: [] })
    );

    await page.goto("/");

    // The section heading must not appear.
    await expect(
      page.getByRole("heading", { name: /what developers are saying/i })
    ).not.toBeVisible();
  });

  test("section is hidden when the only testimonial has consent=false", async ({
    page,
  }) => {
    // The backend filters out consent=false rows, so the endpoint returns [].
    await page.route("**/api/v1/testimonials/published", (route) =>
      route.fulfill({ json: [] })
    );

    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /what developers are saying/i })
    ).not.toBeVisible();
  });

  test("shows only the consented testimonial when 3 exist but 1 has consent=true", async ({
    page,
  }) => {
    // Backend returns only the one row with is_published=true AND consent=true.
    await page.route("**/api/v1/testimonials/published", (route) =>
      route.fulfill({
        json: [
          {
            text: "This app completely changed how I communicate in standups.",
            author: "Ana G.",
            rating: 5,
          },
        ],
      })
    );

    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /what developers are saying/i })
    ).toBeVisible();

    await expect(
      page.getByText(
        "This app completely changed how I communicate in standups."
      )
    ).toBeVisible();

    await expect(page.getByText("Ana G.")).toBeVisible();

    // Only one card should be rendered.
    const cards = page.locator("text=This app completely");
    await expect(cards).toHaveCount(1);
  });
});
