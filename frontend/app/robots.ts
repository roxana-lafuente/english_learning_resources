import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

const disallow = [
  "/_next/static/media/",
  "/login",
  "/signup",
  "/onboarding",
  "/checkout",
  "/account",
  "/progress",
  "/leaderboard",
  "/learn",
  "/admin",
  "/nomad",
  "/course",
  "/api/",
  "/en/login",
  "/en/signup",
  "/en/onboarding",
  "/en/checkout",
  "/en/account",
  "/en/progress",
  "/en/leaderboard",
  "/en/learn",
  "/en/admin",
  "/en/nomad",
  "/en/course",
  "/es/login",
  "/es/signup",
  "/es/onboarding",
  "/es/checkout",
  "/es/account",
  "/es/progress",
  "/es/leaderboard",
  "/es/learn",
  "/es/admin",
  "/es/nomad",
  "/es/course",
];

const aiBots = [
  "GPTBot",
  "Google-Extended",
  "PerplexityBot",
  "anthropic-ai",
  "Claude-Web",
  "CCBot",
  "ChatGPT-User",
  "Applebot-Extended",
  "Bytespider",
  "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
