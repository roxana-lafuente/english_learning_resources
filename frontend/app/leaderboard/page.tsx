import LeaderboardContent from "./LeaderboardContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard — Lingua-e",
  robots: { index: false },
};

export default function LeaderboardPage() {
  return <LeaderboardContent />;
}
