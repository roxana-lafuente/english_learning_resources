import PhrasalVerbsContent from "./PhrasalVerbsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phrasal Verbs for Developers",
  description:
    "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
  alternates: { canonical: "/phrasal-verbs" },
  openGraph: {
    title: "Phrasal Verbs for Developers — Lingua-e",
    description:
      "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
    url: "/phrasal-verbs",
  },
};

export default function PhrasalVerbsPage() {
  return <PhrasalVerbsContent />;
}
