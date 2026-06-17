import ListeningChallengeThankYouContent from "./ListeningChallengeThankYouContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "You're in! English Listening Mastery Challenge for Developers",
  description:
    "You've joined the English Listening Mastery Challenge. Check your inbox for Day 1 and get ready to start on Monday.",
  robots: { index: false },
};

export default function ListeningChallengeThankYouPage() {
  return <ListeningChallengeThankYouContent />;
}
