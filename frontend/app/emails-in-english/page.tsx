import EmailsInEnglishContent from "./EmailsInEnglishContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing Professional Emails in English: A Guide for Software Developers",
  description:
    "How to write work emails in English that are clear, polite, and professional: access requests, follow-ups, bug reports to stakeholders, escalations, and what to avoid.",
  openGraph: {
    title: "Writing Professional Emails in English: A Guide for Software Developers | Lingua-e",
    description:
      "How to write work emails in English that are clear, polite, and professional: access requests, follow-ups, bug reports to stakeholders, escalations, and what to avoid.",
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
      name: "Writing Professional Emails in English",
      item: "https://lingua-e.com/emails-in-english",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Writing Professional Emails in English: A Guide for Software Developers",
  description:
    "How to write work emails in English that are clear, polite, and professional: access requests, follow-ups, bug reports to stakeholders, escalations, and what to avoid.",
  url: "https://lingua-e.com/emails-in-english",
  datePublished: "2026-06-14",
  dateModified: "2026-06-14",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function EmailsInEnglishPage() {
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
      <EmailsInEnglishContent />
    </>
  );
}
