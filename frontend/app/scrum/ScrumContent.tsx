"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import GlosarioTermsSection from "@/components/blog/GlosarioTermsSection";
import PracticeLinksSection from "@/components/blog/PracticeLinksSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

// English phrases (questions, examples) are kept in English in all languages —
// they are the content the learner is studying.
const MEETINGS = [
  {
    id: "daily-standup",
    structure: [
      { question: "What did I do yesterday?", example: "I finished the authentication refactor and opened a pull request for review." },
      { question: "What will I do today?", example: "I'm going to start working on the password reset flow and review two open PRs." },
      { question: "Do I have any blockers?", example: "I'm blocked on the API contract — I need the backend team to confirm the response format." },
    ],
    whoAttends: ["Developers", "Scrum Master", "Product Owner (optional)"],
  },
  {
    id: "sprint-planning",
    structure: [
      { question: "What is the sprint goal?", example: "The goal for this sprint is to deliver the user onboarding flow end to end." },
      { question: "Which backlog items can we complete?", example: "We can commit to these six stories. The authentication epic alone is about 13 points." },
      { question: "How will we get it done?", example: "We'll split the onboarding into three tasks: UI, API integration, and email confirmation." },
    ],
    whoAttends: ["Developers", "Scrum Master", "Product Owner"],
  },
  {
    id: "sprint-review",
    structure: [
      { question: "What did we complete?", example: "We completed the onboarding flow, the password reset feature, and the profile page." },
      { question: "What did we not complete, and why?", example: "The email notification service was not finished — we ran into an issue with the third-party provider." },
      { question: "What feedback do stakeholders have?", example: "The design team flagged that the button color doesn't match the brand guidelines." },
    ],
    whoAttends: ["Developers", "Scrum Master", "Product Owner", "Stakeholders"],
  },
  {
    id: "retrospective",
    structure: [
      { question: "What went well?", example: "We had great communication this sprint and shipped the feature ahead of schedule." },
      { question: "What could be improved?", example: "Our PR review cycle is too slow — some requests sat open for two days." },
      { question: "What will we commit to changing?", example: "We'll set a 24-hour SLA for PR reviews and add a reminder to our standup checklist." },
    ],
    whoAttends: ["Developers", "Scrum Master", "Product Owner (optional)"],
  },
  {
    id: "backlog-refinement",
    structure: [
      { question: "Is this story clear and ready?", example: "This story needs more detail — we don't have the mockups yet and the acceptance criteria are vague." },
      { question: "How complex is this work?", example: "I'd estimate this at eight points. There's a lot of edge cases around the payment flow." },
      { question: "What order should we work in?", example: "The authentication story should come first — the profile page depends on it." },
    ],
    whoAttends: ["Developers", "Scrum Master", "Product Owner"],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Scrum English: vocabulary for every ceremony",
    subtitle:
      "Every Scrum ceremony explained: what it is, who attends, what questions get asked, and the vocabulary you need to participate with confidence.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Each Scrum ceremony has its own vocabulary: knowing it lets you participate immediately.",
      "Daily standup structure: yesterday I did X, today I will do Y, I have a blocker with Z.",
      "In sprint planning, push back on unrealistic scope: 'I am not confident we can finish this in one sprint.'",
      "In retrospectives, be specific: 'We did not flag blockers early enough' is more useful than 'communication was bad.'",
      "In backlog refinement, signal unclear stories: 'We cannot estimate this without knowing the expected behavior.'",
    ],
    labelDuration: "Duration",
    labelFrequency: "Frequency",
    labelWhoAttends: "Who attends",
    labelStructure: "Structure",
    labelVocabulary: "Key vocabulary",
    labelTips: "Tips for non-native speakers",
    labelAka: "aka",
    meetings: [
      {
        id: "daily-standup",
        name: "Daily Standup",
        aka: "Daily Scrum",
        duration: "15 minutes",
        frequency: "Every working day",
        purpose: "A short synchronization meeting where each team member shares what they did yesterday, what they plan to do today, and any blockers standing in their way.",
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
        purpose: "The team decides what work to take on in the upcoming sprint. The Product Owner presents the highest-priority backlog items, and developers discuss, estimate, and commit to a sprint goal.",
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
          "Use phrases like \"I'm not confident we can finish this in one sprint\" to set expectations.",
          "Ask clarifying questions early: 'What does done look like for this story?'",
        ],
      },
      {
        id: "sprint-review",
        name: "Sprint Review",
        aka: "Demo",
        duration: "Up to 1 hour per week of sprint length",
        frequency: "Once per sprint (end)",
        purpose: "The team demonstrates the work completed during the sprint to stakeholders. It is an inspection of the increment and an opportunity to gather feedback before the next sprint.",
        vocabulary: [
          { term: "increment", definition: "the sum of all completed work in a sprint" },
          { term: "demo", definition: "a live demonstration of working software" },
          { term: "stakeholder", definition: "anyone with an interest in the product outcome" },
          { term: "done", definition: "meeting all acceptance criteria and the definition of done" },
          { term: "carry forward", definition: "to move incomplete work to the next sprint" },
        ],
        tips: [
          "Show working software, not slides — live demos are more credible.",
          "If something broke, say so clearly: \"We ran into an issue and this story is carrying forward.\"",
          "Invite stakeholders to ask questions — the review is a conversation, not a presentation.",
        ],
      },
      {
        id: "retrospective",
        name: "Sprint Retrospective",
        aka: "Retro",
        duration: "Up to 45 minutes per week of sprint length",
        frequency: "Once per sprint (after review)",
        purpose: "The team reflects on how the last sprint went — what worked, what didn't, and what to change. It is focused on the team's process, not the product.",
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
        purpose: "The team reviews upcoming backlog items, clarifies requirements, adds detail, estimates effort, and orders items so that the next sprint planning runs smoothly.",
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
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Reuniones Scrum en inglés",
    subtitle:
      "Cada ceremonia Scrum explicada: qué es, quién asiste, qué preguntas se hacen y el vocabulario que necesitas para participar con confianza.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Cada ceremonia Scrum tiene su propio vocabulario: conocerlo te permite participar de inmediato.",
      "Estructura del standup diario: ayer hice X, hoy haré Y, tengo un bloqueo con Z.",
      "En el sprint planning, rechaza el alcance irreal: 'No estoy seguro de que podamos terminar esto en un sprint.'",
      "En las retrospectivas, sé específico: 'No señalamos los bloqueos a tiempo' es más útil que 'la comunicación fue mala.'",
      "En el refinamiento del backlog, señala las historias poco claras: 'No podemos estimar esto sin conocer el comportamiento esperado.'",
    ],
    labelDuration: "Duración",
    labelFrequency: "Frecuencia",
    labelWhoAttends: "Quién asiste",
    labelStructure: "Estructura",
    labelVocabulary: "Vocabulario clave",
    labelTips: "Consejos para no nativos",
    labelAka: "también conocido como",
    meetings: [
      {
        id: "daily-standup",
        name: "Daily Standup",
        aka: "Daily Scrum",
        duration: "15 minutos",
        frequency: "Todos los días laborables",
        purpose: "Una reunión corta de sincronización donde cada miembro del equipo comparte qué hizo ayer, qué planea hacer hoy y cualquier bloqueo que se interponga en su camino.",
        vocabulary: [
          { term: "blocker", definition: "algo que te impide avanzar" },
          { term: "pull request (PR)", definition: "un cambio de código enviado para revisión" },
          { term: "in progress", definition: "en lo que se está trabajando activamente" },
          { term: "carry over", definition: "mover trabajo sin terminar al día siguiente" },
          { term: "sync", definition: "alinearse o compartir información con el equipo" },
        ],
        tips: [
          "Mantenlo en 15 minutos: profundiza en conversaciones de seguimiento, no en el standup.",
          "Habla al equipo, no al Scrum Master.",
          "Enfócate en lo que hace avanzar el sprint, no solo en lo que estuviste ocupado haciendo.",
        ],
      },
      {
        id: "sprint-planning",
        name: "Sprint Planning",
        aka: null,
        duration: "Hasta 2 horas por semana de duración del sprint",
        frequency: "Una vez por sprint (inicio)",
        purpose: "El equipo decide qué trabajo tomará en el próximo sprint. El Product Owner presenta los items de mayor prioridad del backlog, y los developers discuten, estiman y se comprometen con un objetivo de sprint.",
        vocabulary: [
          { term: "sprint goal", definition: "el único objetivo que el equipo busca alcanzar" },
          { term: "backlog item / user story", definition: "una unidad de trabajo descrita desde la perspectiva del usuario" },
          { term: "story points", definition: "una medida relativa de esfuerzo o complejidad" },
          { term: "velocity", definition: "el promedio de story points completados por sprint" },
          { term: "capacity", definition: "las horas o esfuerzo disponibles para el sprint" },
          { term: "acceptance criteria", definition: "condiciones que deben cumplirse para que una historia esté lista" },
        ],
        tips: [
          "Rechaza si el alcance es demasiado grande: es mejor comprometerse a menos y entregar que prometer de más.",
          "Usa frases como \"No estoy seguro de que podamos terminar esto en un sprint\" para gestionar expectativas.",
          "Haz preguntas aclaratorias pronto: '¿Cómo se ve terminado para esta historia?'",
        ],
      },
      {
        id: "sprint-review",
        name: "Sprint Review",
        aka: "Demo",
        duration: "Hasta 1 hora por semana de duración del sprint",
        frequency: "Una vez por sprint (fin)",
        purpose: "El equipo demuestra el trabajo completado durante el sprint a los stakeholders. Es una inspección del incremento y una oportunidad para recopilar feedback antes del próximo sprint.",
        vocabulary: [
          { term: "increment", definition: "la suma de todo el trabajo completado en un sprint" },
          { term: "demo", definition: "una demostración en vivo de software funcionando" },
          { term: "stakeholder", definition: "cualquier persona con interés en el resultado del producto" },
          { term: "done", definition: "cumple todos los criterios de aceptación y la definición de done" },
          { term: "carry forward", definition: "mover trabajo incompleto al siguiente sprint" },
        ],
        tips: [
          "Muestra software funcionando, no diapositivas: las demos en vivo son más creíbles.",
          "Si algo se rompió, dilo claramente: \"Tuvimos un problema y esta historia pasa al siguiente sprint.\"",
          "Invita a los stakeholders a hacer preguntas: la revisión es una conversación, no una presentación.",
        ],
      },
      {
        id: "retrospective",
        name: "Sprint Retrospective",
        aka: "Retro",
        duration: "Hasta 45 minutos por semana de duración del sprint",
        frequency: "Una vez por sprint (después de la revisión)",
        purpose: "El equipo reflexiona sobre cómo fue el último sprint: qué funcionó, qué no y qué cambiar. Se enfoca en el proceso del equipo, no en el producto.",
        vocabulary: [
          { term: "action item", definition: "una mejora concreta a la que se compromete el equipo" },
          { term: "went well", definition: "algo que el equipo quiere seguir haciendo" },
          { term: "improvement", definition: "algo que el equipo quiere cambiar" },
          { term: "process", definition: "la forma en que el equipo organiza y hace su trabajo" },
          { term: "psychological safety", definition: "un entorno donde las personas se sienten seguras para hablar abiertamente" },
        ],
        tips: [
          "Sé específico: 'la comunicación fue mala' es menos útil que 'no comunicamos los bloqueos a tiempo'.",
          "Enfócate en sistemas y procesos, no en culpar a individuos.",
          "Haz seguimiento de los action items de la retro anterior antes de cerrar la reunión.",
        ],
      },
      {
        id: "backlog-refinement",
        name: "Backlog Refinement",
        aka: "Backlog Grooming",
        duration: "Alrededor del 10% de la capacidad del sprint",
        frequency: "Continuo, típicamente a mitad del sprint",
        purpose: "El equipo revisa los items próximos del backlog, clarifica requisitos, agrega detalles, estima el esfuerzo y ordena los items para que la próxima planificación de sprint sea fluida.",
        vocabulary: [
          { term: "ready", definition: "una historia está bien definida y puede incluirse en un sprint" },
          { term: "estimate", definition: "una medida aproximada del esfuerzo para un item del backlog" },
          { term: "dependency", definition: "trabajo que debe completarse antes de que otro item pueda empezar" },
          { term: "priority", definition: "el orden relativo de importancia de los items del backlog" },
          { term: "spike", definition: "una tarea de investigación para reducir la incertidumbre antes de estimar" },
        ],
        tips: [
          "Apunta a que la parte superior del backlog siempre esté 'lista': dos sprints por adelantado es un buen objetivo.",
          "Rechaza historias vagas: 'No podemos estimar esto sin conocer el comportamiento esperado.'",
          "El refinamiento no es solo estimación: entender el trabajo es el objetivo principal.",
        ],
      },
    ],
  },
} as const;

export default function ScrumContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <Link href="/blog" className="inline-block text-[rgb(255,55,1)] text-[15px] font-semibold mb-6 hover:underline">
              {C.back}
            </Link>
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              {C.eyebrow}
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-3">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-500 mb-6">April 21, 2026</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 !mt-0 !mb-0">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-neutral-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <GlosarioTermsSection slugs={["sprint", "backlog", "standup"]} />

          {C.meetings.map((meeting, i) => {
            const shared = MEETINGS[i];
            return (
              <section key={meeting.id} id={meeting.id}>
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h2 className="text-[32px] font-extrabold text-[#1a1a1a]">
                      {meeting.name}
                    </h2>
                    {meeting.aka && (
                      <span className="text-[14px] font-medium px-3 py-1 rounded-full bg-neutral-100 text-neutral-500">
                        {C.labelAka} {meeting.aka}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-[14px] text-neutral-500">
                    <span>
                      <strong className="text-neutral-700">{C.labelDuration}:</strong>{" "}
                      {meeting.duration}
                    </span>
                    <span>
                      <strong className="text-neutral-700">{C.labelFrequency}:</strong>{" "}
                      {meeting.frequency}
                    </span>
                  </div>
                </div>

                <p className="text-[17px] text-neutral-700 leading-relaxed mb-8">
                  {meeting.purpose}
                </p>

                <div className="mb-8">
                  <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
                    {C.labelWhoAttends}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {shared.whoAttends.map((role) => (
                      <span
                        key={role}
                        className="text-[14px] px-3 py-1.5 rounded-full bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-medium"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                    {C.labelStructure}
                  </h3>
                  <div className="space-y-4">
                    {shared.structure.map((item) => (
                      <div key={item.question} className="border-l-4 border-[rgb(255,55,1)] pl-5">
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

                <div className="mb-8">
                  <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                    {C.labelVocabulary}
                  </h3>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {meeting.vocabulary.map((v) => (
                      <div key={v.term} className="bg-neutral-50 rounded-xl px-4 py-3">
                        <dt className="text-[14px] font-bold text-[#1a1a1a] mb-0.5">{v.term}</dt>
                        <dd className="text-[14px] text-neutral-500">{v.definition}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                    {C.labelTips}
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
            );
          })}

          <div className="rounded-2xl bg-neutral-800 border border-neutral-700 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16">
            <div className="flex-1">
              <p className="text-[15px] font-bold text-white mb-1">Free standup guide for developers</p>
              <p className="text-[14px] text-neutral-400">A one-page reference with phrases, vocabulary, and structure for your daily standup in English.</p>
            </div>
            <a href="https://freebie.lingua-e.com/" target="_blank" rel="noopener noreferrer" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Get it free →
            </a>
          </div>

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/talking-about-code" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-neutral-900">How to Talk About Code in English</p>
              </Link>
              <Link href="/phrasal-verbs" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Phrasal Verbs for Developers</p>
              </Link>
              <Link href="/idioms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">English Idioms Used in Tech Teams</p>
              </Link>
            </div>
          </div>
          <PracticeLinksSection
            links={[
              { level: "A1", topicTitle: "Daily Standup", href: "/a1/daily-standup/blockers" },
              { level: "A2", topicTitle: "Daily Standup", href: "/a2/daily-standup/current-tasks" },
              { level: "A1", topicTitle: "Sprint Review", href: "/a1/sprint-review/the-demo" },
              { level: "A2", topicTitle: "Sprint Review", href: "/a2/sprint-review/explaining-what-changed-and-why" },
              { level: "A2", topicTitle: "Sprint Planning", href: "/a2/sprint-planning/estimating-stories" },
              { level: "A2", topicTitle: "Sprint Retrospective", href: "/a2/sprint-retrospective/what-went-well" },
            ]}
          />
          <BlogCTA />
          <BlogAuthor />
        </div>
      </main>
      <Footer />
    </>
  );
}
