import IdiomsContent from "./IdiomsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English Idioms Used in Tech Teams",
    description:
      "Idioms are fixed expressions whose meaning cannot be guessed from the individual words. They're everywhere in English tech conversations, and not knowing them can make meetings and Slack threads confusing. This guide covers the most common ones, grouped by the situations where you'll hear them.",
  },
  es: {
    title: "Expresiones idiomáticas en equipos de tech",
    description:
      "Los idioms son expresiones fijas cuyo significado no se puede deducir de las palabras que las forman. Están en todas las conversaciones técnicas en inglés, y no conocerlos puede hacer que las reuniones y los mensajes de Slack sean confusos. Esta guía cubre los más comunes, agrupados por las situaciones en las que los escucharás.",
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
    { "@type": "ListItem", position: 2, name: "English Idioms Used in Tech Teams: boil the ocean, low hanging fruit, and more", item: "https://lingua-e.com/idioms" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English Idioms Used in Tech Teams: boil the ocean, low hanging fruit, and more",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  url: "https://lingua-e.com/idioms",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function IdiomsPage() {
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
      <IdiomsContent />
    </>
  );
}
