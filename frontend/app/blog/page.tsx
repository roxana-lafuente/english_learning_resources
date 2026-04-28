import BlogContent from "./BlogContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English for Developers Blog | Lingua-e",
  description:
    "Guides, vocabulary, and grammar resources for software developers learning English: CEFR levels, Scrum vocabulary, verb tenses, phrasal verbs, idioms, and more.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "English for Developers Blog | Lingua-e",
    description:
      "Guides, vocabulary, and grammar resources for software developers learning English: CEFR levels, Scrum vocabulary, verb tenses, phrasal verbs, idioms, and more.",
    url: "/blog",
  },
};

export default function BlogPage() {
  return <BlogContent />;
}
