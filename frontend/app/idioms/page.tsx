import IdiomsContent from "./IdiomsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Idioms Used in Tech Teams",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  alternates: { canonical: "/idioms" },
  openGraph: {
    title: "English Idioms Used in Tech Teams — Lingua-e",
    description:
      "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
    url: "/idioms",
  },
};

export default function IdiomsPage() {
  return <IdiomsContent />;
}
