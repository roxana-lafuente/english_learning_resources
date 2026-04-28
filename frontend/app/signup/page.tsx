import SignupContent from "./SignupContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up — Lingua-e",
  description:
    "Create your free Lingua-e account and start practising the English you actually use at work: standups, code reviews, technical interviews, and more.",
  alternates: { canonical: "/signup" },
  openGraph: {
    title: "Sign up — Lingua-e",
    description:
      "Create your free Lingua-e account and start practising the English you actually use at work: standups, code reviews, technical interviews, and more.",
    url: "/signup",
  },
};

export default function SignupPage() {
  return <SignupContent />;
}
