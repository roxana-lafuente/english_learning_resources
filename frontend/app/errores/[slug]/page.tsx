import ErrorContent from "@/components/errores/ErrorContent";
import { ERRORS } from "@/app/errores/errors";
import { highlightExample } from "@/lib/highlight";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return ERRORS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = ((await headers()).get("x-locale") ?? "es") as "en" | "es";
  const error = ERRORS.find((e) => e.slug === slug);
  if (!error) return {};

  const name = error.es.name;
  const title = `¿Qué significa ${name}? | Lingua-e`;
  const descriptionEs = error.es.definition.includes(". ")
    ? error.es.definition.split(". ")[0] + "."
    : error.es.definition;
  const descriptionEn = error.en.definition.includes(". ")
    ? error.en.definition.split(". ")[0] + "."
    : error.en.definition;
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
      canonical: `https://www.lingua-e.com/errores/${error.slug}`,
      languages: {
        en: `https://www.lingua-e.com/errors/${error.slug}`,
        es: `https://www.lingua-e.com/errores/${error.slug}`,
      },
    },
  };
}

export default async function ErroresTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const error = ERRORS.find((e) => e.slug === slug);
  if (!error) notFound();

  const highlightedExamples = await Promise.all(
    error.examples.map((ex) =>
      highlightExample(ex.triggerCode, ex.fixCode, ex.programmingLanguage)
    )
  );

  const name = error.es.name;
  const title = `¿Qué significa ${name}? | Lingua-e`;
  const description = error.es.definition.split(". ")[0] + ".";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `https://www.lingua-e.com/errores/${error.slug}`,
    datePublished: "2026-07-18",
    dateModified: "2026-07-18",
    author: {
      "@type": "Person",
      name: "Roxana Lafuente",
      url: "https://www.roxanalafuente.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Lingua-e",
      url: "https://www.lingua-e.com",
    },
    inLanguage: ["en", "es"],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.lingua-e.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Errores",
        item: "https://www.lingua-e.com/errores",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: error.es.name,
        item: `https://www.lingua-e.com/errores/${error.slug}`,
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
      <ErrorContent error={error} highlightedExamples={highlightedExamples} />
    </>
  );
}
