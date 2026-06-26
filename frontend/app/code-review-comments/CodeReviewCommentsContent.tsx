"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Code review English guide",
    title: "Code Review Comments in English: Orders, Suggestions, and What Actually Blocks a Merge",
    subtitle:
      "How to write pull request comments that are clear, professional, and do not accidentally sound rude or confusing.",
    introBody:
      'Leaving a code review comment sounds simple. You see an issue, you write a note, the other developer fixes it. But the language you use changes everything.\n\nThere is a big difference between "Change this to black" and "Could you change this to black?" One sounds like a command from a senior to a junior. The other is a professional suggestion between colleagues. In English, that distinction matters a lot, and it is easy to get wrong if you learned English without focusing on professional contexts.',

    keyTakeaways: [
      "Use question form ('Could you rename this?') for suggestions, not imperative commands.",
      "Prefix blocking issues with 'Blocking:' or 'Must fix:' so the author knows what prevents merging.",
      "Use 'Nit:' to mark minor, optional style preferences that will never block a merge.",
      "When out-of-scope issues appear, flag them without blocking: 'This could be a follow-up ticket.'",
      "When you receive many comments, respond to each professionally. It shows more about your skills than the original code.",
    ],
    keyTakeawaysTitle: "Key Takeaways",

    sectionToneTitle: "Orders vs suggestions: the difference that changes everything",
    sectionToneBody:
      "English has many ways to make a request without making it feel like a demand. When you write code review comments, you almost always want to avoid the imperative form.\n\nThere are two main techniques. The first is turning the feedback into a question: \"Could you rename this?\" The second is stating the reason without using a command: \"This should be removed before merging because it will show up in production logs.\" Both work. Questions invite collaboration; statements with reasons explain the why without demanding action.\n\nHere is how the same feedback sounds as an order and as a softer alternative:",
    toneExamples: [
      {
        order: "Change the variable name to snake_case.",
        suggestion: "Could you rename this to snake_case? It would be more consistent with the rest of the file.",
        note: "Question form: adds a reason and invites the author to act.",
      },
      {
        order: "Remove this console.log.",
        suggestion: "This console.log should be removed before merging. It will show up in production logs.",
        note: "Statement with reason: no question mark needed. Explaining why makes it professional, not bossy.",
      },
      {
        order: "Use a const here.",
        suggestion: "I would use a const here since this value never changes. What do you think?",
        note: "Inviting the author's opinion makes the review feel collaborative.",
      },
      {
        order: "This function is too long.",
        suggestion: "This function is doing quite a bit. Do you think it could be split into two?",
        note: "Framing feedback as a question softens the tone without hiding the point.",
      },
    ],
    labelOrder: "Order",
    labelSuggestion: "Alternative",
    labelNote: "Note",

    sectionSeverityTitle: "Must-have vs nice-to-have: communicate the severity",
    sectionSeverityBody:
      "Not all review comments have the same weight. Some are blocking: the PR cannot merge until the issue is fixed. Others are optional improvements that you are leaving for the author to decide on. In English-speaking teams, it is common to signal this explicitly.\n\nHere are the most common prefixes and phrases used to communicate severity:",
    severityItems: [
      {
        label: "Blocking",
        color: "red" as const,
        examples: [
          "Blocking: this will throw a null pointer exception if the list is empty.",
          "This needs to be fixed before this can merge.",
          "Must fix: this introduces a security vulnerability.",
        ],
        description: "Use these when the code cannot go to production as-is.",
      },
      {
        label: "Nit (nitpick)",
        color: "yellow" as const,
        examples: [
          "Nit: extra space here.",
          "Nit: I would rename this to make it clearer, but feel free to ignore.",
          "Minor nit: this could be a one-liner.",
        ],
        description: "A nit is a tiny, optional style preference. It will never block a merge.",
      },
      {
        label: "Optional / Nice-to-have",
        color: "yellow" as const,
        examples: [
          "Optional: if you have time, this could be extracted into a helper.",
          "Nice-to-have: adding a test for this edge case would be great.",
          "Just a thought: would it be cleaner to use a map here instead?",
        ],
        description: "These are improvements you are suggesting but not requiring.",
      },
      {
        label: "Question / Curiosity",
        color: "green" as const,
        examples: [
          "Curious: why did you decide to use a list here instead of a set?",
          "Question: is this intentional or a leftover from the last refactor?",
          "Just checking: is this value ever null?",
        ],
        description: "Use these when you are not sure if something is intentional. They are not blocking and not even suggestions, just questions.",
      },
    ],

    sectionSeparatePrTitle: "When to ask for a separate PR",
    sectionSeparatePrBody:
      "One of the hardest parts of reviewing code is staying focused on what the PR is actually supposed to do. When you spot something unrelated that needs fixing, it is tempting to ask for it in the same PR. But that creates scope creep and delays the merge.\n\nThe professional way to handle this is to flag it without blocking:\n\nHere are phrases that work well in this situation:",
    separatePrExamples: [
      "This is out of scope for this PR, but it is worth a follow-up ticket.",
      "Could this be done in a separate PR? I do not want to block this one.",
      "I noticed this while reviewing, but it deserves its own PR. I will open a ticket.",
      "This is related but separate enough that I would prefer to track it independently.",
      "Not blocking: this could be cleaned up in a follow-up.",
    ],

    sectionStoryTitle: "A real story: 30 comments and a colleague who took it personally",
    storyBody:
      "A few years ago, I reviewed a pull request from a more senior colleague. I went through the code carefully and left around 30 comments.\n\nHe did not take it well. He read 30 comments as a verdict on his skills, not as a checklist of things to discuss. He got defensive. It created tension on the team.\n\nLooking back, the comments were correct. But there were things I could have done differently:\n\nI could have added a top-level comment first: \"I went through this carefully, it looks solid overall. I left some detailed comments below, mostly around naming and edge cases. Happy to discuss any of them.\"\n\nThat framing changes the tone of everything that follows. Instead of 30 problems, the author sees 30 notes from someone who took the time to read carefully.\n\nBut here is the thing I want you to take away: getting a lot of comments on a PR does not make you a bad developer. It usually means your reviewer read it carefully. The best PRs I have seen, from the most senior engineers, often get the most comments. Because the reviewers trust that the author wants to learn and improve.\n\nIf you receive 30 comments, respond to each one professionally. Discuss the ones you disagree with. Fix the ones that make sense. Thank the reviewer at the end. That response tells your team much more about your skills than the original code did.",

    sectionPhrasesTitle: "Useful phrases for responding to review comments",
    phrasesItems: [
      {
        situation: "When you agree and will fix it",
        phrases: [
          "Good catch, I will fix this.",
          "You are right, updated.",
          "Makes sense, fixing now.",
        ],
      },
      {
        situation: "When you disagree and want to discuss it",
        phrases: [
          "I see your point, but I went with this approach because...",
          "Could you explain why you prefer X? I want to make sure I understand the reasoning.",
          "I think both approaches work here. What would you prefer?",
        ],
      },
      {
        situation: "When you need more context before deciding",
        phrases: [
          "Good point. Let me check if this is covered elsewhere before changing it.",
          "I am not sure about this one. Can we discuss in the standup?",
          "I will leave this for now and open a follow-up ticket.",
        ],
      },
      {
        situation: "When the review is done and you want to summarize",
        phrases: [
          "I addressed all comments. Let me know if anything else needs attention.",
          "Updated based on the feedback. Ready for another round when you have time.",
          "Thanks for the thorough review, I learned a few things.",
        ],
      },
    ],

    sectionSummaryTitle: "Quick reference: phrases by type",
    summaryTable: [
      { type: "Must fix", phrase: "This needs to be fixed before merging." },
      { type: "Blocking", phrase: "Blocking: this will cause X." },
      { type: "Suggestion", phrase: "Could you consider...?" },
      { type: "Optional", phrase: "Optional: if you have time, ..." },
      { type: "Nit", phrase: "Nit: minor style preference." },
      { type: "Question", phrase: "Curious: why did you...?" },
      { type: "Separate PR", phrase: "This could be a follow-up ticket." },
      { type: "Agree", phrase: "Good catch, fixing now." },
      { type: "Disagree", phrase: "I see your point, but... because..." },
    ],
    labelType: "Type",
    labelPhrase: "Example phrase",

    seeAlsoTitle: "Keep learning",
    seeAlsoLinks: [
      { href: "/coding-acronyms", label: "Coding acronyms: LGTM, WIP, NIT, and more" },
      { href: "/talking-about-code", label: "Talking about code in English" },
      { href: "/english-for-developers", label: "English for Developers: the complete guide" },
      { href: "/scrum", label: "Scrum English: standups, sprint planning, retrospectives" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para code reviews",
    title: "Comentarios en code reviews en inglés: órdenes, sugerencias y qué bloquea un merge",
    subtitle:
      "Cómo escribir comentarios en pull requests que sean claros, profesionales y no suenen accidentalmente bruscos o confusos.",
    introBody:
      'Dejar un comentario en un code review parece sencillo. Ves un problema, escribes una nota, el otro developer lo arregla. Pero el lenguaje que usas lo cambia todo.\n\nHay una gran diferencia entre "Change this to black" y "Could you change this to black?" Uno suena como una orden de un senior a un junior. El otro es una sugerencia profesional entre compañeros. En inglés, esa distinción importa mucho, y es fácil equivocarse si aprendiste inglés sin enfocarte en contextos profesionales.',

    keyTakeaways: [
      "Usa la forma de pregunta ('Could you rename this?') para sugerencias, no el imperativo.",
      "Antepón 'Blocking:' o 'Must fix:' a los problemas que impiden el merge.",
      "Usa 'Nit:' para preferencias de estilo menores y opcionales que nunca bloquean un merge.",
      "Cuando aparecen problemas fuera del alcance del PR, señálalos sin bloquear: 'This could be a follow-up ticket.'",
      "Cuando recibes muchos comentarios, responde a cada uno de forma profesional.",
    ],
    keyTakeawaysTitle: "Puntos clave",

    sectionToneTitle: "Órdenes vs alternativas: la diferencia que lo cambia todo",
    sectionToneBody:
      "El inglés tiene muchas formas de hacer una petición sin que suene a una exigencia. Cuando escribes comentarios en code reviews, casi siempre querrás evitar el imperativo.\n\nHay dos técnicas principales. La primera es convertir el feedback en una pregunta: \"Could you rename this?\" La segunda es explicar el motivo sin dar una orden: \"This should be removed before merging because it will show up in production logs.\" Las dos funcionan. Las preguntas invitan a colaborar; las afirmaciones con motivo explican el por qué sin exigir.\n\nAquí puedes ver cómo suena el mismo feedback como orden y como alternativa más profesional:",
    toneExamples: [
      {
        order: "Change the variable name to snake_case.",
        suggestion: "Could you rename this to snake_case? It would be more consistent with the rest of the file.",
        note: "Forma de pregunta: añade un motivo e invita al autor a actuar.",
      },
      {
        order: "Remove this console.log.",
        suggestion: "This console.log should be removed before merging. It will show up in production logs.",
        note: "Afirmación con motivo: no necesita signo de interrogación. Explicar el por qué lo hace profesional, no autoritario.",
      },
      {
        order: "Use a const here.",
        suggestion: "I would use a const here since this value never changes. What do you think?",
        note: "Invitar a la opinión del autor hace que el review se sienta más colaborativo.",
      },
      {
        order: "This function is too long.",
        suggestion: "This function is doing quite a bit. Do you think it could be split into two?",
        note: "Formular el feedback como pregunta suaviza el tono sin ocultar el punto.",
      },
    ],
    labelOrder: "Orden",
    labelSuggestion: "Alternativa",
    labelNote: "Nota",

    sectionSeverityTitle: "Must-have vs nice-to-have: comunica la gravedad",
    sectionSeverityBody:
      "No todos los comentarios de un review tienen el mismo peso. Algunos son bloqueantes: el PR no puede mergearse hasta que el problema esté resuelto. Otros son mejoras opcionales que dejas a criterio del autor. En equipos de habla inglesa, es habitual señalar esto de forma explícita.\n\nEstas son las expresiones más comunes para comunicar la gravedad:",
    severityItems: [
      {
        label: "Blocking (bloqueante)",
        color: "red" as const,
        examples: [
          "Blocking: this will throw a null pointer exception if the list is empty.",
          "This needs to be fixed before this can merge.",
          "Must fix: this introduces a security vulnerability.",
        ],
        description: "Úsalas cuando el código no puede llegar a producción tal como está.",
      },
      {
        label: "Nit (nitpick)",
        color: "yellow" as const,
        examples: [
          "Nit: extra space here.",
          "Nit: I would rename this to make it clearer, but feel free to ignore.",
          "Minor nit: this could be a one-liner.",
        ],
        description: "Un nit es una preferencia de estilo pequeña y opcional. Nunca bloquea un merge.",
      },
      {
        label: "Optional / Nice-to-have",
        color: "yellow" as const,
        examples: [
          "Optional: if you have time, this could be extracted into a helper.",
          "Nice-to-have: adding a test for this edge case would be great.",
          "Just a thought: would it be cleaner to use a map here instead?",
        ],
        description: "Son mejoras que sugieres pero no exiges.",
      },
      {
        label: "Question / Curiosity (pregunta)",
        color: "green" as const,
        examples: [
          "Curious: why did you decide to use a list here instead of a set?",
          "Question: is this intentional or a leftover from the last refactor?",
          "Just checking: is this value ever null?",
        ],
        description: "Úsalas cuando no estás seguro de si algo es intencional. No son bloqueantes ni siquiera sugerencias, solo preguntas.",
      },
    ],

    sectionSeparatePrTitle: "Cuándo pedir un PR separado",
    sectionSeparatePrBody:
      "Una de las partes más difíciles de revisar código es mantenerse enfocado en lo que el PR realmente debe hacer. Cuando encuentras algo no relacionado que hay que arreglar, es tentador pedirlo en el mismo PR. Pero eso genera scope creep y retrasa el merge.\n\nLa forma profesional de manejarlo es señalarlo sin bloquear:\n\nEstas expresiones funcionan bien en esta situación:",
    separatePrExamples: [
      "This is out of scope for this PR, but it is worth a follow-up ticket.",
      "Could this be done in a separate PR? I do not want to block this one.",
      "I noticed this while reviewing, but it deserves its own PR. I will open a ticket.",
      "This is related but separate enough that I would prefer to track it independently.",
      "Not blocking: this could be cleaned up in a follow-up.",
    ],

    sectionStoryTitle: "Una historia real: 30 comentarios y un compañero que se lo tomó como algo personal",
    storyBody:
      "Hace unos años, revisé el pull request de un compañero más senior que yo. Leí el código con cuidado y dejé unos 30 comentarios.\n\nNo le sentó bien. Leyó 30 comentarios como un veredicto sobre sus habilidades, no como una lista de cosas que discutir. Se puso a la defensiva. Generó tensión en el equipo.\n\nMirando atrás, los comentarios eran correctos. Pero había cosas que podría haber hecho de otra manera:\n\nPodría haber añadido un comentario general al principio: \"Revisé esto con cuidado, en general se ve sólido. Dejé comentarios detallados abajo, principalmente sobre naming y casos extremos. Estoy disponible para hablar de cualquiera de ellos.\"\n\nEso cambia el tono de todo lo que viene después. En lugar de 30 problemas, el autor ve 30 notas de alguien que se tomó el tiempo de leer con atención.\n\nPero lo que quiero que te lleves es esto: recibir muchos comentarios en un PR no te convierte en un mal developer. Normalmente significa que tu reviewer lo leyó con cuidado. Los mejores PRs que he visto, de los engineers más senior, a menudo son los que más comentarios reciben. Porque los reviewers confían en que el autor quiere aprender y mejorar.\n\nSi recibes 30 comentarios, responde a cada uno de forma profesional. Discute los que no te convencen. Arregla los que tienen sentido. Agradece al reviewer al final. Esa respuesta le dice mucho más a tu equipo sobre tus habilidades que el código original.",

    sectionPhrasesTitle: "Frases útiles para responder a comentarios en reviews",
    phrasesItems: [
      {
        situation: "Cuando estás de acuerdo y vas a corregirlo",
        phrases: [
          "Good catch, I will fix this.",
          "You are right, updated.",
          "Makes sense, fixing now.",
        ],
      },
      {
        situation: "Cuando no estás de acuerdo y quieres discutirlo",
        phrases: [
          "I see your point, but I went with this approach because...",
          "Could you explain why you prefer X? I want to make sure I understand the reasoning.",
          "I think both approaches work here. What would you prefer?",
        ],
      },
      {
        situation: "Cuando necesitas más contexto antes de decidir",
        phrases: [
          "Good point. Let me check if this is covered elsewhere before changing it.",
          "I am not sure about this one. Can we discuss in the standup?",
          "I will leave this for now and open a follow-up ticket.",
        ],
      },
      {
        situation: "Cuando el review está listo y quieres resumir",
        phrases: [
          "I addressed all comments. Let me know if anything else needs attention.",
          "Updated based on the feedback. Ready for another round when you have time.",
          "Thanks for the thorough review, I learned a few things.",
        ],
      },
    ],

    sectionSummaryTitle: "Referencia rápida: frases por tipo",
    summaryTable: [
      { type: "Must fix", phrase: "This needs to be fixed before merging." },
      { type: "Blocking", phrase: "Blocking: this will cause X." },
      { type: "Sugerencia", phrase: "Could you consider...?" },
      { type: "Opcional", phrase: "Optional: if you have time, ..." },
      { type: "Nit", phrase: "Nit: minor style preference." },
      { type: "Pregunta", phrase: "Curious: why did you...?" },
      { type: "PR separado", phrase: "This could be a follow-up ticket." },
      { type: "De acuerdo", phrase: "Good catch, fixing now." },
      { type: "En desacuerdo", phrase: "I see your point, but... because..." },
    ],
    labelType: "Tipo",
    labelPhrase: "Frase de ejemplo",

    seeAlsoTitle: "Sigue aprendiendo",
    seeAlsoLinks: [
      { href: "/coding-acronyms", label: "Siglas de programación: LGTM, WIP, NIT y más" },
      { href: "/talking-about-code", label: "Hablar de código en inglés" },
      { href: "/english-for-developers", label: "Inglés para developers: la guía completa" },
      { href: "/scrum", label: "Inglés para Scrum: standups, sprint planning, retrospectivas" },
    ],
  },
};

export default function CodeReviewCommentsContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link
            href="/blog"
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block"
          >
            {C.back}
          </Link>

          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{C.title}</h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-16">{C.subtitle}</p>

          {/* Intro */}
          <section className="mb-16">
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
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

          {/* Section 1: Orders vs Suggestions */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionToneTitle}</h2>
            {C.sectionToneBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-8">
              {C.toneExamples.map((ex, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                      {C.labelOrder}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-red-50 rounded-lg px-4 py-3">
                      &quot;{ex.order}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.labelSuggestion}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-green-50 rounded-lg px-4 py-3">
                      &quot;{ex.suggestion}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">{ex.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Must-have vs Nice-to-have */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionSeverityTitle}</h2>
            {C.sectionSeverityBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-6">
              {C.severityItems.map((item, i) => {
                const colorMap = {
                  red: {
                    border: "border-red-200",
                    dot: "bg-red-500",
                    bg: "bg-red-50",
                    text: "text-red-700",
                  },
                  yellow: {
                    border: "border-yellow-200",
                    dot: "bg-yellow-400",
                    bg: "bg-yellow-50",
                    text: "text-yellow-800",
                  },
                  green: {
                    border: "border-green-200",
                    dot: "bg-green-500",
                    bg: "bg-green-50",
                    text: "text-green-800",
                  },
                };
                const c = colorMap[item.color];
                return (
                  <div key={i} className={`border ${c.border} rounded-2xl p-6`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${c.dot}`} />
                      <h3 className="text-lg font-semibold text-gray-900">{item.label}</h3>
                    </div>
                    <p className="text-sm text-gray-500 mb-4 pl-6">{item.description}</p>
                    <ul className="space-y-2">
                      {item.examples.map((ex, j) => (
                        <li
                          key={j}
                          className={`font-mono text-sm ${c.bg} rounded-lg px-4 py-2 ${c.text}`}
                        >
                          &quot;{ex}&quot;
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Separate PR */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionSeparatePrTitle}</h2>
            {C.sectionSeparatePrBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <ul className="space-y-3 mt-4">
              {C.separatePrExamples.map((ex, i) => (
                <li
                  key={i}
                  className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-3 text-gray-700"
                >
                  &quot;{ex}&quot;
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4: Real story */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionStoryTitle}</h2>
            <div className="border-l-4 border-[rgb(255,55,1)] pl-6">
              {C.storyBody.split("\n\n").map((para, i) => (
                <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Section 5: Responding to comments */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionPhrasesTitle}</h2>
            <div className="space-y-6">
              {C.phrasesItems.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{item.situation}</h3>
                  <ul className="space-y-2">
                    {item.phrases.map((phrase, j) => (
                      <li
                        key={j}
                        className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-2 text-gray-700"
                      >
                        &quot;{phrase}&quot;
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Quick reference table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionSummaryTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.labelType}
                    </th>
                    <th className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.labelPhrase}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.summaryTable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-semibold text-gray-700 whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="py-3 px-4 font-mono text-gray-600">{row.phrase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* See also */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.seeAlsoTitle}</h2>
            <ul className="space-y-3">
              {C.seeAlsoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgb(255,55,1)] hover:underline font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <BlogCTA />
          <div className="mt-16">
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
