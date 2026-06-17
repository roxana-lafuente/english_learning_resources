import AIVocabularyContent from "./AIVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "AI Vocabulary Every Developer Should Know",
    description:
      "AI has introduced a wave of new terminology that now appears in job descriptions, technical interviews, architecture discussions, and everyday team conversations. This guide explains the most important terms clearly, with real examples from software development work.",
  },
  es: {
    title: "Vocabulario de IA que todo developer debería conocer",
    description:
      "La IA ha introducido una ola de terminología nueva que ahora aparece en descripciones de trabajo, entrevistas técnicas, discusiones de arquitectura y conversaciones cotidianas del equipo. Esta guía explica los términos más importantes con claridad y con ejemplos reales del trabajo de desarrollo de software.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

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
