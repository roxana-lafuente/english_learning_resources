import NegotiatingDeadlinesContent from "./NegotiatingDeadlinesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
    description:
      "Deadlines are negotiable. Most developers do not know how to push back without sounding difficult. This guide gives you the exact phrases to use.",
  },
  es: {
    title: "Cómo Negociar Plazos en Inglés: Frases y Estrategias para Developers",
    description:
      "Los plazos son negociables. La mayoría de los developers no saben cómo rechazarlos sin parecer difíciles. Esta guía te da las frases exactas que necesitas.",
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
      canonical: "https://www.lingua-e.com/negotiating-deadlines-in-english",
      languages: {
        "en": "https://www.lingua-e.com/en/negotiating-deadlines-in-english",
        "es": "https://www.lingua-e.com/es/negotiating-deadlines-in-english",
        "x-default": "https://www.lingua-e.com/en/negotiating-deadlines-in-english",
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
      name: "How to Negotiate Deadlines in English",
      item: "https://lingua-e.com/negotiating-deadlines-in-english",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
  description:
    "Learn how to push back on unrealistic deadlines, flag risks early, ask for more time, and negotiate scope in professional English. Exact phrases for Spanish-speaking developers.",
  url: "https://lingua-e.com/negotiating-deadlines-in-english",
  datePublished: "2026-06-18",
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
    "https://lingua-e.com/emails-in-english",
    "https://lingua-e.com/one-on-one-en-ingles",
    "https://lingua-e.com/standup-phrases",
  ],
  about: [
    { "@type": "Thing", "name": "Deadline negotiation in English" },
    { "@type": "Thing", "name": "Professional English for developers" },
    { "@type": "Thing", "name": "Workplace negotiation skills" },
    { "@type": "Thing", "name": "Risk communication English" },
  ],
  keywords: "negotiating deadlines English, push back deadline English, asking more time English, scope negotiation developer, professional English deadline, unrealistic deadline phrase, sprint deadline phrases, flag risk English",
  articleBody: "Deadlines are negotiable, but most developers do not know the phrases to push back without sounding difficult. The key is to acknowledge the deadline, give a clear reason, and propose an alternative: 'I want to be realistic with you rather than commit to something I cannot deliver. Can we talk about scope or timeline?'",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I tell my manager I cannot meet a deadline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Always explain why and offer an alternative date or reduced scope. Say: 'I can deliver X by Friday, but Y would need to move to next sprint.'",
      },
    },
    {
      "@type": "Question",
      name: "What should I say when I need more time to finish a task?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Acknowledge, give a reason, and propose a new date: 'I hit an unexpected blocker. Can we move the deadline to Thursday?'",
      },
    },
    {
      "@type": "Question",
      name: "How do I push back on an unrealistic deadline professionally?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I want to be realistic with you rather than commit to something I cannot deliver. Can we talk about scope or timeline?'",
      },
    },
  ],
};

export default function NegotiatingDeadlinesPage() {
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
      <NegotiatingDeadlinesContent />
    </>
  );
}
