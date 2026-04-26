import A1IndexContent from "./A1IndexContent";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free A1 English Exercises for Developers | Lingua-e",
  description:
    "Practice A1-level English for software developers, no sign-up required. Try vocabulary, grammar, and listening exercises organised by topic.",
};

interface A1Topic {
  slug: string;
  title: string;
  description: string | null;
  description_es: string | null;
}

async function getTopics(): Promise<A1Topic[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.topics ?? [];
  } catch {
    return [];
  }
}

export default async function A1IndexPage() {
  const topics = await getTopics();

  return (
    <>
      <Header />
      <A1IndexContent topics={topics} />
    </>
  );
}
