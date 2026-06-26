import ComputerPartsContent from "./ComputerPartsContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Computer Parts Vocabulary Practice",
    description:
      "Learn the English names for desktop computer parts. Interactive labelling exercise: mouse, keyboard, screen, webcam, headset, microphone and more.",
  },
  es: {
    title: "Práctica de vocabulario: partes del computador",
    description:
      "Aprende los nombres en inglés de las partes de un computador de escritorio. Ejercicio interactivo de etiquetado: ratón, teclado, pantalla, webcam, auriculares, micrófono y más.",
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
      name: "Computer Parts Vocabulary Practice",
      item: "https://www.lingua-e.com/practice/computer-parts",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Computer Parts Vocabulary Practice",
  description:
    "Learn the English names for desktop computer parts. Interactive labelling exercise: mouse, keyboard, screen, webcam, headset, microphone and more.",
  url: "https://www.lingua-e.com/practice/computer-parts",
  inLanguage: ["en", "es"],
  educationalLevel: "A1",
  teaches: [
    "Desktop computer parts names in English",
    "Peripheral device vocabulary: mouse, keyboard, screen, webcam",
    "Audio equipment names in English: headset, microphone, speakers",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function ComputerPartsPage() {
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
      <ComputerPartsContent />
    </>
  );
}
