import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — Lingua-e",
  description: "Privacy Policy for the Lingua-e platform.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
