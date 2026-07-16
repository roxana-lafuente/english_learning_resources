/**
 * Local override: runs e2e tests against the dev server already running
 * on port 3000 (with mock backend on 9999). Used when port 3001 is
 * unavailable because Turbopack blocks multiple instances.
 */
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: false,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "off",
    storageState: {
      cookies: [],
      origins: [
        {
          origin: "http://localhost:3000",
          localStorage: [
            {
              name: "lingua-e-cookie-consent",
              value: JSON.stringify({ version: 1, essential: true, analytics: false }),
            },
          ],
        },
      ],
    },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // Both servers already running — do not start them
});
