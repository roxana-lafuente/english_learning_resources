import CodigosEnInglesContent, { content } from "./CodigosEnInglesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const c = content[locale] ?? content.en;
  const title = c.title;
  const description = c.subtitle ?? "";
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
      name: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
      item: "https://lingua-e.com/codigos-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
  description:
    "The most common dev terms in English for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
  url: "https://lingua-e.com/codigos-en-ingles",
  datePublished: "2026-06-10",
  dateModified: "2026-06-10",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
};

export default function CodigosEnInglesPage() {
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
      <CodigosEnInglesContent />
    </>
  );
}
