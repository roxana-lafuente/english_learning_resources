import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import LevelTestContent from "./LevelTestContent";

export const metadata: Metadata = {
  title: "English Level Test for Developers | Lingua-e",
  description:
    "Find out your English level in 10 questions. Built for software developers who use English at work: standups, code reviews, technical discussions.",
  alternates: { canonical: "/english-for-developers-level-test" },
};

export default function LevelTestPage() {
  return (
    <>
      <Header />
      <LevelTestContent />
    </>
  );
}
