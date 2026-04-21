import PracticeContent from "./PracticeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free English Verb Tenses Practice",
  description:
    "Practice English verb tenses with free interactive exercises built around real developer conversations: standups, code reviews, retrospectives, and more.",
  alternates: { canonical: "/practice" },
  openGraph: {
    title: "Free English Verb Tenses Practice — Lingua-e",
    description:
      "Practice English verb tenses with free interactive exercises built around real developer conversations: standups, code reviews, retrospectives, and more.",
    url: "/practice",
  },
};

export default function PracticePage() {
  return <PracticeContent />;
}
