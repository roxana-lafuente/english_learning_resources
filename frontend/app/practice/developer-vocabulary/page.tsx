import VocabContent from "./VocabContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Vocabulary Practice",
  description:
    "Learn and practise the 30 essential words developers use every day. Interactive word-ordering exercises in a dev context.",
  alternates: { canonical: "/practice/developer-vocabulary" },
  openGraph: {
    title: "Developer Vocabulary Practice — Lingua-e",
    description:
      "Learn and practise the 30 essential words developers use every day. Interactive word-ordering exercises in a dev context.",
    url: "/practice/developer-vocabulary",
  },
};

export default function DeveloperVocabularyPage() {
  return <VocabContent />;
}
