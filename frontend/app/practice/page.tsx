import PracticeIndexContent from "./PracticeIndexContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Free English Practice",
    description:
      "Free interactive exercises to practise the English you need at work. Verb tenses, vocabulary, and more, all with developer context.",
  },
  es: {
    title: "Práctica de inglés gratis",
    description:
      "Ejercicios interactivos gratuitos para practicar el inglés que necesitas en el trabajo. Tiempos verbales, vocabulario y más, todo con contexto de desarrollo de software.",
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
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Free English Practice for Software Developers",
  description:
    "Free interactive exercises to practise the English you need at work. Verb tenses, vocabulary, and more, all with developer context.",
  url: "https://www.lingua-e.com/practice",
  inLanguage: ["en", "es"],
  educationalLevel: "A1, A2",
  teaches: [
    "English vocabulary for software developers",
    "English verb tenses with developer examples",
    "Technical English communication",
    "GitHub vocabulary in English",
    "Computer parts vocabulary",
    "UI element names in English",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function PracticePage() {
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
      <PracticeIndexContent />
    </>
  );
}
