import PracticeIndexContent from "./PracticeIndexContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free English Practice",
  description:
    "Free interactive exercises to practise the English you need at work. Verb tenses, vocabulary, and more — all with developer context.",
  alternates: { canonical: "/practice" },
  openGraph: {
    title: "Free English Practice — Lingua-e",
    description:
      "Free interactive exercises to practise the English you need at work. Verb tenses, vocabulary, and more — all with developer context.",
    url: "/practice",
  },
};

export default function PracticePage() {
  return <PracticeIndexContent />;
}
