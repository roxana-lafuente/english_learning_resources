"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import GlosarioTermsSection from "@/components/blog/GlosarioTermsSection";
import PracticeLinksSection from "@/components/blog/PracticeLinksSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

// All code verbs, patterns, and examples are in English — they are the learning content.

type Verb = {
  verb: string;
  definition: string;
  example: string;
};

type Pattern = {
  pattern: string;
  when: string;
  example: string;
};

type Phrase = {
  phrase: string;
  when: string;
  example: string;
};

const VERBS: Verb[] = [
  {
    verb: "declare",
    definition: "To introduce a variable, constant, function, or class for the first time.",
    example: "We declare a constant at the top so the value is easy to change later.",
  },
  {
    verb: "initialize",
    definition: "To set an initial value for a variable, or to set up an object so it is ready to use.",
    example: "The constructor initializes the database connection and sets the default timeout.",
  },
  {
    verb: "call / invoke",
    definition: "To execute a function or method.",
    example: "This middleware is called on every request before it reaches the route handler.",
  },
  {
    verb: "pass",
    definition: "To provide a value as an argument to a function.",
    example: "We pass the user ID and the token as separate parameters so the function stays testable.",
  },
  {
    verb: "return",
    definition: "To send a value back from a function to the code that called it.",
    example: "If validation fails, the function returns early with an error object.",
  },
  {
    verb: "iterate / loop through",
    definition: "To go through a collection of items one by one.",
    example: "We iterate over the list of events and filter out anything older than 30 days.",
  },
  {
    verb: "check / validate",
    definition: "To verify that a condition is true or that a value meets certain requirements.",
    example: "Before inserting the record, we check whether a row with that email already exists.",
  },
  {
    verb: "handle",
    definition: "To deal with an event, error, or edge case explicitly in the code.",
    example: "This catch block handles the case where the external API is unreachable.",
  },
  {
    verb: "throw",
    definition: "To raise an exception, stopping normal execution and passing control to an error handler.",
    example: "We throw a custom exception here so the caller knows exactly what went wrong.",
  },
  {
    verb: "parse",
    definition: "To read and interpret structured data, such as JSON, XML, or a string, and convert it into a usable format.",
    example: "We parse the response body and map it to our internal User type.",
  },
  {
    verb: "instantiate",
    definition: "To create a new instance of a class.",
    example: "We instantiate a new HTTP client on startup and reuse it across requests.",
  },
  {
    verb: "extend / inherit from",
    definition: "To create a class that builds on top of another, inheriting its behavior.",
    example: "This class extends the base repository and adds pagination support.",
  },
  {
    verb: "implement",
    definition: "To provide the actual code for an interface, abstract class, or function signature.",
    example: "The PaymentService class implements the IPaymentProvider interface.",
  },
  {
    verb: "override",
    definition: "To replace a method from a parent class with a new version in a child class.",
    example: "We override the default serialize method to exclude the password field from the output.",
  },
  {
    verb: "expose",
    definition: "To make a function, variable, or endpoint available to other parts of the code or to the outside world.",
    example: "This module exposes a single function — everything else is kept private.",
  },
];

const PATTERNS: Pattern[] = [
  {
    pattern: "This [function / method / class] [verb] ...",
    when: "The most natural way to start any code explanation. Pick a verb from the list above.",
    example: "This function takes a list of user IDs and returns the ones with an active subscription.",
  },
  {
    pattern: "It takes [X] and returns [Y].",
    when: "Describing a function's inputs and outputs. Useful at the start of a walkthrough.",
    example: "It takes a raw JSON string and returns a validated user object, or null if parsing fails.",
  },
  {
    pattern: "First, ... Then, ... Finally, ...",
    when: "Walking through a sequence of steps in order.",
    example: "First, we validate the request body. Then, we check the database for duplicates. Finally, we insert the record and return the new ID.",
  },
  {
    pattern: "If [condition], [consequence].",
    when: "Explaining conditional logic or edge cases.",
    example: "If the token is expired, we redirect the user to the login page instead of returning a 401.",
  },
  {
    pattern: "The reason we [did X] is [because / so that] ...",
    when: "Explaining a design decision or a non-obvious choice in the code.",
    example: "The reason we cache the result here is so that repeated calls within the same request don't hit the database.",
  },
  {
    pattern: "This is where [X] happens.",
    when: "Pointing to a specific line or block during a live walkthrough or code review.",
    example: "This is where the token gets attached to the request headers before it's sent to the API.",
  },
  {
    pattern: "We use [X] here instead of [Y] because ...",
    when: "Explaining a technical trade-off or why an alternative was not chosen.",
    example: "We use a map here instead of a list because lookups need to be constant time.",
  },
  {
    pattern: "This could break if ...",
    when: "Flagging a risk, edge case, or assumption in the code.",
    example: "This could break if the API returns a null value for the user field — we should add a guard here.",
  },
];

const PHRASES: Phrase[] = [
  {
    phrase: "Let me walk you through this.",
    when: "Opening a code explanation, a screen share, or a demo.",
    example: "Let me walk you through how the authentication flow works from the moment the user submits the form.",
  },
  {
    phrase: "Starting from the top ...",
    when: "Beginning a top-to-bottom walkthrough of a file or function.",
    example: "Starting from the top: we import the dependencies, then we define the schema, then we export the handler.",
  },
  {
    phrase: "If you look at line [N] ...",
    when: "Directing attention to a specific part of the code.",
    example: "If you look at line 42, that's where we set the default timeout — it's currently 5 seconds.",
  },
  {
    phrase: "The happy path is ...",
    when: "Explaining what happens when everything works as expected, before covering error cases.",
    example: "The happy path is: request comes in, token is valid, data is fetched, response is returned. The error handling is further down.",
  },
  {
    phrase: "The tricky part here is ...",
    when: "Flagging a section of code that is complex, counterintuitive, or easy to get wrong.",
    example: "The tricky part here is the order of operations. The cleanup function runs before the callback, which is not obvious.",
  },
  {
    phrase: "I left a comment explaining ...",
    when: "Referring to inline comments in the code during a review or walkthrough.",
    example: "I left a comment explaining why we do the null check before the loop — the API can return undefined in some cases.",
  },
  {
    phrase: "Does this make sense so far?",
    when: "Pausing during an explanation to check understanding.",
    example: "So the middleware runs before every request and attaches the user object to the context. Does this make sense so far?",
  },
  {
    phrase: "Any questions about this part?",
    when: "Inviting questions after explaining a specific section.",
    example: "That covers the data layer. Any questions about this part before I move on to the API routes?",
  },
  {
    phrase: "I'll skip over [X] for now — the important thing is ...",
    when: "Keeping a walkthrough focused by deferring less relevant details.",
    example: "I'll skip over the error handling for now — the important thing is to understand the main data flow.",
  },
  {
    phrase: "This is a bit of a workaround because ...",
    when: "Acknowledging that the code is not ideal and explaining the constraint that led to it.",
    example: "This is a bit of a workaround because the third-party library doesn't support async callbacks in this version.",
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "How to Talk About Code in English",
    subtitle:
      "Whether you're doing a code review, pairing with a colleague, presenting a PR, or explaining a bug in a standup, you need specific language to describe what code does and why. This guide covers the verbs, patterns, and phrases that make code explanations clear and professional.",
    sections: [
      {
        id: "verbs",
        name: "Verbs for describing code",
        description:
          "These are the core verbs English-speaking developers use to describe what code does. Learning to use them precisely will make your explanations much clearer.",
      },
      {
        id: "patterns",
        name: "Sentence patterns",
        description:
          "Reusable templates you can adapt to explain almost any piece of code. The pattern is shown first — fill in the brackets to fit your situation.",
      },
      {
        id: "phrases",
        name: "Phrases for walkthroughs and reviews",
        description:
          "Ready-to-use phrases for live situations: presenting your code, reviewing someone else's, or explaining a decision in a meeting.",
      },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Use the pattern 'This function [verb] [object]' to explain any piece of code: 'This function validates the request body.'",
      "Key verbs: declare, initialize, call/invoke, pass, return, iterate, check/validate, handle, throw, parse.",
      "To ask for an explanation: 'Can you walk me through how this works?' or 'Can you explain the logic here?'",
      "To explain a workaround: 'This is a bit of a workaround because the third-party library does not support X.'",
      "In pair programming, prefer 'What if we tried X?' over 'Do it like this.' Invite collaboration.",
    ],
    labelWhen: "When to use it",
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Cómo hablar sobre código en inglés",
    subtitle:
      "Ya sea en una code review, haciendo pair programming, presentando un PR o explicando un bug en el standup, necesitas vocabulario específico para describir qué hace el código y por qué. Esta guía cubre los verbos, patrones y frases que hacen que las explicaciones de código sean claras y profesionales.",
    sections: [
      {
        id: "verbs",
        name: "Verbos para describir código",
        description:
          "Estos son los verbos clave que los developers de habla inglesa usan para describir qué hace el código. Aprender a usarlos con precisión hará que tus explicaciones sean mucho más claras.",
      },
      {
        id: "patterns",
        name: "Patrones de frases",
        description:
          "Plantillas reutilizables que puedes adaptar para explicar casi cualquier pieza de código. El patrón se muestra primero: rellena los corchetes según tu situación.",
      },
      {
        id: "phrases",
        name: "Frases para walkthroughs y reviews",
        description:
          "Frases listas para usar en situaciones reales: presentar tu código, revisar el de alguien más o explicar una decisión en una reunión.",
      },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Usa el patrón 'This function [verbo] [objeto]' para explicar cualquier código: 'This function validates the request body.'",
      "Verbos clave: declare, initialize, call/invoke, pass, return, iterate, check/validate, handle, throw, parse.",
      "Para pedir una explicación: 'Can you walk me through how this works?' o 'Can you explain the logic here?'",
      "Para explicar un workaround: 'This is a bit of a workaround because the third-party library does not support X.'",
      "En pair programming, prefiere 'What if we tried X?' sobre 'Do it like this.' Invita a la colaboración.",
    ],
    labelWhen: "Cuándo usarlo",
  },
} as const;

export default function TalkingAboutCodeContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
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
            <p className="text-[14px] text-neutral-500 mb-6">April 21, 2026</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {/* Section 1: Verbs */}
          <section id={C.sections[0].id}>
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-3">
              {C.sections[0].name}
            </h2>
            <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
              {C.sections[0].description}
            </p>
            <div className="space-y-4">
              {VERBS.map((item) => (
                <div key={item.verb} className="border border-gray-100 rounded-2xl p-6">
                  <p className="text-[18px] font-extrabold text-[#1a1a1a] italic mb-2">
                    to {item.verb}
                  </p>
                  <p className="text-[15px] text-neutral-700 mb-4">
                    {item.definition}
                  </p>
                  <p className="text-[15px] text-neutral-500 italic border-l-4 border-[rgb(255,55,1)] pl-4">
                    &ldquo;{item.example}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Sentence patterns */}
          <section id={C.sections[1].id}>
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-3">
              {C.sections[1].name}
            </h2>
            <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
              {C.sections[1].description}
            </p>
            <div className="space-y-4">
              {PATTERNS.map((item) => (
                <div key={item.pattern} className="border border-gray-100 rounded-2xl p-6">
                  <p className="text-[17px] font-extrabold text-[#1a1a1a] font-mono mb-3">
                    {item.pattern}
                  </p>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    {C.labelWhen}
                  </p>
                  <p className="text-[15px] text-neutral-700 mb-4">
                    {item.when}
                  </p>
                  <p className="text-[15px] text-neutral-500 italic border-l-4 border-[rgb(255,55,1)] pl-4">
                    &ldquo;{item.example}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </section>

          <GlosarioTermsSection slugs={["refactor", "bug", "function"]} />

          {/* Section 3: Walkthrough phrases */}
          <section id={C.sections[2].id}>
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-3">
              {C.sections[2].name}
            </h2>
            <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
              {C.sections[2].description}
            </p>
            <div className="space-y-4">
              {PHRASES.map((item) => (
                <div key={item.phrase} className="border border-gray-100 rounded-2xl p-6">
                  <p className="text-[18px] font-extrabold text-[#1a1a1a] italic mb-3">
                    &ldquo;{item.phrase}&rdquo;
                  </p>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    {C.labelWhen}
                  </p>
                  <p className="text-[15px] text-neutral-700 mb-4">
                    {item.when}
                  </p>
                  <p className="text-[15px] text-neutral-500 italic border-l-4 border-[rgb(255,55,1)] pl-4">
                    &ldquo;{item.example}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="rounded-2xl bg-neutral-800 border border-neutral-700 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16">
            <div className="flex-1">
              <p className="text-[15px] font-bold text-white mb-1">Put it into practice for free</p>
              <p className="text-[14px] text-neutral-400">Interactive exercises with real developer scenarios: code reviews, standups, and more. No account required.</p>
            </div>
            <Link href="/practice" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Start free practice →
            </Link>
          </div>

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/scrum" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Scrum Meetings in English</p>
              </Link>
              <Link href="/phrasal-verbs" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Phrasal Verbs for Developers</p>
              </Link>
              <Link href="/verb-tenses" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Grammar</p>
                <p className="text-[15px] font-semibold text-neutral-900">English Verb Tenses for Developers</p>
              </Link>
              <Link href="/expresiones-tecnicas-programacion-en-ingles" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Technical Expressions Developers Use Every Day in English</p>
              </Link>
            </div>
          </div>
          <PracticeLinksSection
            links={[
              { level: "A1", topicTitle: "Talking about Code", href: "/a1/talking-about-code/code-structure" },
              { level: "A2", topicTitle: "Talking about Code", href: "/a2/talking-about-code/modifying-code" },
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
