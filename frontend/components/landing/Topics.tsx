import IconBadge from "@/components/IconBadge";

type Topic = {
  icon: React.ReactNode;
  title: string;
  description: string;
  exercises: number;
  level: string;
};

const topics: Topic[] = [
  {
    icon: (
      // Chat bubble — Daily Standup
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
    ),
    title: "Daily Standup",
    description: "Report progress, flag blockers, and sound fluent doing it.",
    exercises: 24,
    level: "A2 – B2",
  },
  {
    icon: (
      // Check circle — Code Reviews
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    ),
    title: "Code Reviews",
    description: "Give and receive feedback clearly, professionally, and kindly.",
    exercises: 32,
    level: "B1 – C1",
  },
  {
    icon: (
      // Pencil — Technical Writing
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
      </svg>
    ),
    title: "Technical Writing",
    description: "Write documentation, PRs, and Slack messages people actually read.",
    exercises: 28,
    level: "B1 – C1",
  },
  {
    icon: (
      // Warning triangle — Incident Response
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
      </svg>
    ),
    title: "Incident Response",
    description: "Communicate calmly and clearly when everything is on fire.",
    exercises: 20,
    level: "B2 – C1",
  },
  {
    icon: (
      // Person — Job Interviews
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    ),
    title: "Job Interviews",
    description: "Answer technical and behavioural questions with confidence.",
    exercises: 36,
    level: "B1 – C2",
  },
  {
    icon: (
      // Bar chart — Presenting to Stakeholders
      <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
        <path d="M4 9h4v11H4zm6-4h4v15h-4zm6 7h4v8h-4z" />
      </svg>
    ),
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
          <h2 className="text-[44px] font-extrabold text-[rgb(255,55,1)] mb-5">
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
              className="rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <IconBadge>{topic.icon}</IconBadge>
              <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-2">
                {topic.title}
              </h3>
              <p className="text-[16px] text-neutral-600 leading-relaxed mb-6">
                {topic.description}
              </p>
              <div className="flex items-center justify-between text-[15px] text-neutral-500">
                <span>{topic.exercises} exercises</span>
                <span className="rounded-full bg-[rgb(255,239,234)] px-3 py-1 text-[rgb(255,55,1)] font-medium">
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
