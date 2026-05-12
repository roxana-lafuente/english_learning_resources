import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Next 16 (Turbopack) defaults to allowing only localhost for dev
  // resources. Without this, hitting the dev server via 127.0.0.1 blocks
  // /_next/* requests and the page never hydrates (every click is dead).
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
