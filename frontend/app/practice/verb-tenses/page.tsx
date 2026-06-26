import VerbTensesIndexContent from "./VerbTensesIndexContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Verb Tenses Practice",
    description:
      "Practice the 9 essential English verb tenses with free interactive exercises built around real developer conversations.",
  },
  es: {
    title: "Práctica de tiempos verbales en inglés",
    description:
      "Practica los 9 tiempos verbales esenciales del inglés con ejercicios interactivos gratuitos basados en conversaciones reales de desarrolladores.",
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
      name: "Verb Tenses Practice",
      item: "https://www.lingua-e.com/practice/verb-tenses",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Verb Tenses Practice for Developers",
  description:
    "Practice the 9 essential English verb tenses with free interactive exercises built around real developer conversations.",
  url: "https://www.lingua-e.com/practice/verb-tenses",
  inLanguage: ["en", "es"],
  educationalLevel: "A1, A2, B1",
  teaches: [
    "Present simple in English",
    "Past simple in English",
    "Future tenses in English",
    "Present perfect in English",
    "Present continuous in English",
    "Past continuous in English",
    "Past perfect in English",
    "Future perfect in English",
    "Conditional tenses in English",
    "English verb tenses in developer context",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function VerbTensesIndexPage() {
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
      <VerbTensesIndexContent />
    </>
  );
}
