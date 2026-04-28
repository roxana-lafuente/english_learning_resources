import OnboardingContent from "./OnboardingContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get started — Lingua-e",
  robots: { index: false },
};

export default function OnboardingPage() {
  return <OnboardingContent />;
}
