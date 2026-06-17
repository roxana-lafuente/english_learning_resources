import InglesProgramadoresContent from "./InglesProgramadoresContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English for Programmers: The Complete Guide to Working at International Companies",
    description:
      "Everything you need to know to use English confidently as a software developer, from daily standups to technical interviews.",
  },
  es: {
    title: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
    description:
      "Todo lo que necesitas saber para usar el inglés con confianza como developer, desde el daily standup hasta las entrevistas técnicas.",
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
    {
      "@type": "ListItem",
      position: 2,
      name: "Inglés para Programadores",
      item: "https://lingua-e.com/ingles-para-programadores",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
  description:
    "Todo lo que necesitas para usar el inglés como developer: standups, pull requests, emails, entrevistas técnicas y vocabulario técnico.",
  url: "https://lingua-e.com/ingles-para-programadores",
  datePublished: "2026-06-16",
  dateModified: "2026-06-16",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function InglesProgramadoresPage() {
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
      <InglesProgramadoresContent />
    </>
  );
}
