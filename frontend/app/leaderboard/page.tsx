import LeaderboardContent from "./LeaderboardContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  return {
    title: "Leaderboard",
    robots: { index: false },
    openGraph: {
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

export default function LeaderboardPage() {
  return <LeaderboardContent />;
}
