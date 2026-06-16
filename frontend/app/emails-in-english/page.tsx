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
