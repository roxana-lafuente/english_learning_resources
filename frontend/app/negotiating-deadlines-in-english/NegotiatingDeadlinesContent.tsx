"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type BeforeAfterItem = {
  before: string;
  after: string;
  note: string;
};

export const content = {
  en: {
    back: "← Back",
    eyebrow: "English for developers: deadlines and timelines",
    title: "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
    subtitle:
      "Deadlines are negotiable. Most developers do not know how to push back without sounding difficult. This guide gives you the exact phrases to use.",

    introBody:
      "Most developers think deadlines are final. So they say yes, work overtime, deliver late, or burn out. But the problem is not the deadline. It is not knowing how to negotiate it in English without sounding unprofessional or difficult.\n\nNegotiating a deadline is a professional skill. Managers do it. Product owners do it. Senior engineers do it all the time. The difference between a junior and a senior is often not the code. It is the communication.\n\nThis guide gives you the exact phrases you need to push back on unrealistic timelines, flag risks early, ask for more time, and negotiate scope. All in professional English.",

    sectionWhyTitle: "Always explain, never just say no",
    sectionWhySubtitle: "Siempre explica, nunca digas no sin más",
    sectionWhyBody:
      "There is a big difference between these two responses:\n\n\"I cannot do it by Friday.\" (sounds like a refusal)\n\n\"I can do it by Friday if we remove the API integration, or by next Wednesday with full scope.\" (sounds like a professional)\n\nThe key rule: always explain why and offer an alternative. An alternative can be a new date, reduced scope, or a reprioritization. Never say no without giving a path forward. That is what makes the difference between someone who sounds difficult and someone who sounds like a senior engineer.",

    sectionAskTitle: "How to ask for a deadline when none is given",
    sectionAskSubtitle: "Cómo pedir un plazo cuando no hay ninguno",
    sectionAskBody:
      "Sometimes there is no deadline and you need to set one. This is just as important as pushing back. Here are the phrases to use:",
    askPhrases: [
      "When do you need this by?",
      "What is the target date for this?",
      "Is there a hard deadline, or is this flexible?",
      "What is driving the timeline on this?",
      "Is this blocking anything else I should know about?",
    ],

    sectionFlagTitle: "How to flag a risk early (before it becomes a crisis)",
    sectionFlagSubtitle: "Cómo avisar de un riesgo a tiempo",
    sectionFlagBody:
      "The best time to negotiate a deadline is before you miss it, not after. Flagging early shows professionalism. It gives your manager time to adjust. It builds trust.\n\nHere is the difference between a developer who says nothing and one who flags early:",
    flagPhrases: [
      "I wanted to flag a risk on the timeline for X.",
      "I am on track for the deadline, but I have a dependency on Y that could delay things.",
      "I think we are at risk of missing Friday if we do not resolve the blocker on Z.",
      "I wanted to loop you in early so we can adjust if needed.",
      "I do not want to come to you at the last minute, so I am flagging this now.",
    ],
    flagBeforeAfter: [
      {
        before: "Developer says nothing. On Friday: \"I'm not done yet.\"",
        after: "On Tuesday: \"I wanted to flag a risk. I have a dependency on the auth service that could delay things. I think we are at risk of missing Friday. Can we talk?\"",
        note: "Flagging on Tuesday gives your manager options. Flagging on Friday gives them a crisis.",
      },
    ],

    sectionPushbackTitle: "How to push back on an unrealistic deadline",
    sectionPushbackSubtitle: "Cómo rechazar un plazo poco realista",
    sectionPushbackBody:
      "This is the most important section. Pushing back on a deadline is not insubordination. It is professional communication. Here are the phrases:",
    pushbackPhrases: [
      "I want to make sure I deliver quality work. To do that by Friday, I would need to cut scope. Is that acceptable?",
      "I can commit to X by Friday, but Y would need to move to next sprint.",
      "With my current workload, I cannot hit that date without dropping something else. Can we talk about priorities?",
      "That timeline is tight. I can do it, but I want to flag the risk that it may not be fully tested.",
      "I want to be realistic with you rather than commit to something I cannot deliver.",
      "To hit Friday, I would need to reduce the scope. What is the minimum we need for the release?",
    ],

    sectionMoreTimeTitle: "How to ask for more time professionally",
    sectionMoreTimeSubtitle: "Cómo pedir más tiempo de forma profesional",
    sectionMoreTimeBody:
      "When you know you need more time, say it clearly and early. The pattern is: acknowledge, give a reason, propose a new date, and check in.\n\nHere are the phrases:",
    moreTimePhrases: [
      "I underestimated the complexity of this. I need two more days to do it properly.",
      "I hit an unexpected blocker with X. Can we move the deadline to Thursday?",
      "I want to deliver this right. Can I have until end of week?",
      "I made less progress than expected this week. I can have it ready by Monday. Is that okay?",
      "I need a bit more time on this. I can have it done by Wednesday. Does that work?",
    ],
    moreTimePattern: [
      { step: "Acknowledge", example: "\"I made less progress than expected this week.\"" },
      { step: "Give a reason", example: "\"I hit an unexpected blocker with the database migration.\"" },
      { step: "Propose a new date", example: "\"I can have it ready by Monday.\"" },
      { step: "Check in", example: "\"Is that okay?\" or \"Does that work for you?\"" },
    ],

    sectionDelayTitle: "How to explain a delay after it happens",
    sectionDelaySubtitle: "Cómo explicar un retraso cuando ya ocurrió",
    sectionDelayBody:
      "Sometimes you miss a deadline or you are about to miss it. How you communicate this matters a lot. The pattern: acknowledge, explain briefly, give a new date. Do not over-apologize. Do not make excuses. Just be clear and give a path forward.\n\nHere are the phrases:",
    delayPhrases: [
      "I owe you an update on X. I am running behind because of Y. I expect to have it done by Z.",
      "I should have flagged this sooner. The blocker on Y took longer than expected. I can deliver by Z.",
      "This took longer than I estimated. Here is where I am and when I can have it done.",
      "I am behind on X. I expect to finish by Thursday. I will keep you updated if anything changes.",
    ],
    delayBeforeAfter: [
      {
        before: "\"Sorry, sorry, I am so sorry, I know this is terrible, I really tried but...\"",
        after: "\"I owe you an update. I am behind on the payment feature because of an unexpected issue with the API. I expect to have it done by Thursday. I will keep you posted.\"",
        note: "Be clear and factual. Over-apologizing undermines your credibility. A new date and a brief reason is enough.",
      },
    ],

    sectionScopeTitle: "How to negotiate scope instead of time",
    sectionScopeSubtitle: "Cómo negociar el alcance en lugar del plazo",
    sectionScopeBody:
      "Sometimes the deadline is truly fixed. In that case, negotiate what you deliver, not when. This is called scope negotiation and it is a critical skill for senior engineers.\n\nHere are the phrases:",
    scopePhrases: [
      "We can hit Friday, but it will be the core feature only. The edge cases would come in the next sprint. Is that okay?",
      "I can deliver the MVP by Friday. The full version would need one more week.",
      "To hit the deadline, I would need to drop the unit tests. I can add them next sprint. Does that work for you?",
      "We can ship on time if we descope X. That would be a separate story in the next sprint.",
      "The critical path for the deadline is A and B. C and D can follow in the next release.",
    ],

    sectionAvoidTitle: "Phrases to avoid",
    sectionAvoidSubtitle: "Frases que debes evitar",
    sectionAvoidBody:
      "Some phrases sound neutral but actually hurt your professional image. Here is what to avoid and what to say instead:",
    avoidItems: [
      {
        before: "\"I will try.\"",
        after: "\"I will have it done by X.\" or \"I cannot commit to that date — here is what I can do instead.\"",
        note: "\"Try\" sounds uncertain. Give a concrete commitment or a concrete alternative.",
      },
      {
        before: "\"It is not my fault.\"",
        after: "\"The delay was caused by X. Here is the new timeline.\"",
        note: "Blame does not help anyone. Explain the cause factually and focus on the solution.",
      },
      {
        before: "\"That is impossible.\"",
        after: "\"That timeline does not work for me. Here is what does.\"",
        note: "\"Impossible\" sounds dramatic. Stay calm and professional. Offer an alternative.",
      },
      {
        before: "\"I am too busy.\"",
        after: "\"I have a conflict with X. Can we adjust the priority or the timeline?\"",
        note: "Everyone is busy. Name the specific conflict and propose a solution.",
      },
      {
        before: "\"Maybe.\"",
        after: "\"I need to check my workload. Can I get back to you by end of day?\"",
        note: "\"Maybe\" is not an answer. Give a concrete response or ask for time to give one.",
      },
    ] as BeforeAfterItem[],

    sectionVocabTitle: "Quick reference: phrases by situation",
    sectionVocabSubtitle: "Referencia rápida: frases por situación",
    vocabTable: [
      { situation: "Asking for a deadline", phrase: "When do you need this by?" },
      { situation: "Flagging a risk early", phrase: "I wanted to flag a risk on the timeline for X." },
      { situation: "Pushing back on a deadline", phrase: "I want to be realistic with you rather than commit to something I cannot deliver." },
      { situation: "Asking for more time", phrase: "I hit an unexpected blocker. Can we move the deadline to Thursday?" },
      { situation: "Explaining a delay", phrase: "I owe you an update. I am running behind because of X. I expect to finish by Y." },
      { situation: "Negotiating scope", phrase: "We can hit Friday with the core feature only. Edge cases would come next sprint." },
      { situation: "When workload is the issue", phrase: "With my current workload, I cannot hit that date. Can we talk about priorities?" },
    ],
    labelSituation: "Situation",
    labelPhrase: "Phrase",
    labelStep: "Step",
    labelExample: "Example",

    labelBefore: "Instead of",
    labelAfter: "Say",
    labelNote: "Why it works",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Never say no without offering an alternative: a new date, reduced scope, or a reprioritization.",
      "The key rule: always explain why you cannot meet the deadline and give a concrete path forward.",
      "\"I can do it by Friday if we remove the API integration, or by Wednesday with full scope\" sounds senior. \"I cannot do it\" sounds junior.",
      "Flag risks early, before the deadline: the earlier you raise it, the more options everyone has.",
      "Asking for more time is a professional skill: managers, product owners, and senior engineers do it regularly.",
    ],
    seeAlsoTitle: "Related Articles",
    seeAlsoLinks: [
      { href: "/one-on-one-en-ingles", label: "How to Talk to Your Manager in English in 1-on-1s" },
      { href: "/standup-phrases", label: "50 English Phrases for Your Daily Standup" },
      { href: "/ingles-para-programadores", label: "English for Programmers: The Complete Guide" },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés para developers: plazos y timelines",
    title: "Cómo Negociar Plazos en Inglés: Frases y Estrategias para Developers",
    subtitle:
      "Los plazos son negociables. La mayoría de los developers no sabe cómo negociarlos sin parecer difícil. Esta guía te da las frases exactas para hacerlo.",

    introBody:
      "La mayoría de los developers cree que los plazos son definitivos. Así que dicen que sí, trabajan horas extras, entregan tarde o se queman. Pero el problema no es el plazo. Es no saber cómo negociarlo en inglés sin parecer poco profesional o conflictivo.\n\nNegociar un plazo es una habilidad profesional. Los managers lo hacen. Los product owners lo hacen. Los ingenieros senior lo hacen todo el tiempo. La diferencia entre un junior y un senior a menudo no está en el código. Está en la comunicación.\n\nEsta guía te da las frases exactas que necesitas para rechazar plazos poco realistas, avisar riesgos a tiempo, pedir más tiempo y negociar el alcance. Todo en inglés profesional.",

    sectionWhyTitle: "Always explain, never just say no",
    sectionWhySubtitle: "Siempre explica, nunca digas no sin más",
    sectionWhyBody:
      "Hay una gran diferencia entre estas dos respuestas:\n\n\"I cannot do it by Friday.\" (suena a rechazo)\n\n\"I can do it by Friday if we remove the API integration, or by next Wednesday with full scope.\" (suena a profesional)\n\nLa regla clave: siempre explica por qué y ofrece una alternativa. Una alternativa puede ser una nueva fecha, un alcance reducido o una repriorización. Nunca digas no sin dar un camino hacia adelante. Eso es lo que marca la diferencia entre alguien que parece difícil y alguien que parece un ingeniero senior.",

    sectionAskTitle: "How to ask for a deadline when none is given",
    sectionAskSubtitle: "Cómo pedir un plazo cuando no hay ninguno",
    sectionAskBody:
      "A veces no hay plazo y necesitas establecer uno. Esto es igual de importante que negociar. Estas son las frases para usar:",
    askPhrases: [
      "When do you need this by?",
      "What is the target date for this?",
      "Is there a hard deadline, or is this flexible?",
      "What is driving the timeline on this?",
      "Is this blocking anything else I should know about?",
    ],

    sectionFlagTitle: "How to flag a risk early (before it becomes a crisis)",
    sectionFlagSubtitle: "Cómo avisar de un riesgo a tiempo",
    sectionFlagBody:
      "El mejor momento para negociar un plazo es antes de incumplirlo, no después. Avisar a tiempo muestra profesionalismo. Le da tiempo a tu manager para ajustar. Genera confianza.\n\nEsta es la diferencia entre un developer que no dice nada y uno que avisa a tiempo:",
    flagPhrases: [
      "I wanted to flag a risk on the timeline for X.",
      "I am on track for the deadline, but I have a dependency on Y that could delay things.",
      "I think we are at risk of missing Friday if we do not resolve the blocker on Z.",
      "I wanted to loop you in early so we can adjust if needed.",
      "I do not want to come to you at the last minute, so I am flagging this now.",
    ],
    flagBeforeAfter: [
      {
        before: "Developer says nothing. On Friday: \"I'm not done yet.\"",
        after: "On Tuesday: \"I wanted to flag a risk. I have a dependency on the auth service that could delay things. I think we are at risk of missing Friday. Can we talk?\"",
        note: "Avisar el martes le da opciones a tu manager. Avisar el viernes le da una crisis.",
      },
    ],

    sectionPushbackTitle: "How to push back on an unrealistic deadline",
    sectionPushbackSubtitle: "Cómo rechazar un plazo poco realista",
    sectionPushbackBody:
      "Esta es la sección más importante. Rechazar un plazo no es insubordinación. Es comunicación profesional. Estas son las frases:",
    pushbackPhrases: [
      "I want to make sure I deliver quality work. To do that by Friday, I would need to cut scope. Is that acceptable?",
      "I can commit to X by Friday, but Y would need to move to next sprint.",
      "With my current workload, I cannot hit that date without dropping something else. Can we talk about priorities?",
      "That timeline is tight. I can do it, but I want to flag the risk that it may not be fully tested.",
      "I want to be realistic with you rather than commit to something I cannot deliver.",
      "To hit Friday, I would need to reduce the scope. What is the minimum we need for the release?",
    ],

    sectionMoreTimeTitle: "How to ask for more time professionally",
    sectionMoreTimeSubtitle: "Cómo pedir más tiempo de forma profesional",
    sectionMoreTimeBody:
      "Cuando sabes que necesitas más tiempo, dilo con claridad y a tiempo. El patrón es: reconoce, da una razón, propone una nueva fecha y confirma.\n\nEstas son las frases:",
    moreTimePhrases: [
      "I underestimated the complexity of this. I need two more days to do it properly.",
      "I hit an unexpected blocker with X. Can we move the deadline to Thursday?",
      "I want to deliver this right. Can I have until end of week?",
      "I made less progress than expected this week. I can have it ready by Monday. Is that okay?",
      "I need a bit more time on this. I can have it done by Wednesday. Does that work?",
    ],
    moreTimePattern: [
      { step: "Reconoce", example: "\"I made less progress than expected this week.\"" },
      { step: "Da una razón", example: "\"I hit an unexpected blocker with the database migration.\"" },
      { step: "Propone una nueva fecha", example: "\"I can have it ready by Monday.\"" },
      { step: "Confirma", example: "\"Is that okay?\" o \"Does that work for you?\"" },
    ],

    sectionDelayTitle: "How to explain a delay after it happens",
    sectionDelaySubtitle: "Cómo explicar un retraso cuando ya ocurrió",
    sectionDelayBody:
      "A veces incumples un plazo o estás a punto de incumplirlo. Cómo lo comunicas importa mucho. El patrón: reconoce, explica brevemente, da una nueva fecha. No te disculpes en exceso. No pongas excusas. Solo sé claro y da un camino hacia adelante.\n\nEstas son las frases:",
    delayPhrases: [
      "I owe you an update on X. I am running behind because of Y. I expect to have it done by Z.",
      "I should have flagged this sooner. The blocker on Y took longer than expected. I can deliver by Z.",
      "This took longer than I estimated. Here is where I am and when I can have it done.",
      "I am behind on X. I expect to finish by Thursday. I will keep you updated if anything changes.",
    ],
    delayBeforeAfter: [
      {
        before: "\"Sorry, sorry, I am so sorry, I know this is terrible, I really tried but...\"",
        after: "\"I owe you an update. I am behind on the payment feature because of an unexpected issue with the API. I expect to have it done by Thursday. I will keep you posted.\"",
        note: "Sé claro y objetivo. Disculparse en exceso mina tu credibilidad. Una nueva fecha y una razón breve es suficiente.",
      },
    ],

    sectionScopeTitle: "How to negotiate scope instead of time",
    sectionScopeSubtitle: "Cómo negociar el alcance en lugar del plazo",
    sectionScopeBody:
      "A veces el plazo es realmente inamovible. En ese caso, negocia qué entregas, no cuándo. Esto se llama negociación de alcance y es una habilidad crítica para los ingenieros senior.\n\nEstas son las frases:",
    scopePhrases: [
      "We can hit Friday, but it will be the core feature only. The edge cases would come in the next sprint. Is that okay?",
      "I can deliver the MVP by Friday. The full version would need one more week.",
      "To hit the deadline, I would need to drop the unit tests. I can add them next sprint. Does that work for you?",
      "We can ship on time if we descope X. That would be a separate story in the next sprint.",
      "The critical path for the deadline is A and B. C and D can follow in the next release.",
    ],

    sectionAvoidTitle: "Phrases to avoid",
    sectionAvoidSubtitle: "Frases que debes evitar",
    sectionAvoidBody:
      "Algunas frases parecen neutras pero en realidad dañan tu imagen profesional. Esto es lo que debes evitar y qué decir en su lugar:",
    avoidItems: [
      {
        before: "\"I will try.\"",
        after: "\"I will have it done by X.\" o \"I cannot commit to that date — here is what I can do instead.\"",
        note: "\"Try\" suena a incertidumbre. Da un compromiso concreto o una alternativa concreta.",
      },
      {
        before: "\"It is not my fault.\"",
        after: "\"The delay was caused by X. Here is the new timeline.\"",
        note: "Culpar no ayuda a nadie. Explica la causa de forma objetiva y enfócate en la solución.",
      },
      {
        before: "\"That is impossible.\"",
        after: "\"That timeline does not work for me. Here is what does.\"",
        note: "\"Impossible\" suena dramático. Mantén la calma y el profesionalismo. Ofrece una alternativa.",
      },
      {
        before: "\"I am too busy.\"",
        after: "\"I have a conflict with X. Can we adjust the priority or the timeline?\"",
        note: "Todo el mundo está ocupado. Nombra el conflicto específico y propón una solución.",
      },
      {
        before: "\"Maybe.\"",
        after: "\"I need to check my workload. Can I get back to you by end of day?\"",
        note: "\"Maybe\" no es una respuesta. Da una respuesta concreta o pide tiempo para darla.",
      },
    ] as BeforeAfterItem[],

    sectionVocabTitle: "Quick reference: phrases by situation",
    sectionVocabSubtitle: "Referencia rápida: frases por situación",
    vocabTable: [
      { situation: "Pedir un plazo", phrase: "When do you need this by?" },
      { situation: "Avisar un riesgo a tiempo", phrase: "I wanted to flag a risk on the timeline for X." },
      { situation: "Rechazar un plazo", phrase: "I want to be realistic with you rather than commit to something I cannot deliver." },
      { situation: "Pedir más tiempo", phrase: "I hit an unexpected blocker. Can we move the deadline to Thursday?" },
      { situation: "Explicar un retraso", phrase: "I owe you an update. I am running behind because of X. I expect to finish by Y." },
      { situation: "Negociar el alcance", phrase: "We can hit Friday with the core feature only. Edge cases would come next sprint." },
      { situation: "Cuando hay demasiado trabajo", phrase: "With my current workload, I cannot hit that date. Can we talk about priorities?" },
    ],
    labelSituation: "Situación",
    labelPhrase: "Frase",
    labelStep: "Paso",
    labelExample: "Ejemplo",

    labelBefore: "En lugar de",
    labelAfter: "Di",
    labelNote: "Por qué funciona",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Nunca digas que no sin ofrecer una alternativa: una nueva fecha, un alcance reducido o una repriorización.",
      "La regla clave: siempre explica por qué no puedes cumplir el plazo y da un camino concreto hacia adelante.",
      "'I can do it by Friday if we remove the API integration, or by Wednesday with full scope' suena a senior. 'I cannot do it' suena a junior.",
      "Avisa los riesgos pronto, antes del plazo: cuanto antes lo plantees, más opciones tienen todos.",
      "Pedir más tiempo es una habilidad profesional: los managers, los product owners y los ingenieros senior lo hacen regularmente.",
    ],
    seeAlsoTitle: "Artículos relacionados",
    seeAlsoLinks: [
      { href: "/one-on-one-en-ingles", label: "Cómo hablar con tu manager en inglés en las 1-1" },
      { href: "/standup-phrases", label: "50 frases en inglés para tu daily standup" },
      { href: "/ingles-para-programadores", label: "Inglés para Programadores: La Guía Completa" },
    ],
  },
};

function PhraseList({ phrases }: { phrases: string[] }) {
  return (
    <ul className="space-y-2">
      {phrases.map((phrase, i) => (
        <li
          key={i}
          className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100"
        >
          &quot;{phrase}&quot;
        </li>
      ))}
    </ul>
  );
}

function PhrasesBox({ label, phrases }: { label: string; phrases: string[] }) {
  return (
    <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
        {label}
      </p>
      <PhraseList phrases={phrases} />
    </div>
  );
}

function BeforeAfterCard({
  item,
  labelBefore,
  labelAfter,
  labelNote,
}: {
  item: BeforeAfterItem;
  labelBefore: string;
  labelAfter: string;
  labelNote: string;
}) {
  return (
    <div className="border border-gray-100 rounded-2xl p-6">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
          {labelBefore}
        </p>
        <p className="text-gray-700 font-mono text-sm bg-red-50 rounded-lg px-4 py-3">
          &quot;{item.before}&quot;
        </p>
      </div>
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
          {labelAfter}
        </p>
        <p className="text-gray-700 font-mono text-sm bg-green-50 rounded-lg px-4 py-3">
          &quot;{item.after}&quot;
        </p>
      </div>
      <p className="text-sm text-gray-500 italic">
        <span className="font-semibold not-italic">{labelNote}:</span> {item.note}
      </p>
    </div>
  );
}

export default function NegotiatingDeadlinesContent() {
  const { lang } = useLang();
  const C = content[lang];
  const usefulPhrases = lang === "en" ? "Useful phrases" : "Frases útiles";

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
          <p className="text-xl text-gray-500 leading-relaxed mb-8">{C.subtitle}</p>

          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-10">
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
          <section className="mb-16">
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Section 1: Always explain */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionWhyTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionWhySubtitle}</p>
            {C.sectionWhyBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Section 2: Ask for a deadline */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionAskTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionAskSubtitle}</p>
            {C.sectionAskBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.askPhrases} />
          </section>

          {/* Section 3: Flag early */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionFlagTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionFlagSubtitle}</p>
            {C.sectionFlagBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.flagPhrases} />
            <div className="space-y-6">
              {C.flagBeforeAfter.map((item, i) => (
                <BeforeAfterCard
                  key={i}
                  item={item}
                  labelBefore={C.labelBefore}
                  labelAfter={C.labelAfter}
                  labelNote={C.labelNote}
                />
              ))}
            </div>
          </section>

          {/* Section 4: Push back */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionPushbackTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionPushbackSubtitle}</p>
            {C.sectionPushbackBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.pushbackPhrases} />
          </section>

          {/* Section 5: Ask for more time */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionMoreTimeTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionMoreTimeSubtitle}</p>
            {C.sectionMoreTimeBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.moreTimePhrases} />

            <div className="border border-gray-100 rounded-2xl p-6 mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-4">
                {lang === "en" ? "The pattern" : "El patrón"}
              </p>
              <div className="space-y-3">
                {C.moreTimePattern.map((row, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[rgb(255,55,1)] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{row.step}</p>
                      <p className="font-mono text-sm text-gray-600">{row.example}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 6: Explain a delay */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionDelayTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionDelaySubtitle}</p>
            {C.sectionDelayBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.delayPhrases} />
            <div className="space-y-6">
              {C.delayBeforeAfter.map((item, i) => (
                <BeforeAfterCard
                  key={i}
                  item={item}
                  labelBefore={C.labelBefore}
                  labelAfter={C.labelAfter}
                  labelNote={C.labelNote}
                />
              ))}
            </div>
          </section>

          {/* Section 7: Negotiate scope */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionScopeTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionScopeSubtitle}</p>
            {C.sectionScopeBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <PhrasesBox label={usefulPhrases} phrases={C.scopePhrases} />
          </section>

          {/* Section 8: Phrases to avoid */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionAvoidTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionAvoidSubtitle}</p>
            {C.sectionAvoidBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6">
              {C.avoidItems.map((item, i) => (
                <BeforeAfterCard
                  key={i}
                  item={item}
                  labelBefore={C.labelBefore}
                  labelAfter={C.labelAfter}
                  labelNote={C.labelNote}
                />
              ))}
            </div>
          </section>

          {/* Section 9: Quick reference table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionVocabTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionVocabSubtitle}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.labelSituation}
                    </th>
                    <th className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.labelPhrase}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.vocabTable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-semibold text-gray-700 whitespace-nowrap">
                        {row.situation}
                      </td>
                      <td className="py-3 px-4 font-mono text-gray-600">{row.phrase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Related articles */}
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
