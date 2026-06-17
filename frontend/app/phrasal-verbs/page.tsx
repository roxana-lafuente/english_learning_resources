import PhrasalVerbsContent from "./PhrasalVerbsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Phrasal Verbs for Developers",
    description:
      "Phrasal verbs are everywhere in English tech conversations, but they can be hard to learn because their meaning is rarely obvious from the individual words. This guide covers the most common ones in software teams, grouped by the context where you'll hear them.",
  },
  es: {
    title: "Phrasal verbs para developers",
    description:
      "Los phrasal verbs están en todas las conversaciones técnicas en inglés, pero pueden ser difíciles de aprender porque su significado rara vez se deduce de las palabras que los forman. Esta guía cubre los más comunes en equipos de software, agrupados por el contexto en el que los escucharás.",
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
    { "@type": "ListItem", position: 2, name: "Phrasal Verbs for Developers: set up, roll back, hand off, and more", item: "https://lingua-e.com/phrasal-verbs" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Phrasal Verbs for Developers: set up, roll back, hand off, and more",
  description:
    "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
  url: "https://lingua-e.com/phrasal-verbs",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function PhrasalVerbsPage() {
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
      <PhrasalVerbsContent />
    </>
  );
}
