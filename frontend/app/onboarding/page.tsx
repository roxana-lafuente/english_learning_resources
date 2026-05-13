import OnboardingContent from "./OnboardingContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get started",
  robots: { index: false },
};

export default function OnboardingPage() {
  return <OnboardingContent />;
}
