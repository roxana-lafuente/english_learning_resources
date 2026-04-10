const features = [
  {
    icon: "🎯",
    title: "Built around your actual job",
    description:
      "Every lesson is rooted in real developer scenarios — not small talk about the weather. You practice the language of pull requests, incident reports, and technical proposals.",
  },
  {
    icon: "🗺️",
    title: "Topic-based paths, not a rigid tree",
    description:
      "Choose what matters to you right now. Need to improve in code reviews this week? Go there directly. Lingua-e adapts to your priorities, not a fixed linear curriculum.",
  },
  {
    icon: "🧠",
    title: "Six exercise types that actually work",
    description:
      "Fill-the-gap, multiple choice, listening, reordering, reading comprehension, and odd-one-out — all designed to build muscle memory for the phrases you'll use tomorrow.",
  },
  {
    icon: "🌍",
    title: "Made for Spanish & Italian speakers",
    description:
      "Hints and explanations are available in your native language. We know exactly where Spanish and Italian speakers get tripped up in English — and we fix it.",
  },
  {
    icon: "🔥",
    title: "Streak-based motivation",
    description:
      "Consistency beats intensity. Five minutes a day builds more fluency than two hours on the weekend. Track your streak and watch your confidence compound.",
  },
  {
    icon: "📈",
    title: "Track your CEFR level",
    description:
      "Start at your current level — A1 to C2 — and see yourself move up. Know exactly where you stand and what to work on next.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[#ff3701] mb-5">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-2xl mx-auto">
            Lingua-e is focused. It does one thing: gets you speaking and
            writing English at work with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-[rgb(255,239,234)] p-8 hover:shadow-md transition-shadow"
            >
              <div className="text-[44px] mb-5">{f.icon}</div>
              <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-3">
                {f.title}
              </h3>
              <p className="text-[17px] text-neutral-600 leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
