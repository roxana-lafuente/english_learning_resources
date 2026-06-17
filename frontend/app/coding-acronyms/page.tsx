import CodingAcronymsContent from "./CodingAcronymsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Coding acronyms in English: LGTM, WIP, PR and more",
    description:
      "A practical reference of the most common acronyms used in software teams, from code reviews to standups. Learn what they mean and how to use them naturally in English.",
  },
  es: {
    title: "Siglas de programación que todo developer debería conocer",
    description:
      "Una referencia práctica de las siglas más usadas en equipos de software, desde code reviews hasta standups. Aprende qué significan y cómo usarlas con naturalidad en inglés.",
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
    { "@type": "ListItem", position: 2, name: "Coding Acronyms Every Developer Should Know", item: "https://lingua-e.com/coding-acronyms" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Acronyms Every Developer Should Know",
  description:
    "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
  url: "https://lingua-e.com/coding-acronyms",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CodingAcronymsPage() {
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
      <CodingAcronymsContent />
    </>
  );
}
