import ComputerVocabContent from "./ComputerVocabContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Computer Vocabulary Practice",
    description:
      "Learn the English names for laptop and computer parts. Interactive labelling exercise: match the words to the correct parts of the computer.",
  },
  es: {
    title: "Práctica de vocabulario del computador",
    description:
      "Aprende los nombres en inglés de las partes de una laptop y un computador. Ejercicio interactivo de etiquetado: relaciona las palabras con las partes correctas del equipo.",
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
      name: "Computer Vocabulary Practice",
      item: "https://www.lingua-e.com/practice/computer-vocabulary",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Computer Vocabulary Practice",
  description:
    "Learn the English names for laptop and computer parts. Interactive labelling exercise: match the words to the correct parts of the computer.",
  url: "https://www.lingua-e.com/practice/computer-vocabulary",
  inLanguage: ["en", "es"],
  educationalLevel: "A1",
  teaches: [
    "Computer hardware vocabulary in English",
    "Laptop parts names in English",
    "Software vocabulary for developers",
    "Technology terminology in English",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function ComputerVocabularyPage() {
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
      <ComputerVocabContent />
    </>
  );
}
