import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Scrum Meetings in English",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  alternates: { canonical: "/scrum" },
  openGraph: {
    title: "Scrum Meetings in English — Lingua-e",
    description:
      "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
    url: "/scrum",
  },
};

const MEETINGS = [
  {
    id: "daily-standup",
    name: "Daily Standup",
    aka: "Daily Scrum",
    duration: "15 minutes",
    frequency: "Every working day",
    purpose:
      "A short synchronization meeting where each team member shares what they did yesterday, what they plan to do today, and any blockers standing in their way.",
    whoAttends: ["Developers", "Scrum Master", "Product Owner (optional)"],
    structure: [
      {
        question: "What did I do yesterday?",
        example:
          "I finished the authentication refactor and opened a pull request for review.",
      },
      {
        question: "What will I do today?",
        example:
          "I'm going to start working on the password reset flow and review two open PRs.",
      },
      {
        question: "Do I have any blockers?",
        example:
          "I'm blocked on the API contract — I need the backend team to confirm the response format.",
      },
    ],
    vocabulary: [
      { term: "blocker", definition: "something preventing you from progressing" },
      { term: "pull request (PR)", definition: "a code change submitted for review" },
      { term: "in progress", definition: "actively being worked on" },
      { term: "carry over", definition: "to move unfinished work to the next day" },
      { term: "sync", definition: "to align or share information with the team" },
    ],
    tips: [
      "Keep it to 15 minutes — go into detail in follow-up conversations, not the standup.",
      "Speak to the team, not to the Scrum Master.",
      "Focus on what moves the sprint forward, not just what you were busy with.",
    ],
  },
  {
    id: "sprint-planning",
    name: "Sprint Planning",
    aka: null,
    duration: "Up to 2 hours per week of sprint length",
    frequency: "Once per sprint (start)",
    purpose:
      "The team decides what work to take on in the upcoming sprint. The Product Owner presents the highest-priority backlog items, and developers discuss, estimate, and commit to a sprint goal.",
    whoAttends: ["Developers", "Scrum Master", "Product Owner"],
    structure: [
      {
        question: "What is the sprint goal?",
        example:
          "The goal for this sprint is to deliver the user onboarding flow end to end.",
      },
      {
        question: "Which backlog items can we complete?",
        example:
          "We can commit to these six stories. The authentication epic alone is about 13 points.",
      },
      {
        question: "How will we get it done?",
        example:
          "We'll split the onboarding into three tasks: UI, API integration, and email confirmation.",
      },
    ],
    vocabulary: [
      { term: "sprint goal", definition: "the single objective the team aims to achieve" },
      { term: "backlog item / user story", definition: "a unit of work described from the user's perspective" },
      { term: "story points", definition: "a relative measure of effort or complexity" },
      { term: "velocity", definition: "the average number of story points completed per sprint" },
      { term: "capacity", definition: "the available hours or effort for the sprint" },
      { term: "acceptance criteria", definition: "conditions that must be met for a story to be done" },
    ],
    tips: [
      "Push back if the scope is too large — it's better to commit to less and deliver than to overpromise.",
      'Use phrases like "I\'m not confident we can finish this in one sprint" to set expectations.',
      "Ask clarifying questions early: 'What does done look like for this story?'",
    ],
  },
  {
    id: "sprint-review",
    name: "Sprint Review",
    aka: "Demo",
    duration: "Up to 1 hour per week of sprint length",
    frequency: "Once per sprint (end)",
    purpose:
      "The team demonstrates the work completed during the sprint to stakeholders. It is an inspection of the increment and an opportunity to gather feedback before the next sprint.",
    whoAttends: ["Developers", "Scrum Master", "Product Owner", "Stakeholders"],
    structure: [
      {
        question: "What did we complete?",
        example:
          "We completed the onboarding flow, the password reset feature, and the profile page.",
      },
      {
        question: "What did we not complete, and why?",
        example:
          "The email notification service was not finished — we ran into an issue with the third-party provider.",
      },
      {
        question: "What feedback do stakeholders have?",
        example:
          "The design team flagged that the button color doesn't match the brand guidelines.",
      },
    ],
    vocabulary: [
      { term: "increment", definition: "the sum of all completed work in a sprint" },
      { term: "demo", definition: "a live demonstration of working software" },
      { term: "stakeholder", definition: "anyone with an interest in the product outcome" },
      { term: "done", definition: "meeting all acceptance criteria and the definition of done" },
      { term: "carry forward", definition: "to move incomplete work to the next sprint" },
    ],
    tips: [
      "Show working software, not slides — live demos are more credible.",
      'If something broke, say so clearly: "We ran into an issue and this story is carrying forward."',
      "Invite stakeholders to ask questions — the review is a conversation, not a presentation.",
    ],
  },
  {
    id: "retrospective",
    name: "Sprint Retrospective",
    aka: "Retro",
    duration: "Up to 45 minutes per week of sprint length",
    frequency: "Once per sprint (after review)",
    purpose:
      "The team reflects on how the last sprint went — what worked, what didn't, and what to change. It is focused on the team's process, not the product.",
    whoAttends: ["Developers", "Scrum Master", "Product Owner (optional)"],
    structure: [
      {
        question: "What went well?",
        example:
          "We had great communication this sprint and shipped the feature ahead of schedule.",
      },
      {
        question: "What could be improved?",
        example:
          "Our PR review cycle is too slow — some requests sat open for two days.",
      },
      {
        question: "What will we commit to changing?",
        example:
          "We'll set a 24-hour SLA for PR reviews and add a reminder to our standup checklist.",
      },
    ],
    vocabulary: [
      { term: "action item", definition: "a concrete improvement committed to by the team" },
      { term: "went well", definition: "something the team wants to keep doing" },
      { term: "improvement", definition: "something the team wants to change" },
      { term: "process", definition: "the way the team organizes and does its work" },
      { term: "psychological safety", definition: "an environment where people feel safe to speak openly" },
    ],
    tips: [
      "Be specific — 'communication was bad' is less useful than 'we didn't flag blockers early enough'.",
      "Focus on systems and processes, not individual blame.",
      "Follow up on action items from the previous retro before closing the meeting.",
    ],
  },
  {
    id: "backlog-refinement",
    name: "Backlog Refinement",
    aka: "Backlog Grooming",
    duration: "About 10% of sprint capacity",
    frequency: "Ongoing, typically mid-sprint",
    purpose:
      "The team reviews upcoming backlog items, clarifies requirements, adds detail, estimates effort, and orders items so that the next sprint planning runs smoothly.",
    whoAttends: ["Developers", "Scrum Master", "Product Owner"],
    structure: [
      {
        question: "Is this story clear and ready?",
        example:
          "This story needs more detail — we don't have the mockups yet and the acceptance criteria are vague.",
      },
      {
        question: "How complex is this work?",
        example:
          "I'd estimate this at eight points. There's a lot of edge cases around the payment flow.",
      },
      {
        question: "What order should we work in?",
        example:
          "The authentication story should come first — the profile page depends on it.",
      },
    ],
    vocabulary: [
      { term: "ready", definition: "a story is well-defined and can be pulled into a sprint" },
      { term: "estimate", definition: "a rough measure of effort for a backlog item" },
      { term: "dependency", definition: "work that must be completed before another item can start" },
      { term: "priority", definition: "the relative order of importance of backlog items" },
      { term: "spike", definition: "a research task used to reduce uncertainty before estimating" },
    ],
    tips: [
      "Aim to have the top of the backlog always 'ready' — two sprints ahead is a good target.",
      "Push back on vague stories: 'We can't estimate this without knowing the expected behavior.'",
      "Refinement is not estimation only — understanding the work is the main goal.",
    ],
  },
];

export default function ScrumPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              Developer English guide
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-6">
              Scrum Meetings in English
            </h1>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              Every Scrum ceremony explained: what it is, who attends, what
              questions get asked, and the vocabulary you need to participate
              with confidence.
            </p>
          </div>
        </div>

        {/* Meeting sections */}
        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {MEETINGS.map((meeting) => (
            <section key={meeting.id} id={meeting.id}>
              {/* Title */}
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h2 className="text-[32px] font-extrabold text-[#1a1a1a]">
                    {meeting.name}
                  </h2>
                  {meeting.aka && (
                    <span className="text-[14px] font-medium px-3 py-1 rounded-full bg-neutral-100 text-neutral-500">
                      aka {meeting.aka}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-4 text-[14px] text-neutral-500">
                  <span>
                    <strong className="text-neutral-700">Duration:</strong>{" "}
                    {meeting.duration}
                  </span>
                  <span>
                    <strong className="text-neutral-700">Frequency:</strong>{" "}
                    {meeting.frequency}
                  </span>
                </div>
              </div>

              {/* Purpose */}
              <p className="text-[17px] text-neutral-700 leading-relaxed mb-8">
                {meeting.purpose}
              </p>

              {/* Who attends */}
              <div className="mb-8">
                <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  Who attends
                </h3>
                <div className="flex flex-wrap gap-2">
                  {meeting.whoAttends.map((role) => (
                    <span
                      key={role}
                      className="text-[14px] px-3 py-1.5 rounded-full bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-medium"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Structure */}
              <div className="mb-8">
                <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Structure
                </h3>
                <div className="space-y-4">
                  {meeting.structure.map((item) => (
                    <div
                      key={item.question}
                      className="border-l-4 border-[rgb(255,55,1)] pl-5"
                    >
                      <p className="text-[15px] font-semibold text-[#1a1a1a] mb-1">
                        {item.question}
                      </p>
                      <p className="text-[15px] text-neutral-500 italic">
                        &ldquo;{item.example}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vocabulary */}
              <div className="mb-8">
                <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Key vocabulary
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {meeting.vocabulary.map((v) => (
                    <div
                      key={v.term}
                      className="bg-neutral-50 rounded-xl px-4 py-3"
                    >
                      <dt className="text-[14px] font-bold text-[#1a1a1a] mb-0.5">
                        {v.term}
                      </dt>
                      <dd className="text-[14px] text-neutral-500">
                        {v.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Tips */}
              <div>
                <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Tips for non-native speakers
                </h3>
                <ul className="space-y-3">
                  {meeting.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-3 text-[15px] text-neutral-700">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          {/* CTA */}
          <section className="bg-[#1a1a1a] rounded-2xl p-10 text-center">
            <h2 className="text-[28px] font-extrabold text-white mb-4">
              Ready to practice your Scrum English?
            </h2>
            <p className="text-[17px] text-neutral-400 leading-relaxed mb-8 max-w-lg mx-auto">
              Lingua-e has interactive exercises built around real developer
              conversations: standups, retrospectives, code reviews, and more.
              Practice the phrases above until they come naturally.
            </p>
            <Link
              href="/signup"
              className="inline-block bg-[rgb(255,55,1)] text-white font-bold text-[16px] px-8 py-4 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
            >
              Try Lingua-e for free
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
