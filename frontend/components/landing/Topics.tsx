const topics = [
  {
    emoji: "🗣️",
    title: "Daily Standup",
    description: "Report progress, flag blockers, and sound fluent doing it.",
    exercises: 24,
    level: "A2 – B2",
  },
  {
    emoji: "🔍",
    title: "Code Reviews",
    description: "Give and receive feedback clearly, professionally, and kindly.",
    exercises: 32,
    level: "B1 – C1",
  },
  {
    emoji: "✍️",
    title: "Technical Writing",
    description: "Write documentation, PRs, and Slack messages people actually read.",
    exercises: 28,
    level: "B1 – C1",
  },
  {
    emoji: "🚨",
    title: "Incident Response",
    description: "Communicate calmly and clearly when everything is on fire.",
    exercises: 20,
    level: "B2 – C1",
  },
  {
    emoji: "🤝",
    title: "Job Interviews",
    description: "Answer technical and behavioural questions with confidence.",
    exercises: 36,
    level: "B1 – C2",
  },
  {
    emoji: "📊",
    title: "Presenting to Stakeholders",
    description: "Explain technical decisions to non-technical audiences.",
    exercises: 22,
    level: "B2 – C2",
  },
];

export default function Topics() {
  return (
    <section id="topics" className="bg-white py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[#ff3701] mb-5">
            Learning paths built for your work
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-2xl mx-auto">
            Every topic covers the real scenarios you face every week.
            No textbook English. No generic phrases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="group rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[#ff7101] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="text-[48px] mb-4">{topic.emoji}</div>
              <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-2">
                {topic.title}
              </h3>
              <p className="text-[16px] text-neutral-600 leading-relaxed mb-6">
                {topic.description}
              </p>
              <div className="flex items-center justify-between text-[15px] text-neutral-500">
                <span>{topic.exercises} exercises</span>
                <span className="rounded-full bg-[rgb(255,239,234)] px-3 py-1 text-[#ff3701] font-medium">
                  {topic.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
