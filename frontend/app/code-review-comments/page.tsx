import CodeReviewCommentsContent from "./CodeReviewCommentsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge",
  description:
    "How to write pull request comments that are clear and professional: the difference between orders and suggestions, blocking vs nice-to-have, and how to handle scope creep.",
  openGraph: {
    title:
      "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge | Lingua-e",
    description:
      "How to write pull request comments that are clear and professional: the difference between orders and suggestions, blocking vs nice-to-have, and how to handle scope creep.",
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
      name: "Code Review Comments in English",
      item: "https://lingua-e.com/code-review-comments",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge",
  description:
    "How to write pull request comments that are clear and professional: the difference between orders and suggestions, blocking vs nice-to-have, and how to handle scope creep.",
  url: "https://lingua-e.com/code-review-comments",
  datePublished: "2026-06-13",
  dateModified: "2026-06-13",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CodeReviewCommentsPage() {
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
      <CodeReviewCommentsContent />
    </>
  );
}
