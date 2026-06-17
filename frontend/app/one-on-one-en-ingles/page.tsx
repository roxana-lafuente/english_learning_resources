import OneOnOneEnInglesContent from "./OneOnOneEnInglesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Talk to Your Manager in English in 1-on-1s",
  description:
    "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
  openGraph: {
    title: "How to Talk to Your Manager in English in 1-on-1s | Lingua-e",
    description:
      "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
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
      name: "How to Talk to Your Manager in English in 1-on-1s",
      item: "https://lingua-e.com/one-on-one-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Talk to Your Manager in English in 1-on-1s",
  description:
    "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
  url: "https://lingua-e.com/one-on-one-en-ingles",
  datePublished: "2026-06-16",
  dateModified: "2026-06-16",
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
      name: "How should I give a status update in a 1-on-1?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Connect your work to results. Instead of 'I worked on the payment service' say 'I finished the refactor and it reduced the error rate by 30%.'",
      },
    },
    {
      "@type": "Question",
      name: "How do I ask for feedback from my manager?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I would love your feedback on how I handled X' or 'What is one thing I could improve this quarter?' These phrases show a growth mindset.",
      },
    },
    {
      "@type": "Question",
      name: "How do I raise a blocker to my manager without sounding like I am complaining?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Always bring a proposed solution: 'We are blocked on design specs. I think a weekly sync could help. Would you be open to setting that up?'",
      },
    },
    {
      "@type": "Question",
      name: "What phrase works for asking for a promotion in a 1-on-1?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I have been taking on more responsibilities. I would like to talk about what it would take to move to the next level.'",
      },
    },
  ],
};

export default function OneOnOneEnInglesPage() {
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
      <OneOnOneEnInglesContent />
    </>
  );
}
