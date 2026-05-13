import type { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for using the Lingua-e platform.",
};

export default function TermsPage() {
  return <TermsContent />;
}
