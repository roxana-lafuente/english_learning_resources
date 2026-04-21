import VerbTensesIndexContent from "./VerbTensesIndexContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verb Tenses Practice",
  description:
    "Practice the 9 essential English verb tenses with free interactive exercises built around real developer conversations.",
  alternates: { canonical: "/practice/verb-tenses" },
  openGraph: {
    title: "Verb Tenses Practice — Lingua-e",
    description:
      "Practice the 9 essential English verb tenses with free interactive exercises built around real developer conversations.",
    url: "/practice/verb-tenses",
  },
};

export default function VerbTensesIndexPage() {
  return <VerbTensesIndexContent />;
}
