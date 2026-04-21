import VerbTensesContent from "./VerbTensesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Verb Tenses for Developers",
  description:
    "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
  alternates: { canonical: "/verb-tenses" },
  openGraph: {
    title: "English Verb Tenses for Developers — Lingua-e",
    description:
      "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
    url: "/verb-tenses",
  },
};

export default function VerbTensesPage() {
  return <VerbTensesContent />;
}
