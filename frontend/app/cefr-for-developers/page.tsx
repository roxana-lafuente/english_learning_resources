import CefrForDevelopersContent, { content } from "./CefrForDevelopersContent";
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
      name: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
      item: "https://lingua-e.com/cefr-for-developers",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
  description:
    "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
  url: "https://lingua-e.com/cefr-for-developers",
  datePublished: "2026-06-11",
  dateModified: "2026-06-11",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CefrForDevelopersPage() {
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
      <CefrForDevelopersContent />
    </>
  );
}
