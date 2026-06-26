import UiVocabularyContent from "./UiVocabularyContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "UI Vocabulary Practice: Parts of a Screen",
    description:
      "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar, tab and label. Interactive labelling exercise.",
  },
  es: {
    title: "Práctica de vocabulario de UI: partes de una pantalla",
    description:
      "Aprende los nombres en inglés de los elementos de interfaz: barra de búsqueda, botón, desplegable, casilla, campo de texto, barra lateral, pestaña y etiqueta. Ejercicio interactivo.",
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
      name: "UI Vocabulary Practice",
      item: "https://www.lingua-e.com/practice/ui-vocabulary",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "UI Vocabulary Practice: Parts of a Screen",
  description:
    "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar, tab and label. Interactive labelling exercise.",
  url: "https://www.lingua-e.com/practice/ui-vocabulary",
  inLanguage: ["en", "es"],
  educationalLevel: "A1, A2",
  teaches: [
    "UI element names in English",
    "Interface vocabulary: search bar, button, dropdown, checkbox, input",
    "Screen layout vocabulary: sidebar, tab, label, modal",
    "English terms for user interface components",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function UiVocabularyPage() {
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
      <UiVocabularyContent />
    </>
  );
}
