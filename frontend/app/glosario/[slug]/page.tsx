import GlosarioTermContent from "./GlosarioTermContent";
import { TERMS } from "@/app/glosario/terms";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return TERMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = ((await headers()).get("x-locale") ?? "es") as "en" | "es";
  const term = TERMS.find((t) => t.slug === slug);
  if (!term) return {};

  const word = term.en.word;
  const title = `¿Qué significa "${word}" en programación? | Lingua-e`;
  const descriptionEs = `Aprende qué es ${word} en programación e informática: definición clara en español, ejemplos reales y cómo se usa en el desarrollo de software.`;
  const descriptionEn = `Learn what ${word} means in software development: clear definition, real examples, and how developers use it every day.`;
  const description = locale === "en" ? descriptionEn : descriptionEs;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `https://www.lingua-e.com/glosario/${term.slug}`,
      languages: {
        en: `https://www.lingua-e.com/en/glosario/${term.slug}`,
        es: `https://www.lingua-e.com/es/glosario/${term.slug}`,
        "x-default": `https://www.lingua-e.com/es/glosario/${term.slug}`,
      },
    },
  };
}

export default async function GlosarioTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = TERMS.find((t) => t.slug === slug);
  if (!term) notFound();

  const word = term.en.word;
  const title = `¿Qué significa "${word}" en programación? | Lingua-e`;
  const descriptionEs = `Aprende qué es ${word} en programación e informática: definición clara en español, ejemplos reales y cómo se usa en el desarrollo de software.`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: descriptionEs,
    url: `https://www.lingua-e.com/glosario/${term.slug}`,
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
    author: {
      "@type": "Person",
      name: "Roxana Lafuente",
      url: "https://www.roxanalafuente.com",
    },
    publisher: { "@type": "Organization", name: "Lingua-e", url: "https://www.lingua-e.com" },
    inLanguage: ["en", "es"],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lingua-e.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Glosario",
        item: "https://www.lingua-e.com/glosario",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: term.en.word,
        item: `https://www.lingua-e.com/glosario/${term.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GlosarioTermContent term={term} />
    </>
  );
}
