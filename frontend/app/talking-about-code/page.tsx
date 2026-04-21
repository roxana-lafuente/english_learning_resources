import TalkingAboutCodeContent from "./TalkingAboutCodeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Talk About Code in English",
  description:
    "Learn how to explain, present, and discuss code in English: the verbs developers use to describe what code does, sentence patterns for walkthroughs, and phrases for code reviews and pair programming.",
  alternates: { canonical: "/talking-about-code" },
  openGraph: {
    title: "How to Talk About Code in English — Lingua-e",
    description:
      "Learn how to explain, present, and discuss code in English: the verbs developers use to describe what code does, sentence patterns for walkthroughs, and phrases for code reviews and pair programming.",
    url: "/talking-about-code",
  },
};

export default function TalkingAboutCodePage() {
  return <TalkingAboutCodeContent />;
}
