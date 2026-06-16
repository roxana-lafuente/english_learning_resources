import CodingInterviewsContent from "./CodingInterviewsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Interview Questions Every Developer Should Know",
  description:
    "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
  openGraph: {
    title: "Coding Interview Questions Every Developer Should Know | Lingua-e",
    description:
      "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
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
      name: "Coding Interview Questions Every Developer Should Know",
      item: "https://lingua-e.com/coding-interviews",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Interview Questions Every Developer Should Know",
  description:
    "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
  url: "https://lingua-e.com/coding-interviews",
  datePublished: "2026-04-30",
  dateModified: "2026-04-30",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I focus on in a recruiter screen call?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Keep your introduction under two minutes. Focus on your current role, relevant experience, and why you are looking for a new opportunity.",
      },
    },
    {
      "@type": "Question",
      name: "How do I answer Tell me about yourself without rambling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the STAR method and keep it under two minutes. Focus on specific examples and results, not generic traits like 'I am a hard worker.'",
      },
    },
  ],
};

export default function CodingInterviewsPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CodingInterviewsContent />
    </>
  );
}
