import IdiomsContent from "./IdiomsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Idioms Used in Tech Teams",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  alternates: { canonical: "/idioms" },
  openGraph: {
    title: "English Idioms Used in Tech Teams — Lingua-e",
    description:
      "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
    url: "/idioms",
  },
};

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
