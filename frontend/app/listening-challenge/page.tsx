import ListeningChallengeContent from "./ListeningChallengeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Better English Listening Skills in Just 5 Days",
  description:
    "Open doors to international projects and bigger paychecks. Join the free 5-day English listening challenge for software developers.",
  openGraph: {
    title: "Better English Listening Skills in Just 5 Days | Lingua-e",
    description:
      "Open doors to international projects and bigger paychecks. Join the free 5-day English listening challenge for software developers.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Listening Challenge",
      item: "https://lingua-e.com/listening-challenge",
    },
  ],
};

export default function ListeningChallengePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ListeningChallengeContent />
    </>
  );
}
