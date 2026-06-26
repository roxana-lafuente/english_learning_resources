import TensePracticeContent from "./TensePracticeContent";
import { TENSE_CONTENT, TENSE_ORDER } from "../data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const BASE_URL = "https://www.lingua-e.com";

export function generateStaticParams() {
  return TENSE_ORDER.map((tense) => ({ tense }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tense: string }>;
}): Promise<Metadata> {
  const { tense } = await params;
  const name = TENSE_CONTENT.en.tenseNames[tense as keyof typeof TENSE_CONTENT.en.tenseNames];
  if (!name) return {};
  return {
    title: `${name} Practice`,
    description: `Free interactive exercises for the ${name} with real developer context examples.`,
    openGraph: {
      title: `${name} Practice | Lingua-e`,
      description: `Free interactive exercises for the ${name} with real developer context examples.`,
    },
  };
}

export default async function TensePracticePage({
  params,
}: {
  params: Promise<{ tense: string }>;
}) {
  const { tense } = await params;
  if (!(TENSE_ORDER as readonly string[]).includes(tense)) notFound();

  const name =
    TENSE_CONTENT.en.tenseNames[tense as keyof typeof TENSE_CONTENT.en.tenseNames];
  const description =
    TENSE_CONTENT.en.tenseDescriptions[tense as keyof typeof TENSE_CONTENT.en.tenseDescriptions];
  const url = `${BASE_URL}/practice/verb-tenses/${tense}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Practice", item: `${BASE_URL}/practice` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Verb Tenses",
        item: `${BASE_URL}/practice/verb-tenses`,
      },
      { "@type": "ListItem", position: 4, name: `${name} Practice`, item: url },
    ],
  };

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${name} Practice`,
    description: `Free interactive exercises for the ${name} with real developer context examples. ${description}.`,
    url,
    inLanguage: ["en", "es"],
    educationalLevel: "A1, A2, B1",
    teaches: [
      `${name} in English`,
      `When to use the ${name}`,
      `${name} with developer examples`,
    ],
    provider: {
      "@type": "Organization",
      name: "Lingua-e",
      url: BASE_URL,
    },
    isAccessibleForFree: true,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
      />
      <TensePracticeContent tenseId={tense} />
    </>
  );
}
