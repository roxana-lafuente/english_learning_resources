import EnglishForDevelopersContent from "./EnglishForDevelopersContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English for Developers: How to Practice the English You Use at Work",
    description:
      "Generic English courses teach you how to order coffee and describe your family. Here is what developers actually need, and how to practice it.",
  },
  es: {
    title: "Inglés para developers: cómo practicar el inglés que usas en el trabajo",
    description:
      "Los cursos genéricos de inglés te enseñan a pedir un café y describir tu familia. Esto es lo que los developers realmente necesitan, y cómo practicarlo.",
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
      name: "English for Developers: How to Practice the English You Use at Work",
      item: "https://lingua-e.com/english-for-developers",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English for Developers: How to Practice the English You Use at Work",
  description:
    "Why generic English courses fail developers, and how to practice the 5 situations that matter: standups, code reviews, 1:1s, incidents, and technical docs.",
  url: "https://lingua-e.com/english-for-developers",
  datePublished: "2026-06-09",
  dateModified: "2026-06-09",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function EnglishForDevelopersPage() {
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
      <EnglishForDevelopersContent />
    </>
  );
}
