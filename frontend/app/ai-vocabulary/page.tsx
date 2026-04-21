import AIVocabularyContent from "./AIVocabularyContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Vocabulary Every Developer Should Know",
  description:
    "A practical glossary of AI and machine learning terms used in software teams: LLM, token, context window, RAG, hallucination, fine-tuning, and more. Clear definitions with real developer examples.",
  alternates: { canonical: "/ai-vocabulary" },
  openGraph: {
    title: "AI Vocabulary Every Developer Should Know — Lingua-e",
    description:
      "A practical glossary of AI and machine learning terms used in software teams: LLM, token, context window, RAG, hallucination, fine-tuning, and more. Clear definitions with real developer examples.",
    url: "/ai-vocabulary",
  },
};

export default function AIVocabularyPage() {
  return <AIVocabularyContent />;
}
