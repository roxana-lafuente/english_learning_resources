import ScrumContent from "./ScrumContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scrum Meetings in English",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  alternates: { canonical: "/scrum" },
  openGraph: {
    title: "Scrum Meetings in English — Lingua-e",
    description:
      "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
    url: "/scrum",
  },
};

export default function ScrumPage() {
  return <ScrumContent />;
}
