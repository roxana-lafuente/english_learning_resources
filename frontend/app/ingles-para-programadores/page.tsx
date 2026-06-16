import InglesProgramadoresContent from "./InglesProgramadoresContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inglés para Programadores: Guía Completa para Empresas Internacionales | Lingua-e",
  description:
    "Todo lo que necesitas para usar el inglés como developer: standups, pull requests, emails, entrevistas técnicas y vocabulario técnico. La guía completa de inglés para programadores.",
  openGraph: {
    title: "Inglés para Programadores: Guía Completa para Empresas Internacionales | Lingua-e",
    description:
      "Todo lo que necesitas para usar el inglés como developer: standups, pull requests, emails, entrevistas técnicas y vocabulario técnico. La guía completa de inglés para programadores.",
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
      name: "Inglés para Programadores",
      item: "https://lingua-e.com/ingles-para-programadores",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
  description:
    "Todo lo que necesitas para usar el inglés como developer: standups, pull requests, emails, entrevistas técnicas y vocabulario técnico.",
  url: "https://lingua-e.com/ingles-para-programadores",
  datePublished: "2026-06-16",
  dateModified: "2026-06-16",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function InglesProgramadoresPage() {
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
      <InglesProgramadoresContent />
    </>
  );
}
