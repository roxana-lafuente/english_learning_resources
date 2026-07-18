"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import GlosarioTermsSection from "@/components/blog/GlosarioTermsSection";
import PracticeLinksSection from "@/components/blog/PracticeLinksSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type PhraseGroup = {
  situation: string;
  phrases: string[];
};

type ChecklistItem = string;

export const content = {
  en: {
    back: "← Back",
    eyebrow: "English for developers: 1-on-1 meetings",
    title: "How to Talk to Your Manager in English in 1-on-1s",
    subtitle:
      "The language you need to give updates, ask for feedback, raise problems, and grow your career in English.",

    introBody:
      "The 1-on-1 is one of the most powerful meetings in your career. Yet most developers walk in, say \"everything is fine,\" and walk out. That is a missed opportunity every single week.\n\nIn international companies, this meeting happens in English. And what you say, and how you say it, can directly affect whether you get promoted, whether your manager knows what you need, and whether you are seen as a senior developer or just someone who ships tickets.\n\nThis guide gives you the phrases and the mindset to make the most of every 1-on-1.",

    sectionWhatTitle: "What is a 1-on-1 (and why it matters for your career)",
    sectionWhatSubtitle: "Qué es una 1-1 y por qué importa para tu carrera",
    sectionWhatBody:
      "A 1-on-1 (also written one-on-one or 1:1) is a recurring private meeting between you and your direct manager. It is usually 30 to 60 minutes, weekly or biweekly.\n\nUnlike the standup or sprint review, this meeting is not about reporting to the team. It is your meeting. Your manager is there to support you, unblock you, and help you grow. Use it to build trust, get visibility, and advance faster than developers who stay quiet.\n\nIf your manager starts the meeting by asking how things are going, do not just say \"fine.\" That is where most developers lose the opportunity.",

    sectionStatusTitle: "How to give a status update (without just listing tasks)",
    sectionStatusSubtitle: "Cómo dar un update sin solo listar tareas",
    sectionStatusBody:
      "Most developers describe what they did. Good developers connect their work to impact. There is a big difference between \"I worked on the payment service\" and \"I finished the payment service refactor, and it reduced the error rate by 30%.\"\n\nThe second version tells your manager something useful. It shows you understand why your work matters. Here are phrases that help you give a strong status update:",
    statusPhrases: [
      "This week I focused on ____.",
      "I shipped the ____ feature. It is now in production.",
      "I completed the ____ and it improved ____ by ____.",
      "I am making progress on ____, I expect to finish by ____.",
      "I spent most of the week on ____, which is part of the larger ____ initiative.",
      "I closed ____ tickets this sprint, including ____.",
    ],
    statusBeforeAfter: [
      {
        before: "I worked on the payment service.",
        after: "I finished the payment service refactor. It reduced the error rate by 30%.",
        note: "Connect your work to a result. Even a rough number is better than none.",
      },
      {
        before: "I did some code reviews.",
        after: "I reviewed three PRs this week. One had a security issue I flagged before it reached staging.",
        note: "Be specific. Specificity signals awareness and ownership.",
      },
    ],
    labelBefore: "Instead of",
    labelAfter: "Say",
    labelNote: "Why it works",

    sectionFeedbackTitle: "How to ask for feedback",
    sectionFeedbackSubtitle: "Cómo pedir feedback",
    sectionFeedbackBody:
      "Most developers wait for feedback to come to them. Asking for it proactively signals that you are growth-minded and confident. It also gives your manager something concrete to respond to, which leads to better conversations.\n\nHere are phrases you can use:",
    feedbackPhrases: [
      "I would love your feedback on how I handled ____.",
      "Is there anything I could have done differently?",
      "What is one thing I could improve this quarter?",
      "How am I doing on ____ compared to your expectations?",
      "I want to get to the next level. What do you think I should focus on?",
      "Is there anything I should start doing, stop doing, or do more of?",
    ],

    sectionBlockersTitle: "How to talk about blockers and problems (without complaining)",
    sectionBlockersSubtitle: "Cómo hablar de bloqueos sin quejarse",
    sectionBlockersBody:
      "There is a big difference between complaining and reporting a problem professionally. The key is to always come with the problem and a proposed solution or plan. When you bring a problem without any proposed solution, it can sound like you are offloading responsibility. When you bring a problem with a plan, it sounds like you are managing it.\n\nHere are the phrases and the before/after comparison:",
    blockersPhrases: [
      "I have been running into a blocker with ____ and I wanted to flag it.",
      "I have a proposed solution and I wanted to get your thoughts before moving forward.",
      "This is slowing the team down. I think we could fix it by ____.",
      "I do not want this to become a bigger issue. Can you help me escalate it?",
      "I need your input on ____. I have two options and I am not sure which to take.",
    ],
    blockersBeforeAfter: [
      {
        before: "The design team never gives us the specs on time.",
        after: "We have been blocked a few times waiting for design specs. I was thinking we could try a weekly sync. Would you be open to helping us set that up?",
        note: "Raise the problem with a concrete proposal. Avoid naming individuals as the cause.",
      },
      {
        before: "I cannot move forward with this ticket.",
        after: "I am blocked on the authentication ticket because I need access to the staging environment. Can you help me get that unblocked?",
        note: "Say what you need specifically. Give your manager something actionable to do.",
      },
    ],

    sectionAskTitle: "How to ask for what you want",
    sectionAskSubtitle: "Cómo pedir lo que quieres",
    sectionAskBody:
      "This is the section most developers avoid. But if you never ask, you rarely get. Asking for a promotion, a raise, or new responsibilities is a professional skill, not a sign of entitlement. The key is to connect your request to your contributions.\n\nHere are phrases for each situation:",
    askGroups: [
      {
        situation: "Asking for a promotion",
        phrases: [
          "I have been taking on more responsibilities lately, including ____ and ____. I would like to talk about what it would take to move to the next level.",
          "I feel like my work this quarter has been at the ____ level. Can we talk about a formal path to that title?",
        ],
      },
      {
        situation: "Asking for a raise",
        phrases: [
          "I have been here for ____ and I feel my contribution has grown significantly. I would like to revisit my compensation.",
          "I have taken on several responsibilities beyond my original scope. I would like to discuss whether my salary reflects that.",
        ],
      },
      {
        situation: "Asking for new responsibilities",
        phrases: [
          "I am interested in taking on more ownership of ____. Would that be possible?",
          "Are there any upcoming projects where I could take more of a lead role?",
        ],
      },
      {
        situation: "Asking for support or resources",
        phrases: [
          "I would like to attend ____ conference or course. It would help me with ____.",
          "I could move faster on ____ if I had access to ____. Is that something we could arrange?",
        ],
      },
    ] as PhraseGroup[],

    sectionGoalsTitle: "How to talk about your career goals",
    sectionGoalsSubtitle: "Cómo hablar de tus metas profesionales",
    sectionGoalsBody:
      "Your manager cannot help you grow if they do not know where you want to go. Many developers assume their manager already knows what they want. Most of the time, they do not. You need to say it out loud.\n\nHere are phrases to start that conversation:",
    goalsPhrases: [
      "My goal for this year is to ____.",
      "In the next six months, I want to develop my skills in ____.",
      "I am interested in moving toward a ____ role eventually.",
      "I want to be more involved in technical decisions. How can I get there?",
      "Long term, I see myself as a ____. What steps would you recommend?",
      "I would like to become more visible outside the team. Are there opportunities for that?",
    ],

    sectionAvoidTitle: "What NOT to say in a 1-on-1",
    sectionAvoidSubtitle: "Qué NO decir en una 1-1",
    sectionAvoidBody:
      "Some phrases sound innocent but hurt your image. Here are the most common mistakes developers make and what to say instead:",
    avoidItems: [
      {
        before: "Everything is fine.",
        after: "Things are going well. I shipped ____ this week. I am currently focused on ____.",
        note: "\"Fine\" tells your manager nothing. Specifics show that you are on top of your work.",
      },
      {
        before: "I don't know.",
        after: "I am not sure, but I will find out and get back to you by ____.",
        note: "It is fine not to know. What matters is that you have a plan to find out.",
      },
      {
        before: "[Teammate's name] never does their work on time.",
        after: "The team has had some challenges with delivery timelines. I think a clearer process for handoffs could help.",
        note: "Raise team problems, not personal ones. Your manager does not want to mediate conflicts, they want to solve systemic issues.",
      },
      {
        before: "I have nothing to talk about.",
        after: "(Prepare at least one update and one question before the meeting.)",
        note: "Not preparing signals disengagement. Even one update and one question is enough.",
      },
    ],

    sectionPrepTitle: "How to prepare for your 1-on-1",
    sectionPrepSubtitle: "Cómo prepararte para tu 1-1",
    sectionPrepBody:
      "Great 1-on-1s are not improvised. Spending three minutes before the meeting will make a visible difference. Here is a simple checklist:",
    prepItems: [
      "What did I accomplish this week that I want my manager to know about?",
      "Is there anything blocking me that I need help with?",
      "What feedback do I want to ask for?",
      "Is there anything I want to ask for (an opportunity, support, clarity on priorities)?",
      "Is there anything happening on the team that my manager should know about?",
    ] as ChecklistItem[],

    sectionSummaryTitle: "Quick reference: phrases by situation",
    sectionSummarySubtitle: "Referencia rápida: frases por situación",
    summaryTable: [
      { situation: "Status update", phrase: "I shipped ____ and it improved ____ by ____." },
      { situation: "Making progress", phrase: "I am making progress on ____. I expect to finish by ____." },
      { situation: "Asking for feedback", phrase: "I would love your feedback on how I handled ____." },
      { situation: "Reporting a blocker", phrase: "I have been running into a blocker with ____ and I wanted to flag it." },
      { situation: "Proposing a solution", phrase: "I have a proposed solution and I wanted to get your thoughts." },
      { situation: "Asking for promotion", phrase: "I would like to talk about what it would take to move to the next level." },
      { situation: "Asking for a raise", phrase: "I would like to revisit my compensation." },
      { situation: "Sharing career goals", phrase: "In the next six months, I want to develop my skills in ____." },
      { situation: "When you do not know", phrase: "I am not sure, but I will find out and get back to you by ____." },
    ],
    labelSituation: "Situation",
    labelPhrase: "Phrase",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "The 1-on-1 is the most career-impactful meeting of the week: what you say directly affects promotions, feedback, and visibility.",
      "Most developers say 'everything is fine' in 1-on-1s and miss a weekly opportunity to advocate for themselves.",
      "Use the 1-on-1 to share updates, ask for feedback, raise blockers, and discuss your growth goals explicitly.",
      "Phrases like 'I would like to talk about what it would take to move to the next level' are professional and expected in English-speaking companies.",
      "Consistency matters: one good 1-on-1 is less valuable than showing up prepared every single week.",
    ],
    seeAlsoTitle: "Related Articles",
    seeAlsoLinks: [
      { href: "/standup-phrases", label: "50 English Phrases for Your Daily Standup" },
      { href: "/ingles-para-programadores", label: "English for Programmers: The Complete Guide" },
      { href: "/code-review-comments", label: "Code Review Comments in English" },
      { href: "/emails-in-english", label: "Writing Professional Emails in English" },
      { href: "/negotiating-deadlines-in-english", label: "How to Negotiate Deadlines in English" },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés para developers: reuniones 1-1",
    title: "Cómo Hablar con tu Manager en Inglés en las 1-1",
    subtitle:
      "El lenguaje que necesitas para dar updates, pedir feedback, hablar de problemas y hacer crecer tu carrera en inglés.",

    introBody:
      "La reunión 1-1 es una de las más poderosas de tu carrera. Sin embargo, la mayoría de los developers entran, dicen \"everything is fine\" y salen. Es una oportunidad perdida cada semana.\n\nEn empresas internacionales, esta reunión se hace en inglés. Y lo que dices, y cómo lo dices, puede afectar directamente si te ascienden, si tu manager sabe lo que necesitas y si te perciben como un developer senior o simplemente como alguien que cierra tickets.\n\nEsta guía te da las frases y el mindset para aprovechar al máximo cada 1-1.",

    sectionWhatTitle: "What is a 1-on-1 (and why it matters for your career)",
    sectionWhatSubtitle: "Qué es una 1-1 y por qué importa para tu carrera",
    sectionWhatBody:
      "Una 1-1 (también escrita one-on-one o 1:1) es una reunión privada y recurrente entre tú y tu manager directo. Suele durar entre 30 y 60 minutos, y se hace de forma semanal o quincenal.\n\nA diferencia del standup o del sprint review, esta reunión no es para reportar al equipo. Es tu reunión. Tu manager está ahí para apoyarte, desbloquearte y ayudarte a crecer. Úsala para construir confianza, ganar visibilidad y avanzar más rápido que los developers que se quedan callados.\n\nSi tu manager empieza la reunión preguntando cómo van las cosas, no digas solo \"fine\". Ahí es donde la mayoría pierde la oportunidad.",

    sectionStatusTitle: "How to give a status update (without just listing tasks)",
    sectionStatusSubtitle: "Cómo dar un update sin solo listar tareas",
    sectionStatusBody:
      "La mayoría de los developers describe lo que hizo. Los buenos developers conectan su trabajo con el impacto. Hay una gran diferencia entre \"I worked on the payment service\" y \"I finished the payment service refactor, and it reduced the error rate by 30%.\"\n\nLa segunda versión le dice algo útil a tu manager. Muestra que entiendes por qué tu trabajo importa. Estas son las frases que te ayudan a dar un update con peso:",
    statusPhrases: [
      "This week I focused on ____.",
      "I shipped the ____ feature. It is now in production.",
      "I completed the ____ and it improved ____ by ____.",
      "I am making progress on ____, I expect to finish by ____.",
      "I spent most of the week on ____, which is part of the larger ____ initiative.",
      "I closed ____ tickets this sprint, including ____.",
    ],
    statusBeforeAfter: [
      {
        before: "I worked on the payment service.",
        after: "I finished the payment service refactor. It reduced the error rate by 30%.",
        note: "Conecta tu trabajo con un resultado. Un número aproximado es mejor que ninguno.",
      },
      {
        before: "I did some code reviews.",
        after: "I reviewed three PRs this week. One had a security issue I flagged before it reached staging.",
        note: "Sé específico. La especificidad muestra consciencia y ownership.",
      },
    ],
    labelBefore: "En lugar de",
    labelAfter: "Di",
    labelNote: "Por qué funciona",

    sectionFeedbackTitle: "How to ask for feedback",
    sectionFeedbackSubtitle: "Cómo pedir feedback",
    sectionFeedbackBody:
      "La mayoría de los developers esperan a que les llegue el feedback. Pedirlo de forma proactiva señala que tienes mentalidad de crecimiento y confianza en ti mismo. También le da a tu manager algo concreto a lo que responder, lo que lleva a mejores conversaciones.\n\nEstas son las frases que puedes usar:",
    feedbackPhrases: [
      "I would love your feedback on how I handled ____.",
      "Is there anything I could have done differently?",
      "What is one thing I could improve this quarter?",
      "How am I doing on ____ compared to your expectations?",
      "I want to get to the next level. What do you think I should focus on?",
      "Is there anything I should start doing, stop doing, or do more of?",
    ],

    sectionBlockersTitle: "How to talk about blockers and problems (without complaining)",
    sectionBlockersSubtitle: "Cómo hablar de bloqueos sin quejarse",
    sectionBlockersBody:
      "Hay una gran diferencia entre quejarse y reportar un problema de forma profesional. La clave es llegar siempre con el problema y una solución o plan propuesto. Cuando traes un problema sin ninguna solución propuesta, puede sonar como que estás descargando la responsabilidad. Cuando traes un problema con un plan, suena a que lo estás gestionando.\n\nEstas son las frases y la comparación antes/después:",
    blockersPhrases: [
      "I have been running into a blocker with ____ and I wanted to flag it.",
      "I have a proposed solution and I wanted to get your thoughts before moving forward.",
      "This is slowing the team down. I think we could fix it by ____.",
      "I do not want this to become a bigger issue. Can you help me escalate it?",
      "I need your input on ____. I have two options and I am not sure which to take.",
    ],
    blockersBeforeAfter: [
      {
        before: "The design team never gives us the specs on time.",
        after: "We have been blocked a few times waiting for design specs. I was thinking we could try a weekly sync. Would you be open to helping us set that up?",
        note: "Plantea el problema con una propuesta concreta. Evita nombrar a personas como causa del problema.",
      },
      {
        before: "I cannot move forward with this ticket.",
        after: "I am blocked on the authentication ticket because I need access to the staging environment. Can you help me get that unblocked?",
        note: "Di específicamente qué necesitas. Dale a tu manager algo accionable que pueda hacer.",
      },
    ],

    sectionAskTitle: "How to ask for what you want",
    sectionAskSubtitle: "Cómo pedir lo que quieres",
    sectionAskBody:
      "Esta es la sección que más evitan los developers. Pero si nunca pides, rara vez consigues. Pedir una promoción, un aumento o nuevas responsabilidades es una habilidad profesional, no una señal de arrogancia. La clave es conectar tu petición con tus contribuciones.\n\nEstas son las frases para cada situación:",
    askGroups: [
      {
        situation: "Pedir una promoción",
        phrases: [
          "I have been taking on more responsibilities lately, including ____ and ____. I would like to talk about what it would take to move to the next level.",
          "I feel like my work this quarter has been at the ____ level. Can we talk about a formal path to that title?",
        ],
      },
      {
        situation: "Pedir un aumento",
        phrases: [
          "I have been here for ____ and I feel my contribution has grown significantly. I would like to revisit my compensation.",
          "I have taken on several responsibilities beyond my original scope. I would like to discuss whether my salary reflects that.",
        ],
      },
      {
        situation: "Pedir nuevas responsabilidades",
        phrases: [
          "I am interested in taking on more ownership of ____. Would that be possible?",
          "Are there any upcoming projects where I could take more of a lead role?",
        ],
      },
      {
        situation: "Pedir apoyo o recursos",
        phrases: [
          "I would like to attend ____ conference or course. It would help me with ____.",
          "I could move faster on ____ if I had access to ____. Is that something we could arrange?",
        ],
      },
    ] as PhraseGroup[],

    sectionGoalsTitle: "How to talk about your career goals",
    sectionGoalsSubtitle: "Cómo hablar de tus metas profesionales",
    sectionGoalsBody:
      "Tu manager no puede ayudarte a crecer si no sabe adónde quieres ir. Muchos developers asumen que su manager ya sabe lo que quieren. La mayoría de las veces, no lo sabe. Tienes que decirlo en voz alta.\n\nEstas son las frases para empezar esa conversación:",
    goalsPhrases: [
      "My goal for this year is to ____.",
      "In the next six months, I want to develop my skills in ____.",
      "I am interested in moving toward a ____ role eventually.",
      "I want to be more involved in technical decisions. How can I get there?",
      "Long term, I see myself as a ____. What steps would you recommend?",
      "I would like to become more visible outside the team. Are there opportunities for that?",
    ],

    sectionAvoidTitle: "What NOT to say in a 1-on-1",
    sectionAvoidSubtitle: "Qué NO decir en una 1-1",
    sectionAvoidBody:
      "Algunas frases parecen inofensivas pero dañan tu imagen. Estos son los errores más comunes que cometen los developers y qué decir en su lugar:",
    avoidItems: [
      {
        before: "Everything is fine.",
        after: "Things are going well. I shipped ____ this week. I am currently focused on ____.",
        note: "\"Fine\" no le dice nada a tu manager. Los detalles muestran que tienes el control de tu trabajo.",
      },
      {
        before: "I don't know.",
        after: "I am not sure, but I will find out and get back to you by ____.",
        note: "No pasa nada por no saber. Lo que importa es que tienes un plan para averiguarlo.",
      },
      {
        before: "[Nombre del compañero] never does their work on time.",
        after: "The team has had some challenges with delivery timelines. I think a clearer process for handoffs could help.",
        note: "Habla de problemas del equipo, no de personas. Tu manager no quiere mediar conflictos, quiere resolver problemas sistémicos.",
      },
      {
        before: "I have nothing to talk about.",
        after: "(Prepara al menos un update y una pregunta antes de la reunión.)",
        note: "No prepararse señala falta de compromiso. Un update y una pregunta ya es suficiente.",
      },
    ],

    sectionPrepTitle: "How to prepare for your 1-on-1",
    sectionPrepSubtitle: "Cómo prepararte para tu 1-1",
    sectionPrepBody:
      "Las mejores 1-1 no se improvisan. Dedicar tres minutos antes de la reunión marcará una diferencia visible. Esta es una lista de verificación simple:",
    prepItems: [
      "¿Qué logré esta semana que quiero que mi manager sepa?",
      "¿Hay algo que me está bloqueando y con lo que necesito ayuda?",
      "¿Qué feedback quiero pedir?",
      "¿Hay algo que quiero pedir (una oportunidad, apoyo, claridad sobre prioridades)?",
      "¿Hay algo que está pasando en el equipo que mi manager debería saber?",
    ] as ChecklistItem[],

    sectionSummaryTitle: "Quick reference: phrases by situation",
    sectionSummarySubtitle: "Referencia rápida: frases por situación",
    summaryTable: [
      { situation: "Status update", phrase: "I shipped ____ and it improved ____ by ____." },
      { situation: "Progreso en curso", phrase: "I am making progress on ____. I expect to finish by ____." },
      { situation: "Pedir feedback", phrase: "I would love your feedback on how I handled ____." },
      { situation: "Reportar un bloqueo", phrase: "I have been running into a blocker with ____ and I wanted to flag it." },
      { situation: "Proponer una solución", phrase: "I have a proposed solution and I wanted to get your thoughts." },
      { situation: "Pedir promoción", phrase: "I would like to talk about what it would take to move to the next level." },
      { situation: "Pedir aumento", phrase: "I would like to revisit my compensation." },
      { situation: "Hablar de metas", phrase: "In the next six months, I want to develop my skills in ____." },
      { situation: "Cuando no sabes", phrase: "I am not sure, but I will find out and get back to you by ____." },
    ],
    labelSituation: "Situación",
    labelPhrase: "Frase",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "La 1-1 es la reunión más importante para tu carrera: lo que dices afecta directamente a los ascensos, el feedback y tu visibilidad.",
      "La mayoría de los developers dicen 'todo bien' en las 1-1s y pierden una oportunidad semanal de posicionarse.",
      "Usa la 1-1 para compartir actualizaciones, pedir feedback, plantear blockers y hablar de tus objetivos de crecimiento de forma explícita.",
      "Frases como 'I would like to talk about what it would take to move to the next level' son profesionales y habituales en empresas de habla inglesa.",
      "La constancia importa: una buena 1-1 vale menos que aparecer preparado cada semana.",
    ],
    seeAlsoTitle: "Artículos relacionados",
    seeAlsoLinks: [
      { href: "/standup-phrases", label: "50 frases en inglés para tu daily standup" },
      { href: "/ingles-para-programadores", label: "Inglés para Programadores: La Guía Completa" },
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés" },
      { href: "/emails-in-english", label: "Cómo escribir emails profesionales en inglés" },
      { href: "/negotiating-deadlines-in-english", label: "Cómo negociar plazos en inglés" },
    ],
  },
};

export default function OneOnOneEnInglesContent() {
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

          {/* Section 1: What is a 1-on-1 */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionWhatTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionWhatSubtitle}</p>
            {C.sectionWhatBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Section 2: Status updates */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionStatusTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionStatusSubtitle}</p>
            {C.sectionStatusBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}

            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
                {lang === "en" ? "Useful phrases" : "Frases útiles"}
              </p>
              <ul className="space-y-2">
                {C.statusPhrases.map((phrase, i) => (
                  <li key={i} className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100">
                    &quot;{phrase}&quot;
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              {C.statusBeforeAfter.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                      {C.labelBefore}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-red-50 rounded-lg px-4 py-3">
                      &quot;{item.before}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.labelAfter}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-green-50 rounded-lg px-4 py-3">
                      &quot;{item.after}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">
                    <span className="font-semibold not-italic">{C.labelNote}:</span> {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Asking for feedback */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionFeedbackTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionFeedbackSubtitle}</p>
            {C.sectionFeedbackBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
                {lang === "en" ? "Useful phrases" : "Frases útiles"}
              </p>
              <ul className="space-y-2">
                {C.feedbackPhrases.map((phrase, i) => (
                  <li key={i} className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100">
                    &quot;{phrase}&quot;
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 4: Blockers */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionBlockersTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionBlockersSubtitle}</p>
            {C.sectionBlockersBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}

            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
                {lang === "en" ? "Useful phrases" : "Frases útiles"}
              </p>
              <ul className="space-y-2">
                {C.blockersPhrases.map((phrase, i) => (
                  <li key={i} className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100">
                    &quot;{phrase}&quot;
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              {C.blockersBeforeAfter.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                      {C.labelBefore}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-red-50 rounded-lg px-4 py-3">
                      &quot;{item.before}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.labelAfter}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-green-50 rounded-lg px-4 py-3">
                      &quot;{item.after}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">
                    <span className="font-semibold not-italic">{C.labelNote}:</span> {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <GlosarioTermsSection slugs={["feedback", "clarify", "explain"]} />

          {/* Section 5: Asking for what you want */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionAskTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionAskSubtitle}</p>
            {C.sectionAskBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6">
              {C.askGroups.map((group, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{group.situation}</h3>
                  <ul className="space-y-2">
                    {group.phrases.map((phrase, j) => (
                      <li key={j} className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-2.5 text-gray-700">
                        &quot;{phrase}&quot;
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Career goals */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionGoalsTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionGoalsSubtitle}</p>
            {C.sectionGoalsBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
                {lang === "en" ? "Useful phrases" : "Frases útiles"}
              </p>
              <ul className="space-y-2">
                {C.goalsPhrases.map((phrase, i) => (
                  <li key={i} className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100">
                    &quot;{phrase}&quot;
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 7: What NOT to say */}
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
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                      {C.labelBefore}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-red-50 rounded-lg px-4 py-3">
                      &quot;{item.before}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.labelAfter}
                    </p>
                    <p className="text-gray-700 font-mono text-sm bg-green-50 rounded-lg px-4 py-3">
                      &quot;{item.after}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">
                    <span className="font-semibold not-italic">{C.labelNote}:</span> {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8: Preparation checklist */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionPrepTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionPrepSubtitle}</p>
            {C.sectionPrepBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <ul className="space-y-3 mt-4">
              {C.prepItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 shrink-0 rounded border-2 border-[rgb(255,55,1)] flex items-center justify-center">
                    <span className="w-2 h-2 rounded-sm bg-[rgb(255,55,1)]" />
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 9: Quick reference table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionSummaryTitle}</h2>
            <p className="text-sm text-gray-400 italic mb-6">{C.sectionSummarySubtitle}</p>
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
                  {C.summaryTable.map((row, i) => (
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

          <PracticeLinksSection
            links={[
              { level: "A1", topicTitle: "Talking about Your Work", href: "/a1/talking-about-your-work/developer-work" },
              { level: "A2", topicTitle: "Talking about Your Work", href: "/a2/talking-about-your-work/current-project" },
            ]}
          />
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
