import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import Link from "next/link";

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
      <main className="min-h-screen bg-[#f8f5f0]">
        {/* Hero */}
        <section className="px-6 py-14 md:py-20 text-center max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-4">
            Free A1 exercises
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-900 leading-tight mb-4">
            English for developers,{" "}
            <span className="text-[rgb(255,55,1)]">no account needed</span>
          </h1>
          <p className="text-[17px] text-neutral-600 leading-relaxed mb-8">
            Try A1-level exercises organised by topic. Pick what matters to you and start practising right now.
          </p>
          <Link
            href="/signup"
            className="inline-block rounded-xl bg-[rgb(255,55,1)] px-8 py-3.5 text-[16px] font-bold text-white shadow-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            Sign up free to unlock all levels
          </Link>
        </section>

        {/* Topic grid */}
        <section className="px-6 pb-20 max-w-3xl mx-auto">
          {topics.length === 0 ? (
            <p className="text-center text-neutral-500">No topics available yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {topics.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/a1/${topic.slug}`}
                  className="group block bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 hover:border-[rgb(255,55,1)] hover:shadow-md transition-all duration-200"
                >
                  <h2 className="text-[18px] font-bold text-neutral-900 mb-2 group-hover:text-[rgb(255,55,1)] transition-colors">
                    {topic.title}
                  </h2>
                  {topic.description_es && (
                    <p className="text-[14px] text-neutral-500 leading-relaxed">
                      {topic.description_es}
                    </p>
                  )}
                  {!topic.description_es && topic.description && (
                    <p className="text-[14px] text-neutral-500 leading-relaxed">
                      {topic.description}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1 mt-4 text-[13px] font-semibold text-[rgb(255,55,1)]">
                    Start exercises
                    <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
