import CodingAcronymsContent from "./CodingAcronymsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Acronyms Every Developer Should Know",
  description:
    "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
  alternates: { canonical: "/coding-acronyms" },
  openGraph: {
    title: "Coding Acronyms Every Developer Should Know — Lingua-e",
    description:
      "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
    url: "/coding-acronyms",
  },
};

export default function CodingAcronymsPage() {
  return <CodingAcronymsContent />;
}
