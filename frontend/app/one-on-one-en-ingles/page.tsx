import OneOnOneEnInglesContent from "./OneOnOneEnInglesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Talk to Your Manager in English in 1-on-1s",
    description:
      "The language you need to give updates, ask for feedback, raise problems, and grow your career in English.",
  },
  es: {
    title: "Cómo Hablar con tu Manager en Inglés en las 1-1",
    description:
      "El lenguaje que necesitas para dar updates, pedir feedback, hablar de problemas y hacer crecer tu carrera en inglés.",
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
    alternates: {
      canonical: "https://www.lingua-e.com/one-on-one-en-ingles",
      languages: {
        "en": "https://www.lingua-e.com/en/one-on-one-en-ingles",
        "es": "https://www.lingua-e.com/es/one-on-one-en-ingles",
        "x-default": "https://www.lingua-e.com/en/one-on-one-en-ingles",
      },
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
  dateModified: "2026-06-20",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose p:first-of-type"],
  },
  relatedLink: [
    "https://lingua-e.com/standup-phrases",
    "https://lingua-e.com/behavioral-interview-questions",
    "https://lingua-e.com/negotiating-deadlines-in-english",
  ],
  about: [
    { "@type": "Thing", "name": "1-on-1 meetings in English" },
    { "@type": "Thing", "name": "Manager communication for developers" },
    { "@type": "Thing", "name": "Career growth English phrases" },
    { "@type": "Thing", "name": "Professional English workplace" },
  ],
  keywords: "one on one English, 1-1 meeting manager English, feedback request English, promotion conversation English, blocker manager English, status update 1-1, developer career English, growth mindset phrases",
  articleBody: "In a 1-on-1, connect your work to results: instead of 'I worked on the payment service', say 'I finished the refactor and it reduced the error rate by 30%.' When raising a blocker, always bring a proposed solution so you sound proactive rather than complaining.",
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
