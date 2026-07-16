"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

interface ScriptLine {
  speaker: string;
  text: string;
}

interface VocabRow {
  term: string;
  es: string;
  example: string;
}

interface Phrase {
  en: string;
  note: string;
  noteEs: string;
}

interface PhrasesSection {
  id: string;
  titleEn: string;
  titleEs: string;
}

const PHRASES_INTRO: Phrase[] = [
  {
    en: "Hi, I'm [name]. I'm a backend developer with five years of experience working mainly with Python and PostgreSQL.",
    note: "Keep it under 30 seconds. Role + years + main tech. That is all.",
    noteEs: "Menos de 30 segundos. Rol + años + stack principal. Nada más.",
  },
  {
    en: "I've been working at [company] for the past [X] years, mostly on [area]. Before that, I was at [company] building [product].",
    note: "Walk forward in time from your most relevant previous job to your current one.",
    noteEs: "Avanza en el tiempo desde tu trabajo anterior más relevante hasta el actual.",
  },
  {
    en: "What brought me to apply here is your work on [specific thing] — I've been focused on that area and it seemed like a good fit.",
    note: "One sentence on why this company. Shows you did your research.",
    noteEs: "Una frase sobre por qué esta empresa. Demuestra que te has preparado.",
  },
];

const PHRASES_CLARIFY: Phrase[] = [
  {
    en: "Sorry, could you repeat the question? I want to make sure I understood it correctly.",
    note: "Safe, polite, and completely normal to say in any interview.",
    noteEs: "Seguro, educado y completamente normal en cualquier entrevista.",
  },
  {
    en: "When you say [X], do you mean [Y] or [Z]?",
    note: "Use this to confirm scope before you start coding. Interviewers expect it.",
    noteEs: "Úsalo para confirmar el alcance antes de empezar a programar. Los entrevistadores lo esperan.",
  },
  {
    en: "Just to make sure I understand the problem: we are given [input] and we need to return [output], right?",
    note: "Restating the problem confirms you understand it and shows structured thinking.",
    noteEs: "Reformular el problema confirma que lo entiendes y muestra un pensamiento estructurado.",
  },
  {
    en: "Can I assume the input will always be valid, or do I need to handle edge cases like null or empty arrays?",
    note: "Asking about edge cases before coding is a green flag for interviewers.",
    noteEs: "Preguntar por los casos límite antes de programar es una buena señal para los entrevistadores.",
  },
  {
    en: "What scale are we designing for? Thousands of users or millions?",
    note: "Critical for system design interviews. Scale changes every decision.",
    noteEs: "Fundamental en entrevistas de diseño de sistemas. La escala cambia cada decisión.",
  },
];

const PHRASES_THINKING: Phrase[] = [
  {
    en: "Let me think through this for a moment.",
    note: "Say this instead of going silent. Silence feels awkward; narrating feels professional.",
    noteEs: "Di esto en lugar de quedarte en silencio. El silencio es incómodo; narrar parece profesional.",
  },
  {
    en: "My first instinct is to use a hash map, but let me think about whether there is a simpler approach first.",
    note: "Shows you are not jumping to the first solution you think of.",
    noteEs: "Muestra que no te lanzas a la primera solución que se te ocurre.",
  },
  {
    en: "I am going to start with a brute-force solution to get something working, and then we can optimize from there.",
    note: "This is the right approach for most coding challenges. Say it out loud.",
    noteEs: "Este es el enfoque correcto para la mayoría de coding challenges. Dilo en voz alta.",
  },
  {
    en: "So the time complexity here would be O(n log n) because of the sort. I think we can do better.",
    note: "Always name the complexity of your solution before the interviewer asks.",
    noteEs: "Siempre nombra la complejidad de tu solución antes de que el entrevistador lo pregunte.",
  },
  {
    en: "I am going to approach this by first splitting the problem into two parts. The first part is X and the second part is Y.",
    note: "Breaking problems down visibly is a strong signal of seniority.",
    noteEs: "Dividir los problemas visiblemente es una señal clara de seniority.",
  },
  {
    en: "Let me trace through this example to make sure my logic is correct.",
    note: "Walking through a test case before running code shows discipline.",
    noteEs: "Recorrer un caso de prueba antes de ejecutar el código muestra disciplina.",
  },
];

const PHRASES_DONT_KNOW: Phrase[] = [
  {
    en: "I have not worked with that directly, but I would approach it by [general method].",
    note: "This is the single most important phrase in this article. Use it whenever you hit a technology you have not used.",
    noteEs: "Esta es la frase más importante de este artículo. Úsala siempre que te pregunten por una tecnología que no has usado.",
  },
  {
    en: "That is not something I have deep experience with, but from what I know, the typical approach would be [X]. Is that the direction you had in mind?",
    note: "Acknowledges the gap honestly, then shows you can reason about unfamiliar problems.",
    noteEs: "Reconoce la brecha honestamente, luego muestra que puedes razonar sobre problemas desconocidos.",
  },
  {
    en: "I am not sure about the exact syntax off the top of my head, but the algorithm would be [X].",
    note: "For language-specific syntax gaps. The algorithm matters more than the exact method name.",
    noteEs: "Para lagunas de sintaxis específicas del lenguaje. El algoritmo importa más que el nombre exacto del método.",
  },
  {
    en: "I would need to look that up to give you an exact answer, but my understanding is [X]. Would that approach make sense here?",
    note: "Honest and proactive. Interviewers value intellectual honesty.",
    noteEs: "Honesto y proactivo. Los entrevistadores valoran la honestidad intelectual.",
  },
];

const PHRASES_SALARY: Phrase[] = [
  {
    en: "Before I give you a number, could you tell me what the budgeted range for this role is?",
    note: "The first person to name a number is at a disadvantage. Try to get theirs first.",
    noteEs: "La primera persona que da un número está en desventaja. Intenta conseguir el de ellos primero.",
  },
  {
    en: "Based on my research and my experience level, I am looking at a range of [X] to [Y].",
    note: "Give a range, not a single number. The bottom of the range should be the minimum you would accept.",
    noteEs: "Da un rango, no un único número. El límite inferior del rango debe ser el mínimo que aceptarías.",
  },
  {
    en: "I am open to discussing the full compensation package, including equity, benefits, and bonus.",
    note: "Salary is only one part of compensation. Use this if the base seems low.",
    noteEs: "El salario es solo una parte de la compensación. Úsalo si el sueldo base parece bajo.",
  },
  {
    en: "That range is a bit below what I was expecting. Is there flexibility there, or is that fixed?",
    note: "Direct and professional. Most companies have some flexibility. Ask.",
    noteEs: "Directo y profesional. La mayoría de las empresas tienen algo de flexibilidad. Pregunta.",
  },
  {
    en: "I have another offer in the range of [X]. Is that something you can match or come close to?",
    note: "Use this only if it is true. If you have another offer, it is a strong negotiating position.",
    noteEs: "Úsalo solo si es verdad. Si tienes otra oferta, es una posición negociadora fuerte.",
  },
];

const LIVE_SCRIPT: ScriptLine[] = [
  { speaker: "Interviewer", text: "Okay, let's start. Can you reverse a string in Python?" },
  {
    speaker: "You",
    text: "Sure. Just to make sure I understand the problem: I need to take a string as input and return it reversed, right?",
  },
  { speaker: "Interviewer", text: "Exactly." },
  {
    speaker: "You",
    text: "And can I assume the input is always a valid string, or do I need to handle cases like None?",
  },
  { speaker: "Interviewer", text: "Assume it's always a valid string for now." },
  {
    speaker: "You",
    text: "Okay. My first instinct is to use Python's slice syntax with a step of -1, since that is the idiomatic way in Python. Let me trace through a quick example first to make sure the logic is right. If the input is 'hello', the reversed version would be 'olleh'. The slice s[::-1] would give me that. Time complexity is O(n) because we have to copy the whole string, and space complexity is also O(n) for the new string.",
  },
  { speaker: "Interviewer", text: "Great. Can you code that up?" },
  {
    speaker: "You",
    text: "Sure.",
  },
];

const CODE_EXAMPLE = `def reverse_string(s: str) -> str:
    return s[::-1]`;

const VOCAB_TABLE: VocabRow[] = [
  {
    term: "to think out loud",
    es: "pensar en voz alta",
    example: "I am going to think out loud while I work through this.",
  },
  {
    term: "to trace through",
    es: "recorrer paso a paso",
    example: "Let me trace through this example to verify my logic.",
  },
  {
    term: "brute force",
    es: "fuerza bruta (solución naive)",
    example: "The brute-force solution is O(n squared). We can do better.",
  },
  {
    term: "edge case",
    es: "caso límite, caso extremo",
    example: "What should we return if the array is empty? That is an edge case.",
  },
  {
    term: "time complexity",
    es: "complejidad temporal",
    example: "The time complexity of this solution is O(n log n).",
  },
  {
    term: "trade-off",
    es: "compromiso, equilibrio entre dos opciones",
    example: "There is a trade-off between speed and memory usage here.",
  },
  {
    term: "to walk you through",
    es: "guiarte/explicarte paso a paso",
    example: "Let me walk you through my reasoning.",
  },
  {
    term: "off the top of my head",
    es: "de memoria, sin consultarlo",
    example: "I do not remember the exact syntax off the top of my head.",
  },
  {
    term: "compensation package",
    es: "paquete de compensación total",
    example: "I am open to discussing the full compensation package.",
  },
  {
    term: "budgeted range",
    es: "rango presupuestado",
    example: "Could you tell me what the budgeted range for this role is?",
  },
];

const SECTIONS_META: PhrasesSection[] = [
  { id: "intro", titleEn: "1. Introducing yourself", titleEs: "1. Cómo presentarte" },
  { id: "clarify", titleEn: "2. Asking for clarification", titleEs: "2. Pedir aclaraciones" },
  { id: "thinking", titleEn: "3. Thinking out loud while you code", titleEs: "3. Pensar en voz alta mientras programas" },
  { id: "dont-know", titleEn: "4. When you do not know the answer", titleEs: "4. Cuando no sabes la respuesta" },
  { id: "salary", titleEn: "5. Negotiating salary", titleEs: "5. Negociar el salario" },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Technical interview English",
    title: "How to Ace a Technical Interview in English: Scripts for Every Stage",
    subtitle:
      "Exact phrases for introducing yourself, thinking out loud while coding, asking for clarification, handling questions you do not know, and negotiating salary. Written for Spanish-speaking developers.",
    date: "July 15, 2026",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "The biggest mistake is going silent. Narrate your thinking at every step, even when you are stuck.",
      "Asking for clarification is expected and professional. Do it before you start coding.",
      "When you do not know something, say so and then reason your way through it. That is what interviewers want to see.",
      "Salary negotiation starts before you name a number. Try to get their range first.",
      "You do not need perfect English. You need clear communication. Short sentences work.",
    ],
    introSection: "The language of a technical interview is its own dialect",
    introSectionEs: "El lenguaje de una entrevista técnica es su propio dialecto",
    introBody:
      "Most developers know the algorithm problems. They can solve Two Sum and reverse a linked list. What trips them up is the language layer on top of the code.\n\nHow do you say you do not know something without sounding incompetent? How do you think out loud in English without losing the thread? How do you push back on a salary offer without being awkward?\n\nThis article is not a vocabulary list. It is a practical script for every stage of a technical interview in English, written specifically for developers who speak Spanish as their first language.\n\nIf you want to practice the vocabulary that comes up in coding challenges, see the coding interviews guide. For the behavioral part of the process, the behavioral interview questions article covers the most common questions with example answers.",
    phrasesIntroTitle: "Phrases for introducing yourself",
    phrasesIntroEs: "Frases para presentarte",
    phrasesClarifyTitle: "Phrases for asking clarification",
    phrasesClarifyEs: "Frases para pedir aclaraciones",
    phrasesThinkingTitle: "Phrases for thinking out loud",
    phrasesThinkingEs: "Frases para pensar en voz alta",
    phrasesDontKnowTitle: "Phrases for when you do not know",
    phrasesDontKnowEs: "Frases para cuando no sabes la respuesta",
    phrasesSalaryTitle: "Phrases for salary negotiation",
    phrasesSalaryEs: "Frases para negociar el salario",
    labelNote: "Note",
    liveScriptTitle: "What it looks like in practice",
    liveScriptEs: "Cómo se ve en la práctica",
    liveScriptBody:
      "Here is a short coding challenge exchange that puts several of these phrases together. The candidate asks for clarification, thinks out loud, names the complexity, and then codes. Notice that the English is simple and direct.",
    vocabTitle: "Vocabulary reference",
    vocabEs: "Referencia de vocabulario",
    vocabBody: "The key terms from this article in a quick-reference table.",
    vocabTermCol: "Term",
    vocabEsCol: "Spanish",
    vocabExampleCol: "Example",
    commonMistakesTitle: "Common mistakes (and how to avoid them)",
    commonMistakesEs: "Errores comunes (y cómo evitarlos)",
    mistakes: [
      {
        mistake: "Going silent when stuck",
        correction:
          "Say 'Let me think through this for a moment' and keep narrating. Silence reads as being lost, not thoughtful.",
      },
      {
        mistake: "Starting to code before clarifying",
        correction:
          "Ask at least one clarifying question before you write a single line. It signals seniority, not uncertainty.",
      },
      {
        mistake: "Saying 'I don't know' and stopping there",
        correction:
          "Always follow with 'but I would approach it by...' and reason through it. An honest attempt is better than giving up.",
      },
      {
        mistake: "Naming a salary number first",
        correction:
          "Ask for their budgeted range first. If they push, give a range where the bottom is your real minimum.",
      },
      {
        mistake: "Using very complex English",
        correction:
          "Short, clear sentences work better than long, complex ones. Clarity is the goal, not impressive vocabulary.",
      },
    ],
    mistakeLabelMistake: "Mistake",
    mistakeLabelCorrection: "Fix",
    relatedTitle: "Related articles",
    related: [
      {
        href: "/coding-interviews",
        tag: "Guide",
        title: "Coding Interview Questions Every Developer Should Know",
      },
      {
        href: "/behavioral-interview-questions",
        tag: "Guide",
        title: "The 10 Most Frequently Asked Behavioral Interview Questions",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "English for Programmers: The Complete Guide",
      },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés para entrevistas técnicas",
    title: "Cómo superar una entrevista técnica en inglés: guiones para cada etapa",
    subtitle:
      "Frases exactas para presentarte, pensar en voz alta mientras programas, pedir aclaraciones, manejar preguntas que no sabes responder y negociar el salario. Para developers hispanohablantes.",
    date: "15 de julio de 2026",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El error más grande es quedarse en silencio. Narra tu razonamiento en cada paso, incluso cuando estás atascado.",
      "Pedir aclaraciones es esperado y profesional. Hazlo antes de empezar a programar.",
      "Cuando no sabes algo, dilo y luego razona. Eso es lo que los entrevistadores quieren ver.",
      "La negociación salarial empieza antes de dar un número. Intenta conseguir el rango de ellos primero.",
      "No necesitas inglés perfecto. Necesitas comunicación clara. Las frases cortas funcionan.",
    ],
    introSection: "The language of a technical interview is its own dialect",
    introSectionEs: "El lenguaje de una entrevista técnica es su propio dialecto",
    introBody:
      "La mayoría de los developers conocen los problemas de algoritmos. Pueden resolver Two Sum y revertir una lista enlazada. Lo que les complica es la capa de lenguaje sobre el código.\n\n¿Cómo dices que no sabes algo sin sonar incompetente? ¿Cómo piensas en voz alta en inglés sin perder el hilo? ¿Cómo rechazas una oferta salarial sin ponerte en una situación incómoda?\n\nEste artículo no es una lista de vocabulario. Es un guión práctico para cada etapa de una entrevista técnica en inglés, escrito específicamente para developers que tienen el español como primer idioma.\n\nSi quieres practicar el vocabulario que aparece en los coding challenges, consulta la guía de entrevistas de programación. Para la parte behavioral del proceso, el artículo sobre preguntas de entrevistas de comportamiento cubre las más comunes con respuestas de ejemplo.",
    phrasesIntroTitle: "Phrases for introducing yourself",
    phrasesIntroEs: "Frases para presentarte",
    phrasesClarifyTitle: "Phrases for asking clarification",
    phrasesClarifyEs: "Frases para pedir aclaraciones",
    phrasesThinkingTitle: "Phrases for thinking out loud",
    phrasesThinkingEs: "Frases para pensar en voz alta",
    phrasesDontKnowTitle: "Phrases for when you do not know",
    phrasesDontKnowEs: "Frases para cuando no sabes la respuesta",
    phrasesSalaryTitle: "Phrases for salary negotiation",
    phrasesSalaryEs: "Frases para negociar el salario",
    labelNote: "Nota",
    liveScriptTitle: "What it looks like in practice",
    liveScriptEs: "Cómo se ve en la práctica",
    liveScriptBody:
      "Aquí tienes un intercambio corto de coding challenge que combina varias de estas frases. El candidato pide aclaración, piensa en voz alta, nombra la complejidad y luego programa. Fíjate en que el inglés es simple y directo.",
    vocabTitle: "Vocabulary reference",
    vocabEs: "Referencia de vocabulario",
    vocabBody: "Los términos clave de este artículo en una tabla de referencia rápida.",
    vocabTermCol: "Término",
    vocabEsCol: "Español",
    vocabExampleCol: "Ejemplo",
    commonMistakesTitle: "Common mistakes (and how to avoid them)",
    commonMistakesEs: "Errores comunes (y cómo evitarlos)",
    mistakes: [
      {
        mistake: "Quedarte en silencio cuando estás atascado",
        correction:
          "Di 'Let me think through this for a moment' y sigue narrando. El silencio parece que estás perdido, no que estás pensando.",
      },
      {
        mistake: "Empezar a programar antes de pedir aclaraciones",
        correction:
          "Haz al menos una pregunta antes de escribir una línea de código. Es una señal de seniority, no de incertidumbre.",
      },
      {
        mistake: "Decir 'I don't know' y no añadir nada más",
        correction:
          "Siempre continúa con 'but I would approach it by...' y razona. Un intento honesto es mejor que rendirse.",
      },
      {
        mistake: "Dar un número salarial primero",
        correction:
          "Pide su rango presupuestado primero. Si insisten, da un rango donde el límite inferior sea tu mínimo real.",
      },
      {
        mistake: "Usar inglés muy complejo",
        correction:
          "Las frases cortas y claras funcionan mejor que las largas y complejas. El objetivo es la claridad, no el vocabulario impresionante.",
      },
    ],
    mistakeLabelMistake: "Error",
    mistakeLabelCorrection: "Solución",
    relatedTitle: "Artículos relacionados",
    related: [
      {
        href: "/coding-interviews",
        tag: "Guía",
        title: "Preguntas de entrevistas técnicas que todo developer debería conocer",
      },
      {
        href: "/behavioral-interview-questions",
        tag: "Guía",
        title: "Las 10 preguntas más frecuentes en entrevistas de comportamiento",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guía",
        title: "Inglés para programadores: la guía completa",
      },
    ],
  },
} as const;

export default function EntrevistasTecnicasContent() {
  const { lang } = useLang();
  const C = content[lang];

  const phraseSets = [
    { phrases: PHRASES_INTRO, titleEn: C.phrasesIntroTitle, titleEs: C.phrasesIntroEs },
    { phrases: PHRASES_CLARIFY, titleEn: C.phrasesClarifyTitle, titleEs: C.phrasesClarifyEs },
    { phrases: PHRASES_THINKING, titleEn: C.phrasesThinkingTitle, titleEs: C.phrasesThinkingEs },
    { phrases: PHRASES_DONT_KNOW, titleEn: C.phrasesDontKnowTitle, titleEs: C.phrasesDontKnowEs },
    { phrases: PHRASES_SALARY, titleEn: C.phrasesSalaryTitle, titleEs: C.phrasesSalaryEs },
  ];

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

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 -mt-8 mb-0">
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

          {/* Intro section */}
          <section id="intro">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.introSection}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.introSectionEs}
              </p>
            )}
            <div className="space-y-4 mt-6">
              {C.introBody.split("\n\n").map((para, i) => {
                if (para.includes("/coding-interviews") || para.includes("/behavioral-interview-questions")) {
                  if (lang === "es") {
                    return (
                      <p key={i} className="text-[17px] text-neutral-500 leading-relaxed">
                        Este artículo no es una lista de vocabulario. Es un guión práctico para cada etapa de una entrevista técnica en inglés, escrito específicamente para developers que tienen el español como primer idioma.{" "}
                        Si quieres practicar el vocabulario que aparece en los coding challenges, consulta la{" "}
                        <Link href="/coding-interviews" className="text-[rgb(255,55,1)] underline hover:no-underline">
                          guía de entrevistas de programación
                        </Link>
                        . Para la parte behavioral del proceso, el artículo sobre{" "}
                        <Link href="/behavioral-interview-questions" className="text-[rgb(255,55,1)] underline hover:no-underline">
                          preguntas de entrevistas de comportamiento
                        </Link>{" "}
                        cubre las más comunes con respuestas de ejemplo.
                      </p>
                    );
                  } else {
                    return (
                      <p key={i} className="text-[17px] text-neutral-500 leading-relaxed">
                        This article is not a vocabulary list. It is a practical script for every stage of a technical interview in English, written specifically for developers who speak Spanish as their first language.{" "}
                        If you want to practice the vocabulary that comes up in coding challenges, see the{" "}
                        <Link href="/coding-interviews" className="text-[rgb(255,55,1)] underline hover:no-underline">
                          coding interviews guide
                        </Link>
                        . For the behavioral part of the process, the{" "}
                        <Link href="/behavioral-interview-questions" className="text-[rgb(255,55,1)] underline hover:no-underline">
                          behavioral interview questions article
                        </Link>{" "}
                        covers the most common questions with example answers.
                      </p>
                    );
                  }
                }
                return (
                  <p key={i} className="text-[17px] text-neutral-500 leading-relaxed">
                    {para}
                  </p>
                );
              })}
            </div>
          </section>

          {/* Phrase sections */}
          {phraseSets.map((set, sectionIndex) => (
            <section key={sectionIndex} id={SECTIONS_META[sectionIndex].id}>
              <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
                {set.titleEn}
              </h2>
              {lang === "es" && (
                <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                  {set.titleEs}
                </p>
              )}
              <div className="space-y-5 mt-6">
                {set.phrases.map((phrase, j) => (
                  <div key={j} className="border border-gray-100 rounded-2xl p-6">
                    <p className="text-[18px] font-bold text-[#1a1a1a] font-mono bg-neutral-50 rounded-lg px-4 py-3 mb-3">
                      &ldquo;{phrase.en}&rdquo;
                    </p>
                    <div className="flex gap-2 items-start">
                      <span className="text-[12px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] shrink-0 mt-0.5">
                        {C.labelNote}:
                      </span>
                      <p className="text-[15px] text-neutral-500 leading-relaxed">
                        {lang === "es" ? phrase.noteEs : phrase.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Live script section */}
          <section id="live-script">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.liveScriptTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.liveScriptEs}
              </p>
            )}
            <p className="text-[17px] text-neutral-500 leading-relaxed mt-4 mb-8">
              {C.liveScriptBody}
            </p>
            <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-6 space-y-4">
              {LIVE_SCRIPT.map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span
                    className={`text-[13px] font-bold uppercase tracking-wide shrink-0 pt-0.5 w-24 ${
                      line.speaker === "Interviewer"
                        ? "text-neutral-400"
                        : "text-[rgb(255,55,1)]"
                    }`}
                  >
                    {line.speaker === "Interviewer"
                      ? lang === "es" ? "Entrevistador" : "Interviewer"
                      : lang === "es" ? "Tú" : "You"}
                  </span>
                  <p className="text-[16px] text-neutral-700 leading-relaxed">{line.text}</p>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <span className="text-[13px] font-bold uppercase tracking-wide shrink-0 pt-0.5 w-24 text-[rgb(255,55,1)]">
                  {lang === "es" ? "Tú" : "You"}
                </span>
                <pre className="text-[14px] font-mono bg-neutral-800 text-green-400 rounded-lg px-4 py-3 overflow-x-auto leading-relaxed">
                  {CODE_EXAMPLE}
                </pre>
              </div>
            </div>
          </section>

          {/* Common mistakes */}
          <section id="common-mistakes">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.commonMistakesTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.commonMistakesEs}
              </p>
            )}
            <div className="space-y-5 mt-6">
              {C.mistakes.map((m, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="flex gap-2 items-start mb-3">
                    <span className="text-[12px] font-bold uppercase tracking-wide text-red-500 shrink-0 mt-0.5">
                      {C.mistakeLabelMistake}:
                    </span>
                    <p className="text-[15px] font-semibold text-neutral-700">{m.mistake}</p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className="text-[12px] font-bold uppercase tracking-wide text-emerald-600 shrink-0 mt-0.5">
                      {C.mistakeLabelCorrection}:
                    </span>
                    <p className="text-[15px] text-neutral-500 leading-relaxed">{m.correction}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Vocabulary table */}
          <section id="vocabulary">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.vocabTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.vocabEs}
              </p>
            )}
            <p className="text-[17px] text-neutral-500 leading-relaxed mt-4 mb-6">
              {C.vocabBody}
            </p>
            <div className="overflow-x-auto rounded-2xl border border-neutral-200">
              <table className="w-full text-[14px]">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="text-left px-5 py-3 font-semibold text-neutral-700">
                      {C.vocabTermCol}
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-neutral-700">
                      {C.vocabEsCol}
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-neutral-700">
                      {C.vocabExampleCol}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {VOCAB_TABLE.map((row, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-white" : "bg-neutral-50"}
                    >
                      <td className="px-5 py-3 font-mono font-semibold text-[#1a1a1a]">
                        {row.term}
                      </td>
                      <td className="px-5 py-3 text-neutral-500">{row.es}</td>
                      <td className="px-5 py-3 text-neutral-600 italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Related articles */}
          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">{C.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {C.related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                    {item.tag}
                  </p>
                  <p className="text-[15px] font-semibold text-neutral-900">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>

          <BlogCTA />
          <BlogAuthor />
        </div>
      </main>
      <Footer />
    </>
  );
}
