import LoginContent from "./LoginContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in — Lingua-e",
  description: "Log in to your Lingua-e account to continue practising English for software developers.",
  robots: { index: false },
};

export default function LoginPage() {
  return <LoginContent />;
}
