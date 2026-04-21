import TensePracticeContent from "./TensePracticeContent";
import { TENSE_CONTENT, TENSE_ORDER } from "../data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
    alternates: { canonical: `/practice/verb-tenses/${tense}` },
    openGraph: {
      title: `${name} Practice — Lingua-e`,
      description: `Free interactive exercises for the ${name} with real developer context examples.`,
      url: `/practice/verb-tenses/${tense}`,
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
  return <TensePracticeContent tenseId={tense} />;
}
