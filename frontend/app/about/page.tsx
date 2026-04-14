import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">

        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              About Lingua-e
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight">
              {"I had a B2 level in English. And I still couldn't work confidently as a developer."}
            </h1>
          </div>
        </div>

        {/* Body */}
        <article className="mx-auto max-w-3xl px-6 py-20 text-[18px] text-[#1a1a1a] leading-relaxed space-y-10">

          {/* Opening */}
          <div className="space-y-4">
            <p>I had studied English since I was 6.</p>
            <p>I had visited the US.</p>
            <p>I had passed the First Certificate in English.</p>
            <p>{"On paper, I was \"good at English.\""}</p>
          </div>

          <p className="text-neutral-500">{"But in real life, back in 2015?"}</p>

          <div className="border-l-4 border-[rgb(255,55,1)] pl-6 space-y-3">
            <p>I froze in meetings.</p>
            <p>I froze in standups.</p>
            <p>I froze when I had to explain my code.</p>
          </div>

          <p>
            {"I knew what I wanted to say. I just couldn't say it clearly."}
          </p>

          {/* Realization */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              {"That's when I realized the real problem"}
            </h2>
            <p className="mb-4">
              The English you learn in courses is not the English developers use every day.
            </p>
            <p className="mb-4">
              {"As a developer, you read English constantly: Stack Overflow, documentation, error messages. You see words like "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">pull request</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">bug fix</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">rollout</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">sprint</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">feature</span>
              {"…"}
            </p>
            <p>
              {"And most English teachers can't really explain them, because they're too specific to coding."}
            </p>
          </div>

          {/* The gap */}
          <div className="bg-[rgb(255,239,234)] rounded-2xl p-8 space-y-4">
            <h2 className="text-[24px] font-extrabold text-[#1a1a1a]">
              This is the gap nobody is fixing
            </h2>
            <p>Most English apps teach generic English. Travel phrases. Random vocabulary. Gamified exercises.</p>
            <p>{"But you don't need to ask: \"Where is the train station?\""}</p>
            <p className="font-semibold">You need to:</p>
            <ul className="space-y-2 pl-1">
              {[
                "Explain your code",
                "Talk about bugs and decisions",
                "Answer interview questions clearly",
                "Speak in standups, PR reviews, Slack messages",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600 italic">And no one is training that.</p>
          </div>

          {/* Why I built it */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-6">
              I built Lingua-e because I saw this everywhere
            </h2>
            <p className="mb-6">Developers who:</p>
            <ul className="space-y-3 mb-8">
              {[
                "Can code at a high level",
                "Read English every day",
                "But freeze when speaking",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-4 text-neutral-700">
              <p>{"People who get rejected in interviews, not because of their skills, but because they couldn't express them clearly."}</p>
              <p>{"People who spent money on courses and still couldn't speak."}</p>
              <p>{"People who feel like: "}
                <span className="italic font-medium text-[#1a1a1a]">
                  {'"I know English… until I have to use it."'}
                </span>
              </p>
            </div>
          </div>

          {/* Personal story */}
          <div className="border-t border-neutral-100 pt-10">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              I was one of them
            </h2>
            <p className="mb-4">
              After more than 2,000 standups in English, something changed. Not because I learned more grammar. But because I started using English in real situations.
            </p>
            <p>
              I also started helping developer friends do the same, giving them simple ways to feel more confident when speaking. Lingua-e comes from that experience.
            </p>
          </div>

          {/* Not about perfection */}
          <div className="bg-[#1a1a1a] rounded-2xl p-8 text-white">
            <h2 className="text-[24px] font-extrabold mb-4">
              This is not about perfection
            </h2>
            <p className="text-neutral-400 mb-6">{"You don't need perfect grammar. You don't need a perfect accent."}</p>
            <p className="font-semibold mb-4">You need to:</p>
            <ul className="space-y-3 mb-8">
              {[
                "Respond without freezing",
                "Be clear and assertive",
                "Say what you actually mean",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-400">{"That's what gets you hired. That's what gets you promoted."}</p>
          </div>

          {/* What it unlocks */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              What this unlocks
            </h2>
            <ul className="space-y-3 mb-6">
              {["Better opportunities.", "Remote jobs.", "Higher salaries."].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg className="shrink-0 text-[rgb(255,55,1)]" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                  <span className="text-[18px]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600">
              {"Because English isn't just a skill. It's the key to better opportunities."}
            </p>
          </div>

          {/* What Lingua-e is really about */}
          <div className="border-t border-neutral-100 pt-10">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-6">
              What Lingua-e is really about
            </h2>
            <p className="mb-6 text-neutral-600">Closing the gap between:</p>
            <div className="space-y-4 text-[20px] font-semibold">
              <p className="text-neutral-500">{'"I understand English"'}</p>
              <p className="text-[rgb(255,55,1)]">{'"I can use it when it matters"'}</p>
            </div>
          </div>

          <p className="text-neutral-600">
            {"You don't need more lessons. You need practice that looks like your real life."}
          </p>

          <p className="text-[20px] font-bold">{"That's what Lingua-e is built for."}</p>

          {/* CTA */}
          <div className="border-t border-neutral-100 pt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/signup"
              className="inline-block bg-[rgb(255,55,1)] text-white font-semibold text-[16px] px-8 py-4 rounded-full hover:bg-[rgb(230,48,0)] transition-colors text-center"
            >
              Start for free
            </Link>
            <Link
              href="/#topics"
              className="inline-block border-2 border-neutral-200 text-[#1a1a1a] font-semibold text-[16px] px-8 py-4 rounded-full hover:border-neutral-400 transition-colors text-center"
            >
              See the topics
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
