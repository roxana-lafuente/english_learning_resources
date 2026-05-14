import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Next 16 (Turbopack) defaults to allowing only localhost for dev
  // resources. Without this, hitting the dev server via 127.0.0.1 blocks
  // /_next/* requests and the page never hydrates (every click is dead).
  allowedDevOrigins: ["127.0.0.1"],
};

export default withSentryConfig(nextConfig, {
  silent: true,
  sourcemaps: { disable: true },
  disableLogger: true,
});
