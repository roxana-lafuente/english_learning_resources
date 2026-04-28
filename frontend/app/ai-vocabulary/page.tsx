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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "AI Vocabulary Every Developer Should Know: LLM, RAG, hallucination, and more", item: "https://lingua-e.com/ai-vocabulary" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI Vocabulary Every Developer Should Know: LLM, RAG, hallucination, and more",
  description:
    "A practical glossary of AI and machine learning terms used in software teams: LLM, token, context window, RAG, hallucination, fine-tuning, and more. Clear definitions with real developer examples.",
  url: "https://lingua-e.com/ai-vocabulary",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function AIVocabularyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <AIVocabularyContent />
    </>
  );
}
