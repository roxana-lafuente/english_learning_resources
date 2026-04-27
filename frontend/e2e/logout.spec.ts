import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Inject a pre-built NextAuth session cookie so we can test logout without
// going through the full login / OAuth redirect flow each time.
async function injectSession(
  context: BrowserContext,
  opts: { email: string; name: string; userId: string }
) {
  await context.addCookies([await sessionCookie(opts)]);
}

async function loginWithCredentials(page: import("@playwright/test").Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("good@example.com");
  await page.getByLabel("Password").fill("goodpassword123");
  await page.getByRole("button", { name: /log in/i }).click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 10_000 });
}

// ---------------------------------------------------------------------------
// Shared behaviour: any authenticated user can log out
// ---------------------------------------------------------------------------

function logoutTests(
  label: string,
  getSession: (context: BrowserContext, page: import("@playwright/test").Page) => Promise<void>
) {
  test.describe(label, () => {
    test("Log out button redirects to home page", async ({ page, context }) => {
      await getSession(context, page);
      await page.goto("/account");
      await page.getByRole("button", { name: /log out/i }).click();
      await expect(page).toHaveURL(/\/(en\/?)?$/);
    });

    test("after logout the header shows Log in instead of Log out", async ({
      page,
      context,
    }) => {
      await getSession(context, page);
      await page.goto("/account");
      await page.getByRole("button", { name: /log out/i }).click();
      await expect(page).toHaveURL(/\/(en\/?)?$/);
      await expect(page.getByRole("link", { name: /log in/i })).toBeVisible();
    });
  });
}

// ---------------------------------------------------------------------------
// Tests for each auth method
// ---------------------------------------------------------------------------

logoutTests("email/password logout", async (_context, page) => {
  await loginWithCredentials(page);
});

logoutTests("Google OAuth logout", async (context) => {
  await injectSession(context, {
    userId: "00000000-0000-0000-0000-000000000010",
    email: "google-user@example.com",
    name: "Google User",
  });
});

logoutTests("Microsoft OAuth logout", async (context) => {
  await injectSession(context, {
    userId: "00000000-0000-0000-0000-000000000011",
    email: "ms-user@example.com",
    name: "Microsoft User",
  });
});
