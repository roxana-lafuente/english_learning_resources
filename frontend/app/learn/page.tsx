import LearnContent from "./LearnContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn — Lingua-e",
  robots: { index: false },
};

export default function LearnPage() {
  return <LearnContent />;
}
