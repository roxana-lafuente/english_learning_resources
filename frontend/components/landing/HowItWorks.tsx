const steps = [
  {
    number: "01",
    title: "Pick a topic that matters to you",
    description:
      "Choose from paths like Daily Standup, Code Reviews, Technical Writing, Incident Response, and more. Your learning follows your actual work — not someone else's curriculum.",
  },
  {
    number: "02",
    title: "Practice with real exercises",
    description:
      "Complete short, focused exercises built around authentic developer language. Listen, read, type, and think in English — all in under 10 minutes a day.",
  },
  {
    number: "03",
    title: "Get instant, clear feedback",
    description:
      "Every answer is graded instantly. When you're wrong, you see the correct form and why — with explanations in your native language if you need them.",
  },
  {
    number: "04",
    title: "Watch your level and streak grow",
    description:
      "Your CEFR level updates as you progress. Your streak keeps you accountable. In weeks, you'll notice the difference in real conversations.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[rgb(255,239,234)] py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[rgb(255,55,1)] mb-5">
            How it works
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-xl mx-auto">
            No fluff. Just a simple loop that builds real fluency, fast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex gap-6 rounded-2xl bg-white p-8 shadow-sm hover:scale-[1.02] transition-all duration-200"
            >
              <div className="text-[52px] font-extrabold text-[rgb(255,55,1)] leading-none shrink-0 select-none">
                {step.number}
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-3">
                  {step.title}
                </h3>
                <p className="text-[17px] text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
