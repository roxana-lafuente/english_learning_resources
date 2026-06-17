import CefrContent from "./CefrContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "What is CEFR? English levels A1 to C2 for developers",
    description:
      "CEFR (Common European Framework of Reference for Languages) is the international standard for measuring language ability. Every lesson in Lingua-e is mapped to a level, so you always know where you stand and what to work on next.",
  },
  es: {
    title: "Niveles CEFR",
    description:
      "El CEFR (Marco Común Europeo de Referencia para las Lenguas) es el estándar internacional para medir el nivel de idioma. Cada lección en Lingua-e está mapeada a un nivel, para que siempre sepas dónde estás y en qué trabajar a continuación.",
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
    { "@type": "ListItem", position: 2, name: "CEFR Levels Explained for Software Developers", item: "https://lingua-e.com/cefr" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR Levels Explained for Software Developers",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  url: "https://lingua-e.com/cefr",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CefrPage() {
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
      <CefrContent />
    </>
  );
}
