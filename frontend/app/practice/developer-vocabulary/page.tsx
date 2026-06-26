import VocabContent from "./VocabContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Developer Vocabulary Practice",
    description:
      "Learn and practise the 30 essential words developers use every day. Interactive word-ordering exercises in a dev context.",
  },
  es: {
    title: "Práctica de vocabulario para desarrolladores",
    description:
      "Aprende y practica las 30 palabras esenciales que los desarrolladores usan a diario. Ejercicios interactivos de ordenar palabras con contexto de desarrollo de software.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  const m = META[locale as "en" | "es"] ?? META.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Practice", item: "https://www.lingua-e.com/practice" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Developer Vocabulary Practice",
      item: "https://www.lingua-e.com/practice/developer-vocabulary",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Developer Vocabulary Practice",
  description:
    "Learn and practise the 30 essential words developers use every day. Interactive word-ordering exercises in a dev context.",
  url: "https://www.lingua-e.com/practice/developer-vocabulary",
  inLanguage: ["en", "es"],
  educationalLevel: "A1, A2",
  teaches: [
    "Core developer vocabulary in English",
    "Software development terms: deploy, merge, refactor, debug",
    "Technical English for daily developer work",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function DeveloperVocabularyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
      />
      <VocabContent />
    </>
  );
}
