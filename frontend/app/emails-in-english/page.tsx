import EmailsInEnglishContent from "./EmailsInEnglishContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Writing Professional Emails in English: A Guide for Software Developers",
    description:
      "How to write emails that are clear, polite, and appropriate for your workplace, whether you are following up on a PR, escalating a bug, or asking for help.",
  },
  es: {
    title: "Cómo escribir emails profesionales en inglés: guía para developers",
    description:
      "Cómo escribir emails claros, educados y apropiados para tu entorno laboral, tanto si haces un follow-up de un PR como si escalas un bug o pides ayuda.",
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
      canonical: "https://www.lingua-e.com/emails-in-english",
      languages: {
        "en": "https://www.lingua-e.com/en/emails-in-english",
        "es": "https://www.lingua-e.com/es/emails-in-english",
        "x-default": "https://www.lingua-e.com/en/emails-in-english",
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
    "https://lingua-e.com/negotiating-deadlines-in-english",
    "https://lingua-e.com/one-on-one-en-ingles",
  ],
  about: [
    { "@type": "Thing", "name": "Professional email writing for developers" },
    { "@type": "Thing", "name": "Business English emails" },
    { "@type": "Thing", "name": "Workplace communication English" },
    { "@type": "Thing", "name": "Developer professional writing" },
  ],
  keywords: "professional emails English developers, work email phrases, follow up email English, escalation email, access request email, formal email closing, developer email templates, workplace email English",
  articleBody: "Professional emails in English follow clear patterns. For access requests: state who you are, why you need access, and exactly what you need. For follow-ups: assume good faith and keep it short. Avoid 'Please advise' as it sounds cold; ask specifically instead.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I include in an access request email?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "State who you are, why you need access, and what exactly you need. Be specific: 'Could you add me to the payments-team group in AWS?'",
      },
    },
    {
      "@type": "Question",
      name: "When should I use Best regards instead of Thanks in a work email?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use 'Best regards' for external contacts or first contact with someone more formal. Use 'Thanks' when asking for help or someone is assisting you.",
      },
    },
    {
      "@type": "Question",
      name: "What email phrase should I avoid when escalating a blocked task?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Avoid 'Please advise' as it sounds cold. Instead ask specifically: 'Could you help unblock the database migration approval?'",
      },
    },
    {
      "@type": "Question",
      name: "How do I follow up on an unanswered email professionally?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Send one brief follow-up that assumes good faith: 'Just following up on my email from Monday. Let me know if you need any additional context.'",
      },
    },
  ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <EmailsInEnglishContent />
    </>
  );
}
