import ListeningChallengeContent from "./ListeningChallengeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Listening Mastery Challenge for Software Developers - Sign Up",
  description:
    "This free English Listening challenge is designed to help you prepare for working in an international environment as a Software Developer.",
  openGraph: {
    title: "English Listening Mastery Challenge for Software Developers - Sign Up",
    description:
      "This free English Listening challenge is designed to help you prepare for working in an international environment as a Software Developer.",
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

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "English Listening Mastery Challenge for Developers",
  description:
    "A free 5-day email challenge with daily tech-related English listening exercises for software developers. Starts the Monday after sign-up.",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "VirtualLocation",
    url: "https://lingua-e.com/listening-challenge",
  },
  organizer: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: "https://lingua-e.com/listening-challenge",
  },
  typicalAgeRange: "18-",
  inLanguage: "en",
};

export default function ListeningChallengePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <ListeningChallengeContent />
    </>
  );
}
