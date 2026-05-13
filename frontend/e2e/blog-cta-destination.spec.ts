/**
 * Regression test for BUG-009.
 *
 * The "Try Lingua-e for free" CTA on blog articles must route to the free A1
 * exercises at `/a1`, not gate behind `/signup`. The copy promises a free try,
 * so the link must deliver one without an account-creation wall.
 *
 * BUG-003 already fixed the homepage hero version of this bug; BUG-009 is the
 * same class of bug on the blog surface (`frontend/components/blog/BlogCTA.tsx`).
 *
 * The `/coding-interviews` blog page renders `<BlogCTA />` and is a stable
 * representative of the blog surface.
 */

import { expect, test } from "@playwright/test";

const BLOG_PAGE = "/coding-interviews";

test.describe("BlogCTA — Try Lingua-e for free destination", () => {
  test("CTA link points to /a1, not /signup", async ({ page }) => {
    await page.goto(BLOG_PAGE);

    const cta = page.getByRole("link", { name: /try lingua-e for free/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/a1");
  });

  test("clicking the CTA navigates to /a1", async ({ page }) => {
    await page.goto(BLOG_PAGE);

    const cta = page.getByRole("link", { name: /try lingua-e for free/i });
    await cta.click();

    await expect(page).toHaveURL(/\/a1(\/|$|\?)/);
  });
});
