import CefrContent from "./CefrContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CEFR Levels",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  alternates: { canonical: "/cefr" },
  openGraph: {
    title: "CEFR Levels — Lingua-e",
    description:
      "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
    url: "/cefr",
  },
};

export default function CefrPage() {
  return <CefrContent />;
}
