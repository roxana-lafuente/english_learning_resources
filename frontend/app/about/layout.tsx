import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lingua-e was built by a developer who froze in English meetings despite years of study. Learn why context-specific practice for Spanish-speaking engineers changes everything.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Lingua-e",
    description:
      "Lingua-e was built by a developer who froze in English meetings despite years of study. Learn why context-specific practice for Spanish-speaking engineers changes everything.",
    url: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
