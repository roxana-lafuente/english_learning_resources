"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import GlosarioTermsSection from "@/components/blog/GlosarioTermsSection";
import PracticeLinksSection from "@/components/blog/PracticeLinksSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

interface VocabRow {
  term: string;
  es: string;
  example: string;
}

interface MistakeItem {
  wrong: string;
  right: string;
  noteEn: string;
  noteEs: string;
}

interface ScriptLine {
  speaker: string;
  line: string;
}

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Standup English survival guide",
    title: "How to Survive Your Daily Standup in English",
    subtitle:
      "A practical guide for Spanish-speaking developers. What to say, common mistakes, and how to handle moments when you do not understand something.",
    date: "July 15, 2026",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "The standup has three parts: yesterday, today, and blockers. Learn one or two phrases for each and you are covered for 95% of situations.",
      "Your turn should last 30 to 60 seconds. If you need more time, say 'Let us sync after the standup.'",
      "When you do not understand something, asking for clarification is always the right move. There are standard phrases for it.",
      "The most common mistake is translating word-for-word from Spanish. English standups use fixed patterns, not free-form sentences.",
      "Blockers are important information. Do not skip them because you are unsure how to say them in English.",
    ],

    introTitle: "The standup is the hardest 60 seconds of the day",
    introSubtitle: "El standup es el minuto mas dificil del dia",
    introBody:
      "Most developers who speak Spanish as their first language will tell you the same thing: they are fine writing code in English, fine reading documentation in English, and fine sending emails in English. But the daily standup is different.\n\nThe standup is live. Everyone is watching. You have to speak without preparation, be clear and concise, and do it again the next day. There is no spell checker. There is no time to look up a word.\n\nThis guide is a survival kit. It covers exactly what you need to get through the standup without freezing, without going blank, and without talking for five minutes when you only needed thirty seconds.",

    structureTitle: "The three-part structure every standup follows",
    structureSubtitle: "Las tres partes que sigue todo standup",
    structureBody:
      "The standup answers three questions, always in the same order. Once you know this structure, the standup becomes predictable. You just need to fill in the blanks for your own work.",
    structureParts: [
      {
        number: "1",
        label: "Yesterday",
        labelEs: "Ayer",
        description: "What did you finish or work on?",
        descriptionEs: "Que terminaste o en que trabajaste?",
      },
      {
        number: "2",
        label: "Today",
        labelEs: "Hoy",
        description: "What are you going to work on?",
        descriptionEs: "En que vas a trabajar?",
      },
      {
        number: "3",
        label: "Blockers",
        labelEs: "Bloqueos",
        description: "Is anything stopping you from making progress?",
        descriptionEs: "Hay algo que te impide avanzar?",
      },
    ],

    phrasesTitle: "The exact phrases you need",
    phrasesSubtitle: "Las frases exactas que necesitas",
    phrasesBody:
      "You do not need to improvise. These patterns cover the vast majority of standup situations. Read them, memorize the ones that fit your work, and use them tomorrow.",
    phrasesGroups: [
      {
        id: "yesterday",
        label: "Yesterday",
        labelEs: "Ayer",
        color: "green" as const,
        phrases: [
          "Yesterday I finished the [feature name].",
          "I wrapped up the [task] yesterday.",
          "I spent most of yesterday on [task]. It is [done / still in progress].",
          "I merged the [PR name] PR.",
          "I reviewed [two / three] pull requests.",
          "I was in meetings most of the day. I made some progress on [task].",
          "I did not have time to finish [task] yesterday. I will continue today.",
        ],
      },
      {
        id: "today",
        label: "Today",
        labelEs: "Hoy",
        color: "blue" as const,
        phrases: [
          "Today I am working on [task].",
          "I am going to start [task] today.",
          "I am picking up [task] from where I left off.",
          "I plan to finish [task] and then start [next task].",
          "I am going to fix the bug we found in [feature].",
          "My focus today is [task].",
        ],
      },
      {
        id: "blockers",
        label: "Blockers",
        labelEs: "Bloqueos",
        color: "red" as const,
        phrases: [
          "No blockers on my end.",
          "I am blocked on [thing]. I need [what you need] from [who].",
          "I have a dependency on [team or person] finishing [task] first.",
          "I am waiting for a review on my PR before I can continue.",
          "I need clarification on [requirement]. Can we sync after the standup?",
          "I am stuck on a bug in [area]. I might need help later today.",
        ],
      },
    ],

    realStandupTitle: "A real standup, word by word",
    realStandupSubtitle: "Un standup real, palabra por palabra",
    realStandupIntro:
      "This is what a full standup sounds like for a developer named Ana. Read it out loud to get comfortable with the rhythm.",
    script: [
      {
        speaker: "Scrum master",
        line: "Ana, you are next.",
      },
      {
        speaker: "Ana",
        line: "Sure. Yesterday I finished the user profile page and merged the PR. Today I am working on the settings screen. No blockers on my end.",
      },
      {
        speaker: "Scrum master",
        line: "Great, thanks. Next is Carlos.",
      },
    ] as ScriptLine[],
    realStandupNote:
      "That is 35 words. That is all you need. Short, clear, and done.",

    mistakesTitle: "Common mistakes and how to fix them",
    mistakesSubtitle: "Errores comunes y como corregirlos",
    mistakesBody:
      "Most mistakes come from translating directly from Spanish or from trying to say too much. Here are the most common ones.",
    mistakes: [
      {
        wrong: "I was working yesterday in the login page.",
        right: "I was working on the login page yesterday.",
        noteEn: "In English, you work ON something, not IN something. And the time expression goes at the end.",
        noteEs: "En ingles se dice 'work on something', no 'work in something'. Ademas, la expresion de tiempo va al final.",
      },
      {
        wrong: "Today I will working on the payment module.",
        right: "Today I am working on the payment module.",
        noteEn: "Use present continuous ('I am working on') for what you are doing today, not 'will working'.",
        noteEs: "Para hablar de lo que haces hoy, usa el presente continuo ('I am working on'), no 'will working'.",
      },
      {
        wrong: "I have a blocker because the API of the backend team is not ready yet so I cannot continue with my task.",
        right: "I am blocked on the backend API. I have a dependency on the backend team.",
        noteEn: "Be concise. Say what is blocking you and who can unblock you. That is it.",
        noteEs: "Se conciso. Di que te bloquea y quien puede desbloquearte. Nada mas.",
      },
      {
        wrong: "Yesterday I did many things. First I reviewed the PR of Maria and then I also fixed a small bug in the checkout and then I started the refactor that we discussed.",
        right: "Yesterday I reviewed Maria's PR, fixed a small bug in checkout, and started the refactor.",
        noteEn: "Use a list. Avoid 'first... then... also... and then.' It makes you sound uncertain and wastes time.",
        noteEs: "Usa una lista. Evita 'first... then... also... and then.' Te hace sonar inseguro y ocupa demasiado tiempo.",
      },
    ] as MistakeItem[],

    dontUnderstandTitle: "What to say when you do not understand",
    dontUnderstandSubtitle: "Que decir cuando no entiendes algo",
    dontUnderstandBody:
      "This is the situation that scares most developers most. Someone says something in the standup and you miss it. Maybe they spoke too fast. Maybe they used an acronym you did not know. Maybe the connection dropped for a second.\n\nAsking for clarification is not a sign of weakness. It is what professionals do in every language. Here are the exact phrases to use.",
    clarificationPhrases: [
      {
        situation: "You did not hear something",
        situationEs: "No escuchaste algo",
        phrase: "Sorry, could you repeat that?",
        altPhrase: "I did not catch that. Could you say it again?",
      },
      {
        situation: "You heard it but did not understand it",
        situationEs: "Lo escuchaste pero no lo entendiste",
        phrase: "Could you clarify what you mean by [term]?",
        altPhrase: "I am not sure I follow. Could you elaborate a bit?",
      },
      {
        situation: "You do not know an acronym or word they used",
        situationEs: "No conoces un acronimo o palabra que usaron",
        phrase: "What does [term] stand for?",
        altPhrase: "Could you explain what [term] means in this context?",
      },
      {
        situation: "You understood but want to confirm",
        situationEs: "Entendiste pero quieres confirmar",
        phrase: "Just to make sure I understood: you mean [your interpretation], right?",
        altPhrase: "So if I understand correctly, [your summary]. Is that right?",
      },
      {
        situation: "You want to discuss it outside the standup",
        situationEs: "Quieres hablarlo fuera del standup",
        phrase: "Let us sync after the standup on this.",
        altPhrase: "Can we take this offline? I have some questions.",
      },
    ],

    vocabTitle: "Standup vocabulary you need to know",
    vocabSubtitle: "Vocabulario del standup que necesitas conocer",
    vocabBody:
      "These terms appear in almost every standup at an international tech company. Know them cold.",
    vocab: [
      {
        term: "blocker",
        es: "bloqueo, impedimento",
        example: "I have a blocker: I am waiting for API access from the DevOps team.",
      },
      {
        term: "to wrap up",
        es: "terminar, concluir",
        example: "I wrapped up the settings screen yesterday.",
      },
      {
        term: "to pick up",
        es: "retomar, tomar una tarea",
        example: "I am picking up the refactor from where I left off.",
      },
      {
        term: "to sync",
        es: "coordinar, hablar brevemente",
        example: "Can we sync after the standup on this issue?",
      },
      {
        term: "to take offline",
        es: "hablar en privado o fuera de la reunion",
        example: "Let us take this offline, it is too detailed for the standup.",
      },
      {
        term: "dependency",
        es: "dependencia (de otro equipo o tarea)",
        example: "I have a dependency on the backend team. They need to finish the endpoint first.",
      },
      {
        term: "in progress",
        es: "en progreso, en curso",
        example: "The refactor is still in progress. I expect to finish it today.",
      },
      {
        term: "to hand off",
        es: "pasar a otra persona, transferir",
        example: "I finished the design. I am going to hand it off to the dev team today.",
      },
      {
        term: "ETA",
        es: "estimated time of arrival, fecha estimada de entrega",
        example: "What is the ETA on the database migration?",
      },
      {
        term: "on my end",
        es: "de mi parte, en mi lado",
        example: "No blockers on my end.",
      },
    ] as VocabRow[],

    tipsTitle: "Five quick tips for your next standup",
    tipsSubtitle: "Cinco consejos rapidos para tu proximo standup",
    tips: [
      "Prepare 15 seconds before the standup starts. Write down one line for yesterday, one for today, one for blockers. You do not need to read it out loud. Just having it written helps.",
      "Speak slowly. When you are nervous, you speed up. Slow is clearer and easier to follow.",
      "Do not apologize for your English. Just talk. 'Sorry for my English' takes three seconds and adds nothing useful.",
      "If you go blank, use 'Give me one second' while you collect your thoughts. That is completely normal.",
      "After the standup, listen to how your colleagues phrase things. Borrow their patterns. Good standup language is contagious.",
    ],

    relatedTitle: "Related articles",
    related: [
      {
        href: "/standup-phrases",
        tag: "Vocabulary",
        title: "50 English Phrases for Your Daily Standup",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "English for Programmers: The Complete Guide",
      },
      {
        href: "/code-review-comments",
        tag: "Guide",
        title: "Code Review Comments in English",
      },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Guia de supervivencia: ingles para el standup",
    title: "Ingles para el Standup: Guia de Supervivencia para Developers",
    subtitle:
      "Una guia practica para developers hispanohablantes. Que decir, errores comunes y como salir del paso cuando no entiendes algo.",
    date: "15 de julio de 2026",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El standup tiene tres partes: ayer, hoy y bloqueos. Aprende una o dos frases para cada parte y cubriras el 95% de las situaciones.",
      "Tu turno debe durar entre 30 y 60 segundos. Si necesitas mas tiempo, di: 'Let us sync after the standup.'",
      "Cuando no entiendes algo, pedir aclaracion es siempre la decision correcta. Hay frases estandar para eso.",
      "El error mas comun es traducir palabra por palabra del espanol. Los standups en ingles usan patrones fijos, no frases de forma libre.",
      "Los bloqueos son informacion importante. No los omitas porque no sabes como decirlos en ingles.",
    ],

    introTitle: "The standup is the hardest 60 seconds of the day",
    introSubtitle: "El standup es el minuto mas dificil del dia",
    introBody:
      "La mayoria de los developers que tienen el espanol como primer idioma dicen lo mismo: escribir codigo en ingles esta bien, leer documentacion en ingles esta bien, escribir emails en ingles esta bien. Pero el daily standup es diferente.\n\nEl standup es en vivo. Todo el equipo esta mirando. Hay que hablar sin preparacion, ser claro y conciso, y repetirlo al dia siguiente. No hay corrector automatico. No hay tiempo para buscar una palabra.\n\nEsta guia es un kit de supervivencia. Cubre exactamente lo que necesitas para llegar al standup sin bloquearte, sin quedarte en blanco y sin hablar cinco minutos cuando solo necesitabas treinta segundos.",

    structureTitle: "The three-part structure every standup follows",
    structureSubtitle: "Las tres partes que sigue todo standup",
    structureBody:
      "El standup responde tres preguntas, siempre en el mismo orden. Una vez que conoces esta estructura, el standup se vuelve predecible. Solo tienes que rellenar los huecos con tu propio trabajo.",
    structureParts: [
      {
        number: "1",
        label: "Yesterday",
        labelEs: "Ayer",
        description: "What did you finish or work on?",
        descriptionEs: "Que terminaste o en que trabajaste?",
      },
      {
        number: "2",
        label: "Today",
        labelEs: "Hoy",
        description: "What are you going to work on?",
        descriptionEs: "En que vas a trabajar?",
      },
      {
        number: "3",
        label: "Blockers",
        labelEs: "Bloqueos",
        description: "Is anything stopping you from making progress?",
        descriptionEs: "Hay algo que te impide avanzar?",
      },
    ],

    phrasesTitle: "The exact phrases you need",
    phrasesSubtitle: "Las frases exactas que necesitas",
    phrasesBody:
      "No tienes que improvisar. Estos patrones cubren la gran mayoria de situaciones en el standup. Lelos, memoriza los que mejor encajen con tu trabajo y usalos manana.",
    phrasesGroups: [
      {
        id: "yesterday",
        label: "Yesterday",
        labelEs: "Ayer",
        color: "green" as const,
        phrases: [
          "Yesterday I finished the [feature name].",
          "I wrapped up the [task] yesterday.",
          "I spent most of yesterday on [task]. It is [done / still in progress].",
          "I merged the [PR name] PR.",
          "I reviewed [two / three] pull requests.",
          "I was in meetings most of the day. I made some progress on [task].",
          "I did not have time to finish [task] yesterday. I will continue today.",
        ],
      },
      {
        id: "today",
        label: "Today",
        labelEs: "Hoy",
        color: "blue" as const,
        phrases: [
          "Today I am working on [task].",
          "I am going to start [task] today.",
          "I am picking up [task] from where I left off.",
          "I plan to finish [task] and then start [next task].",
          "I am going to fix the bug we found in [feature].",
          "My focus today is [task].",
        ],
      },
      {
        id: "blockers",
        label: "Blockers",
        labelEs: "Bloqueos",
        color: "red" as const,
        phrases: [
          "No blockers on my end.",
          "I am blocked on [thing]. I need [what you need] from [who].",
          "I have a dependency on [team or person] finishing [task] first.",
          "I am waiting for a review on my PR before I can continue.",
          "I need clarification on [requirement]. Can we sync after the standup?",
          "I am stuck on a bug in [area]. I might need help later today.",
        ],
      },
    ],

    realStandupTitle: "A real standup, word by word",
    realStandupSubtitle: "Un standup real, palabra por palabra",
    realStandupIntro:
      "Asi suena un standup completo para una developer llamada Ana. Leelo en voz alta para acostumbrarte al ritmo.",
    script: [
      {
        speaker: "Scrum master",
        line: "Ana, you are next.",
      },
      {
        speaker: "Ana",
        line: "Sure. Yesterday I finished the user profile page and merged the PR. Today I am working on the settings screen. No blockers on my end.",
      },
      {
        speaker: "Scrum master",
        line: "Great, thanks. Next is Carlos.",
      },
    ] as ScriptLine[],
    realStandupNote:
      "35 palabras. Eso es todo lo que necesitas. Corto, claro y listo.",

    mistakesTitle: "Common mistakes and how to fix them",
    mistakesSubtitle: "Errores comunes y como corregirlos",
    mistakesBody:
      "La mayoria de los errores vienen de traducir directamente del espanol o de intentar decir demasiado. Estos son los mas comunes.",
    mistakes: [
      {
        wrong: "I was working yesterday in the login page.",
        right: "I was working on the login page yesterday.",
        noteEn: "In English, you work ON something, not IN something. And the time expression goes at the end.",
        noteEs: "En ingles se dice 'work on something', no 'work in something'. Ademas, la expresion de tiempo va al final.",
      },
      {
        wrong: "Today I will working on the payment module.",
        right: "Today I am working on the payment module.",
        noteEn: "Use present continuous ('I am working on') for what you are doing today, not 'will working'.",
        noteEs: "Para hablar de lo que haces hoy, usa el presente continuo ('I am working on'), no 'will working'.",
      },
      {
        wrong: "I have a blocker because the API of the backend team is not ready yet so I cannot continue with my task.",
        right: "I am blocked on the backend API. I have a dependency on the backend team.",
        noteEn: "Be concise. Say what is blocking you and who can unblock you. That is it.",
        noteEs: "Se conciso. Di que te bloquea y quien puede desbloquearte. Nada mas.",
      },
      {
        wrong: "Yesterday I did many things. First I reviewed the PR of Maria and then I also fixed a small bug in the checkout and then I started the refactor that we discussed.",
        right: "Yesterday I reviewed Maria's PR, fixed a small bug in checkout, and started the refactor.",
        noteEn: "Use a list. Avoid 'first... then... also... and then.' It makes you sound uncertain and wastes time.",
        noteEs: "Usa una lista. Evita 'first... then... also... and then.' Te hace sonar inseguro y ocupa demasiado tiempo.",
      },
    ] as MistakeItem[],

    dontUnderstandTitle: "What to say when you do not understand",
    dontUnderstandSubtitle: "Que decir cuando no entiendes algo",
    dontUnderstandBody:
      "Esta es la situacion que mas miedo da a la mayoria de los developers. Alguien dice algo en el standup y no lo escuchas bien. Quiza habla demasiado rapido. Quiza usa un acronimo que no conoces. Quiza la conexion se corto un segundo.\n\nPedir aclaracion no es una senal de debilidad. Es lo que hacen los profesionales en todos los idiomas. Estas son las frases exactas que puedes usar.",
    clarificationPhrases: [
      {
        situation: "You did not hear something",
        situationEs: "No escuchaste algo",
        phrase: "Sorry, could you repeat that?",
        altPhrase: "I did not catch that. Could you say it again?",
      },
      {
        situation: "You heard it but did not understand it",
        situationEs: "Lo escuchaste pero no lo entendiste",
        phrase: "Could you clarify what you mean by [term]?",
        altPhrase: "I am not sure I follow. Could you elaborate a bit?",
      },
      {
        situation: "You do not know an acronym or word they used",
        situationEs: "No conoces un acronimo o palabra que usaron",
        phrase: "What does [term] stand for?",
        altPhrase: "Could you explain what [term] means in this context?",
      },
      {
        situation: "You understood but want to confirm",
        situationEs: "Entendiste pero quieres confirmar",
        phrase: "Just to make sure I understood: you mean [your interpretation], right?",
        altPhrase: "So if I understand correctly, [your summary]. Is that right?",
      },
      {
        situation: "You want to discuss it outside the standup",
        situationEs: "Quieres hablarlo fuera del standup",
        phrase: "Let us sync after the standup on this.",
        altPhrase: "Can we take this offline? I have some questions.",
      },
    ],

    vocabTitle: "Standup vocabulary you need to know",
    vocabSubtitle: "Vocabulario del standup que necesitas conocer",
    vocabBody:
      "Estos terminos aparecen en casi todos los standups de empresas tecnologicas internacionales. Aprendelos de memoria.",
    vocab: [
      {
        term: "blocker",
        es: "bloqueo, impedimento",
        example: "I have a blocker: I am waiting for API access from the DevOps team.",
      },
      {
        term: "to wrap up",
        es: "terminar, concluir",
        example: "I wrapped up the settings screen yesterday.",
      },
      {
        term: "to pick up",
        es: "retomar, tomar una tarea",
        example: "I am picking up the refactor from where I left off.",
      },
      {
        term: "to sync",
        es: "coordinar, hablar brevemente",
        example: "Can we sync after the standup on this issue?",
      },
      {
        term: "to take offline",
        es: "hablar en privado o fuera de la reunion",
        example: "Let us take this offline, it is too detailed for the standup.",
      },
      {
        term: "dependency",
        es: "dependencia (de otro equipo o tarea)",
        example: "I have a dependency on the backend team. They need to finish the endpoint first.",
      },
      {
        term: "in progress",
        es: "en progreso, en curso",
        example: "The refactor is still in progress. I expect to finish it today.",
      },
      {
        term: "to hand off",
        es: "pasar a otra persona, transferir",
        example: "I finished the design. I am going to hand it off to the dev team today.",
      },
      {
        term: "ETA",
        es: "estimated time of arrival, fecha estimada de entrega",
        example: "What is the ETA on the database migration?",
      },
      {
        term: "on my end",
        es: "de mi parte, en mi lado",
        example: "No blockers on my end.",
      },
    ] as VocabRow[],

    tipsTitle: "Five quick tips for your next standup",
    tipsSubtitle: "Cinco consejos rapidos para tu proximo standup",
    tips: [
      "Preparate 15 segundos antes de que empiece el standup. Escribe una frase para ayer, una para hoy, una para bloqueos. No tienes que leerla en voz alta. Solo tenerla escrita ya ayuda.",
      "Habla despacio. Cuando estas nervioso, hablas mas rapido. Ir despacio es mas claro y mas facil de seguir.",
      "No te disculpes por tu ingles. Habla y punto. 'Sorry for my English' tarda tres segundos y no aporta nada.",
      "Si te quedas en blanco, di 'Give me one second' mientras recopilas tus pensamientos. Es completamente normal.",
      "Despues del standup, escucha como formulan las cosas tus companeros. Toma prestados sus patrones. El lenguaje del standup es contagioso.",
    ],

    relatedTitle: "Articulos relacionados",
    related: [
      {
        href: "/standup-phrases",
        tag: "Vocabulary",
        title: "50 English Phrases for Your Daily Standup",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "Ingles para Programadores: La Guia Completa",
      },
      {
        href: "/code-review-comments",
        tag: "Guide",
        title: "Code Review Comments in English",
      },
    ],
  },
} as const;

const colorMap = {
  green: {
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    dot: "bg-emerald-500",
    label: "text-emerald-700",
  },
  blue: {
    border: "border-blue-200",
    bg: "bg-blue-50",
    dot: "bg-blue-500",
    label: "text-blue-700",
  },
  red: {
    border: "border-rose-200",
    bg: "bg-rose-50",
    dot: "bg-rose-500",
    label: "text-rose-700",
  },
};

export default function InglesParaElStandupContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-block text-[rgb(255,55,1)] text-[15px] font-semibold mb-6 hover:underline"
            >
              {C.back}
            </Link>
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              {C.eyebrow}
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-3">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-500 mb-6">{C.date}</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-20">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 -mt-8">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span className="text-[15px] text-[#1a1a1a]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Intro */}
          <section>
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.introTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.introSubtitle}
              </p>
            )}
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-[17px] text-neutral-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Structure */}
          <section id="structure">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.structureTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.structureSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-8">{C.structureBody}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {C.structureParts.map((part) => (
                <div
                  key={part.number}
                  className="border border-neutral-200 rounded-2xl p-6 flex flex-col gap-2"
                >
                  <span className="text-[32px] font-extrabold text-[rgb(255,55,1)]">
                    {part.number}
                  </span>
                  <p className="text-[18px] font-bold text-[#1a1a1a]">{part.label}</p>
                  {lang === "es" && (
                    <p className="text-[14px] text-neutral-400 italic">{part.labelEs}</p>
                  )}
                  <p className="text-[14px] text-neutral-500">{part.description}</p>
                  {lang === "es" && (
                    <p className="text-[13px] text-neutral-400">{part.descriptionEs}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Phrases */}
          <section id="phrases">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.phrasesTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.phrasesSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-8">{C.phrasesBody}</p>
            <div className="space-y-6">
              {C.phrasesGroups.map((group) => {
                const colors = colorMap[group.color];
                return (
                  <div
                    key={group.id}
                    className={`border ${colors.border} ${colors.bg} rounded-2xl p-6`}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`w-2 h-2 rounded-full ${colors.dot} shrink-0`} />
                      <span className={`text-[14px] font-bold uppercase tracking-wide ${colors.label}`}>
                        {group.label}
                      </span>
                      {lang === "es" && (
                        <span className="text-[14px] text-neutral-400 italic">/ {group.labelEs}</span>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {group.phrases.map((phrase, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-neutral-300 shrink-0 mt-0.5">–</span>
                          <span className="text-[15px] text-[#1a1a1a] font-mono">{phrase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-[14px] text-neutral-400">
              {lang === "es"
                ? "Quieres mas frases? "
                : "Want more phrase templates? "}
              <Link
                href="/standup-phrases"
                className="text-[rgb(255,55,1)] font-semibold hover:underline"
              >
                {lang === "es"
                  ? "Ver las 50 plantillas de frases para el standup."
                  : "See the full 50 standup phrase templates."}
              </Link>
            </p>
          </section>

          {/* Real Standup Script */}
          <section id="real-standup">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.realStandupTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.realStandupSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-6">
              {C.realStandupIntro}
            </p>
            <div className="border border-neutral-200 rounded-2xl overflow-hidden">
              {C.script.map((line, i) => (
                <div
                  key={i}
                  className={`flex gap-4 px-6 py-4 ${i % 2 === 0 ? "bg-neutral-50" : "bg-white"}`}
                >
                  <span className="text-[13px] font-bold text-neutral-400 shrink-0 w-28 pt-0.5">
                    {line.speaker}
                  </span>
                  <p className="text-[15px] text-[#1a1a1a] leading-relaxed">{line.line}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] text-neutral-500 italic">{C.realStandupNote}</p>
          </section>

          <GlosarioTermsSection slugs={["standup", "blocker", "backlog"]} />

          {/* Mistakes */}
          <section id="mistakes">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.mistakesTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.mistakesSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-8">{C.mistakesBody}</p>
            <div className="space-y-6">
              {C.mistakes.map((m, i) => (
                <div key={i} className="border border-neutral-200 rounded-2xl p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-[12px] font-bold uppercase tracking-wide text-rose-500 shrink-0 mt-0.5 w-12">
                      {lang === "es" ? "Mal" : "Wrong"}
                    </span>
                    <p className="text-[15px] text-rose-700 font-mono">{m.wrong}</p>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-[12px] font-bold uppercase tracking-wide text-emerald-600 shrink-0 mt-0.5 w-12">
                      {lang === "es" ? "Bien" : "Right"}
                    </span>
                    <p className="text-[15px] text-emerald-700 font-mono">{m.right}</p>
                  </div>
                  <p className="text-[14px] text-neutral-500 leading-relaxed pl-15 mt-2 border-t border-neutral-100 pt-3">
                    {lang === "es" ? m.noteEs : m.noteEn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Don't understand */}
          <section id="dont-understand">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.dontUnderstandTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.dontUnderstandSubtitle}
              </p>
            )}
            {C.dontUnderstandBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-[17px] text-neutral-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-4 mt-6">
              {C.clarificationPhrases.map((cp, i) => (
                <div key={i} className="border border-neutral-200 rounded-2xl p-5">
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-neutral-400 mb-1">
                    {cp.situation}
                  </p>
                  {lang === "es" && (
                    <p className="text-[13px] text-neutral-400 italic mb-3">{cp.situationEs}</p>
                  )}
                  <p className="text-[16px] font-semibold text-[#1a1a1a] mb-1 font-mono">
                    &ldquo;{cp.phrase}&rdquo;
                  </p>
                  <p className="text-[14px] text-neutral-500 font-mono">
                    {lang === "es" ? "o: " : "or: "}&ldquo;{cp.altPhrase}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Vocabulary Table */}
          <section id="vocabulary">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.vocabTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.vocabSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-6">{C.vocabBody}</p>
            <div className="overflow-x-auto rounded-2xl border border-neutral-200">
              <table className="w-full text-[14px]">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">English</th>
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">Espanol</th>
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {C.vocab.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-neutral-100 ${i % 2 === 0 ? "bg-white" : "bg-neutral-50"}`}
                    >
                      <td className="px-5 py-3 font-semibold text-[#1a1a1a]">{row.term}</td>
                      <td className="px-5 py-3 text-neutral-500">{row.es}</td>
                      <td className="px-5 py-3 text-neutral-600 italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Tips */}
          <section id="tips">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.tipsTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.tipsSubtitle}
              </p>
            )}
            <ol className="space-y-4 mt-6">
              {C.tips.map((tip, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[rgb(255,55,1)] text-white text-[14px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-[16px] text-neutral-600 leading-relaxed">{tip}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Related Articles */}
          <div className="border-t border-neutral-200 pt-12">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">{C.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {C.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                    {r.tag}
                  </p>
                  <p className="text-[15px] font-semibold text-neutral-900">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>

          <PracticeLinksSection
            links={[
              { level: "A1", topicTitle: "Daily Standup", href: "/a1/daily-standup/blockers" },
              { level: "A2", topicTitle: "Daily Standup", href: "/a2/daily-standup/current-tasks" },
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
