import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3001",
    trace: "on-first-retry",
    // Pre-seed cookie consent so the banner never blocks test interactions.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: "http://localhost:3001",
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
      use: {
        ...devices["Desktop Chrome"],
        channel: process.env.CI ? "chrome" : undefined,
      },
    },
  ],
  webServer: [
    {
      command: "node e2e/mock-backend.mjs",
      port: 9999,
      reuseExistingServer: true,
    },
    {
      command: process.env.CI
        ? "npx next build && npx next start -p 3001"
        : "npx next dev -p 3001",
      port: 3001,
      reuseExistingServer: !process.env.CI,
      env: {
        NEXT_PUBLIC_API_URL: "http://localhost:9999",
        API_URL: "http://localhost:9999",
        AUTH_SECRET: "playwright-test-secret",
        AUTH_URL: "http://localhost:3001",
        // Dummy OAuth credentials so NextAuth registers the providers.
        GOOGLE_CLIENT_ID: "test-google-client-id",
        GOOGLE_CLIENT_SECRET: "test-google-client-secret",
        MICROSOFT_CLIENT_ID: "test-microsoft-client-id",
        MICROSOFT_CLIENT_SECRET: "test-microsoft-client-secret",
        MICROSOFT_TENANT_ID: "common",
      },
      timeout: 180_000,
    },
  ],
});
