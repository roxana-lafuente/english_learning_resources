import SolidPrinciplesContent from "./SolidPrinciplesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SOLID Principles Explained in English: A Guide for Developers",
  description:
    "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  openGraph: {
    title: "SOLID Principles Explained in English: A Guide for Developers | Lingua-e",
    description:
      "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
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
      name: "SOLID Principles in English",
      item: "https://lingua-e.com/solid-principles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SOLID Principles Explained in English: A Guide for Developers",
  description:
    "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  url: "https://lingua-e.com/solid-principles",
  datePublished: "2026-06-15",
  dateModified: "2026-06-15",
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
      name: "What does the Single Responsibility Principle mean in Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A class should have only one reason to change. Each class should do one thing well. A UserManager class should not also handle emails and reporting.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Open Closed Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Software should be open for extension but closed for modification. Add new behavior through inheritance or strategies, not by editing existing classes.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Liskov Substitution Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Objects of a subclass should be replaceable with objects of the parent class without breaking the program. A Penguin subclass cannot override Bird's fly() method.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Dependency Inversion Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "High-level modules should depend on abstractions, not concrete implementations. Inject dependencies so you can swap MySQLDatabase for PostgreSQLDatabase without changing business logic.",
      },
    },
  ],
};

export default function SolidPrinciplesPage() {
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
      <SolidPrinciplesContent />
    </>
  );
}
