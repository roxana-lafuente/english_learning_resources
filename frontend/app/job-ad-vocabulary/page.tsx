import JobAdVocabularyContent from "./JobAdVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Job Ad Vocabulary Every Developer Should Know",
    description:
      "The words you keep running into on LinkedIn and tech job boards. Learn what greenfield, IC, OTE, RSUs, and vesting actually mean so the next time you read a job ad, nothing is in code.",
  },
  es: {
    title: "Vocabulario de ofertas de empleo que todo developer debería conocer",
    description:
      "Las palabras con las que te encuentras una y otra vez en LinkedIn y en portales de empleo. Aprende qué significan greenfield, IC, OTE, RSUs y vesting para que la próxima oferta no esté escrita en clave.",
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
      canonical: "https://www.lingua-e.com/job-ad-vocabulary",
      languages: {
        "en": "https://www.lingua-e.com/en/job-ad-vocabulary",
        "es": "https://www.lingua-e.com/es/job-ad-vocabulary",
        "x-default": "https://www.lingua-e.com/en/job-ad-vocabulary",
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
      name: "Job Ad Vocabulary Every Developer Should Know",
      item: "https://lingua-e.com/job-ad-vocabulary",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Job Ad Vocabulary Every Developer Should Know",
  description:
    "The words you keep running into on LinkedIn and tech job boards: greenfield, IC, OTE, RSUs, vesting cliff, hands-on, and more. What they mean and how recruiters use them.",
  url: "https://lingua-e.com/job-ad-vocabulary",
  datePublished: "2026-05-13",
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
    "https://lingua-e.com/technical-interview-questions",
    "https://lingua-e.com/behavioral-interview-questions",
    "https://lingua-e.com/cefr-for-developers",
  ],
  about: [
    { "@type": "Thing", "name": "Tech job advertisement vocabulary" },
    { "@type": "Thing", "name": "Developer compensation terms" },
    { "@type": "Thing", "name": "Software job listing English" },
    { "@type": "Thing", "name": "Equity and RSU vocabulary" },
  ],
  keywords: "job ad vocabulary developers, greenfield project meaning, IC individual contributor, OTE meaning job offer, RSUs vesting explained, async-first company, visa sponsorship tech, equity refresh meaning, brownfield project",
  articleBody: "Tech job ads use terms like IC (Individual Contributor, meaning no people management), OTE (On-Target Earnings, total pay including variable), RSUs (Restricted Stock Units that vest over time), and greenfield (brand-new codebase with no existing constraints). Not knowing these makes it hard to evaluate whether a role is right for you.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Job Ad Vocabulary for Software Developers",
  description: "Terms used in tech job listings and offers: project types, roles, work modes, and compensation",
  url: "https://lingua-e.com/job-ad-vocabulary",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "Greenfield project",
      description: "A brand-new codebase with no existing code or constraints. You make architecture decisions from scratch. Often used as a selling point in job ads.",
    },
    {
      "@type": "DefinedTerm",
      name: "Brownfield project",
      description: "An existing codebase you have to work within. You inherit decisions, dependencies, and technical debt. Most real jobs are brownfield, even when the ad does not say so.",
    },
    {
      "@type": "DefinedTerm",
      name: "IC",
      description: "Individual Contributor. An engineer who builds and ships, as opposed to a manager who leads people. An IC role means no people management.",
    },
    {
      "@type": "DefinedTerm",
      name: "Tech lead",
      description: "A senior IC who guides the technical direction of a team. Still hands-on with code most of the time. Usually a senior or staff engineer with extra responsibility.",
    },
    {
      "@type": "DefinedTerm",
      name: "OTE",
      description: "On-Target Earnings. Total expected yearly pay if you hit 100% of your targets. Common in sales-adjacent roles. Always ask how the base and variable parts break down.",
    },
    {
      "@type": "DefinedTerm",
      name: "RSUs",
      description: "Restricted Stock Units. Company shares granted to you over time that are not yours until they vest. Public-company RSUs are easy to value; private-company RSUs depend on a future liquidity event.",
    },
    {
      "@type": "DefinedTerm",
      name: "Vesting cliff",
      description: "The minimum time you must stay at a company before any equity vests, usually one year. Leave before the cliff and you walk away with zero shares.",
    },
    {
      "@type": "DefinedTerm",
      name: "Async-first",
      description: "A work culture where writing things down is preferred over jumping on calls. Decisions happen in documents and threads rather than meetings.",
    },
    {
      "@type": "DefinedTerm",
      name: "Visa sponsorship",
      description: "The company will help you get a work visa to relocate. 'No sponsorship available' means they only hire candidates who already have the right to work in the country.",
    },
    {
      "@type": "DefinedTerm",
      name: "Equity refresh",
      description: "An extra grant of shares given after your initial grant starts vesting, so your total compensation does not drop off significantly in year four or five.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does IC mean in a tech job ad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "IC stands for Individual Contributor. It means an engineer who builds and ships product, as opposed to a manager who leads people. Most senior engineers stay on the IC track: senior, staff, and principal. If a job ad says 'IC role', it means there is no people management responsibility.",
      },
    },
    {
      "@type": "Question",
      name: "What is OTE in a job ad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "OTE stands for On-Target Earnings. It is the total expected yearly pay if you hit 100% of your targets. It is common in sales-adjacent roles. 'OTE $200k' usually means a lower base salary plus variable commission, not a guaranteed $200k salary. Always ask how the base and variable parts break down.",
      },
    },
    {
      "@type": "Question",
      name: "What is a greenfield project in a job description?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A greenfield project is a brand-new codebase with no existing code or technical constraints. You get to make architecture decisions from scratch. It is often used as a selling point in job ads. The opposite is a brownfield project, which is an existing codebase where you inherit decisions, dependencies, and technical debt.",
      },
    },
    {
      "@type": "Question",
      name: "What is vesting and a cliff in a job offer with equity?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vesting is the schedule on which equity (such as RSUs or options) becomes yours, typically over four years. A cliff is the minimum time you must stay before any equity vests, usually one year. If you leave before the cliff, you walk away with zero shares. After the cliff, equity typically vests monthly or quarterly.",
      },
    },
    {
      "@type": "Question",
      name: "What does async-first mean in a job listing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Async-first is a work culture where writing things down is preferred over jumping on calls. Decisions happen in documents and threads rather than meetings. It is a signal that the company takes distributed and remote work seriously, and that you will not be expected to be online at all hours for synchronous communication.",
      },
    },
  ],
};

export default function JobAdVocabularyPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <JobAdVocabularyContent />
    </>
  );
}
