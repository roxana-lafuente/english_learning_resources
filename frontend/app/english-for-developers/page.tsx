import EnglishForDevelopersContent from "./EnglishForDevelopersContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English for Developers: How to Practice the English You Use at Work",
  description:
    "Why generic English courses fail developers, and how to practice the 5 situations that matter: standups, code reviews, 1:1s, incidents, and technical docs.",
  openGraph: {
    title: "English for Developers: How to Practice the English You Use at Work | Lingua-e",
    description:
      "Why generic English courses fail developers, and how to practice the 5 situations that matter: standups, code reviews, 1:1s, incidents, and technical docs.",
  },
};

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
