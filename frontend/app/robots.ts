import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXTAUTH_URL ?? "https://lingua-e.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/pricing", "/about", "/cefr", "/scrum", "/privacy", "/terms"],
        disallow: [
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
          "/api/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
