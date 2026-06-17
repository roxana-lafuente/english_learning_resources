import ScrumContent from "./ScrumContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scrum English: Vocabulary for Every Ceremony",
  description:
    "The essential Scrum vocabulary in English: daily standup, sprint planning, sprint review, and retrospective. Phrases and examples for developers.",
  openGraph: {
    title: "Scrum English: Vocabulary for Every Ceremony | Lingua-e",
    description:
      "The essential Scrum vocabulary in English: daily standup, sprint planning, sprint review, and retrospective. Phrases and examples for developers.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Scrum Meetings in English: Vocabulary and Phrases for Developers", item: "https://lingua-e.com/scrum" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Scrum Meetings in English: Vocabulary and Phrases for Developers",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  url: "https://lingua-e.com/scrum",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between a Sprint Review and a Sprint Retrospective?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sprint Review focuses on what you completed and stakeholder feedback on the product. Retrospective focuses on how the team worked and what to improve next sprint.",
      },
    },
    {
      "@type": "Question",
      name: "What should I say when a story is not ready to estimate in backlog refinement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'We cannot estimate this without knowing the expected behavior' or 'This story needs more detail, we do not have the mockups yet.'",
      },
    },
    {
      "@type": "Question",
      name: "How do I push back on an unrealistic sprint goal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I am not confident we can finish this in one sprint' or 'We should commit to less and deliver than overpromise and miss.'",
      },
    },
    {
      "@type": "Question",
      name: "What does it mean when work carries forward in Scrum?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Work not completed in the current sprint that moves to the next sprint. Say: 'We ran into a blocker and this story is carrying forward.'",
      },
    },
  ],
};

export default function ScrumPage() {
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
      <ScrumContent />
    </>
  );
}
