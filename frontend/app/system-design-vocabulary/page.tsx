import SystemDesignVocabularyContent from "./SystemDesignVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "System Design Vocabulary Every Developer Should Know",
    description:
      "The key concepts, terms, and tradeoffs that come up in every system design interview. Learn what they mean and how to use them confidently in English.",
  },
  es: {
    title: "Vocabulario de diseño de sistemas que todo developer debería conocer",
    description:
      "Los conceptos clave, términos y tradeoffs que aparecen en todas las entrevistas de diseño de sistemas. Aprende qué significan y cómo usarlos con confianza en inglés.",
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
      canonical: "https://www.lingua-e.com/system-design-vocabulary",
      languages: {
        "en": "https://www.lingua-e.com/en/system-design-vocabulary",
        "es": "https://www.lingua-e.com/es/system-design-vocabulary",
        "x-default": "https://www.lingua-e.com/en/system-design-vocabulary",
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
      name: "System Design Vocabulary Every Developer Should Know",
      item: "https://lingua-e.com/system-design-vocabulary",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "System Design Vocabulary Every Developer Should Know",
  description:
    "The key concepts, terms, and tradeoffs that come up in every system design interview: load balancers, caching, CAP theorem, consistency, latency, and more.",
  url: "https://lingua-e.com/system-design-vocabulary",
  datePublished: "2026-04-30",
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
    "https://lingua-e.com/solid-principles",
    "https://lingua-e.com/talking-about-code",
  ],
  about: [
    { "@type": "Thing", "name": "System design vocabulary" },
    { "@type": "Thing", "name": "Distributed systems terminology" },
    { "@type": "Thing", "name": "Architecture interview English" },
    { "@type": "Thing", "name": "Scalability concepts English" },
  ],
  keywords: "system design vocabulary, CAP theorem English, horizontal scaling meaning, load balancer interview, eventual consistency explained, sharding database, ACID properties, rate limiting system design, message queue interview",
  articleBody: "In system design interviews, every design decision involves tradeoffs: using the word 'tradeoff' correctly signals seniority. The CAP theorem states that a distributed system can only guarantee two of three properties: Consistency, Availability, and Partition tolerance. In practice the choice is between consistency and availability.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "System Design Vocabulary for Software Developers",
  description: "Key system design terms used in technical interviews and architecture discussions: scalability, caching, consistency, and reliability",
  url: "https://lingua-e.com/system-design-vocabulary",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "Horizontal scaling",
      description: "Adding more machines to handle increased load. Each machine handles a share of the traffic. Preferred for stateless services. Also called scaling out.",
    },
    {
      "@type": "DefinedTerm",
      name: "Vertical scaling",
      description: "Increasing the CPU, RAM, or disk of an existing machine. Simpler to implement but has a hard upper limit and creates a single point of failure. Also called scaling up.",
    },
    {
      "@type": "DefinedTerm",
      name: "Sharding",
      description: "Splitting a database into smaller pieces distributed across multiple servers. Each shard holds a subset of the data. Enables horizontal scaling of databases.",
    },
    {
      "@type": "DefinedTerm",
      name: "Load balancer",
      description: "A component that distributes incoming traffic across multiple servers to prevent any single server from becoming a bottleneck.",
    },
    {
      "@type": "DefinedTerm",
      name: "CDN",
      description: "Content Delivery Network. A geographically distributed network of servers that cache static content close to users to reduce latency.",
    },
    {
      "@type": "DefinedTerm",
      name: "CAP theorem",
      description: "A distributed system can only guarantee two of three properties: Consistency, Availability, and Partition tolerance. In practice, the real choice is between consistency and availability.",
    },
    {
      "@type": "DefinedTerm",
      name: "Eventual consistency",
      description: "All nodes will eventually converge to the same state, but reads may return stale data in the short term. Accepted in high-availability systems like DNS and shopping carts.",
    },
    {
      "@type": "DefinedTerm",
      name: "ACID",
      description: "Properties that guarantee reliable database transactions: Atomicity, Consistency, Isolation, and Durability.",
    },
    {
      "@type": "DefinedTerm",
      name: "Rate limiting",
      description: "Controlling the number of requests a client can make in a given time window. Protects the system from abuse and DDoS attacks.",
    },
    {
      "@type": "DefinedTerm",
      name: "Message queue",
      description: "A buffer that decouples producers from consumers. Enables async processing and absorbs traffic spikes. Examples: Kafka, RabbitMQ, SQS.",
    },
    {
      "@type": "DefinedTerm",
      name: "Tradeoff",
      description: "Accepting a worse outcome in one dimension to get a better outcome in another. Every design decision involves tradeoffs. Using this word correctly signals seniority in a system design interview.",
    },
    {
      "@type": "DefinedTerm",
      name: "Bottleneck",
      description: "The component that limits the overall performance of the system. Identifying bottlenecks and explaining how to relieve them is a core skill in system design interviews.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the CAP theorem in system design?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CAP theorem states that a distributed system can only guarantee two of three properties: Consistency (every read gets the latest write), Availability (every request gets a response), and Partition tolerance (the system works despite network splits). In practice, partition tolerance is required, so the real design choice is between consistency and availability.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between horizontal and vertical scaling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Horizontal scaling (scaling out) means adding more machines to handle increased load. It is preferred for stateless services and has no hard upper limit. Vertical scaling (scaling up) means increasing the CPU, RAM, or disk of an existing machine. It is simpler to implement but has a physical upper limit and creates a single point of failure.",
      },
    },
    {
      "@type": "Question",
      name: "What is a load balancer and when do you use one?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A load balancer is a component that distributes incoming traffic across multiple servers to prevent any single server from becoming a bottleneck. It can operate at Layer 4 (routing by IP and port, faster) or Layer 7 (routing by HTTP headers and URLs, more flexible). Load balancers are used whenever you scale a service to more than one instance.",
      },
    },
    {
      "@type": "Question",
      name: "What is a tradeoff in system design interviews?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A tradeoff means accepting a worse outcome in one dimension to get a better outcome in another. Every design decision involves tradeoffs: for example, choosing strong consistency over availability, or horizontal over vertical scaling. Interviewers expect you to name the tradeoffs in your design decisions. Using this word correctly signals seniority.",
      },
    },
    {
      "@type": "Question",
      name: "What is eventual consistency vs strong consistency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Strong consistency means any read always returns the result of the most recent write. It requires coordination between nodes, which adds latency. Eventual consistency means all nodes will eventually reach the same state, but reads may return stale data in the short term. Eventual consistency is accepted in high-availability systems like DNS and shopping carts. Strong consistency is required for financial transactions and inventory systems.",
      },
    },
  ],
};

export default function SystemDesignVocabularyPage() {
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
      <SystemDesignVocabularyContent />
    </>
  );
}
