import type { Metadata } from "next";
import GithubVocabContent from "./GithubVocabContent";

export const metadata: Metadata = {
  title: "GitHub Vocabulary Practice - Lingua-e",
  description: "Learn the English vocabulary of GitHub: commits, pull requests, reviews, and more.",
};

export default function GithubVocabPage() {
  return <GithubVocabContent />;
}
