import Link from "next/link";

export default function Hero() {
  return (
    <>
      <section className="bg-[rgb(255,239,234)] pt-16 pb-20 px-6 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-[#f8d7cc] border border-[rgb(255,55,1)]/20 px-5 py-2 text-[16px] font-semibold text-[rgb(255,55,1)] mb-8">
            English for Software Developers
          </span>

          <h1 className="text-[56px] leading-[1.1] font-extrabold text-[rgb(255,55,1)] mb-8 tracking-tight">
            Stop translating in your head.
            <br />
            <span className="text-[#1a1a1a]">Start leading in English.</span>
          </h1>

          <p className="text-[22px] text-neutral-700 leading-relaxed max-w-2xl mx-auto mb-12">
            You write the code. You know the answers. But in standups, code
            reviews, and Slack threads — you hold back. Lingua-e gives you the
            exact English you need to be heard, respected, and promoted at
            international tech companies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="rounded-xl bg-[rgb(255,55,1)] px-10 py-5 text-[20px] font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Start for free
            </Link>
            <Link
              href="#how-it-works"
              className="rounded-xl border-2 border-[rgb(255,55,1)] px-10 py-5 text-[20px] font-bold text-[rgb(255,55,1)] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              See how it works
            </Link>
          </div>

          <p className="mt-6 text-[15px] text-neutral-500">
            No credit card required · Available in Spanish and Italian
          </p>
        </div>
      </section>

      <section className="bg-[rgb(255,55,1)] py-16 px-6">
        <div className="mx-auto max-w-3xl grid grid-cols-3 gap-8 text-center">
          {[
            { stat: "10,000+", label: "interactive exercises" },
            { stat: "13+ topics", label: "covering real work scenarios" },
            { stat: "5 min/day", label: "is all it takes" },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <div className="text-[40px] font-extrabold text-white">{stat}</div>
              <div className="text-[17px] text-white/80 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
