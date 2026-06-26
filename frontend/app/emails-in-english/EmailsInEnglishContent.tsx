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
    eyebrow: "Professional email guide for developers",
    title: "Writing Professional Emails in English: A Guide for Software Developers",
    subtitle:
      "How to write emails that are clear, polite, and appropriate for your workplace, whether you are following up on a PR, escalating a bug, or asking for help.",
    introBody:
      "Developers write more emails than they think. Access requests, status updates, bug reports to non-technical stakeholders, follow-ups on unanswered questions, escalations. Each one is a small professional moment.\n\nIn English, the difference between a good email and a bad one is rarely about grammar. It is about tone: how direct you are, how you open, how you close, and whether the other person feels respected. These are things you pick up slowly if nobody teaches them to you explicitly.",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "In English emails, tone matters more than grammar: how direct you are, how you open, and whether the reader feels respected.",
      "Subject lines determine whether your email gets read today or next week: be specific, not vague.",
      "Phrases like 'As per my last email' and 'Please advise' sound passive-aggressive or cold in English, even when translated literally.",
      "Before replying to someone outside your immediate team, check whether you are the right person to send that email.",
      "Ask for one thing per email: multiple requests get the lowest-priority item resolved last.",
    ],
    sectionEmailsTitle: "The emails developers actually write",
    emailTypes: [
      {
        name: "Access request",
        example: "Hi Sarah,\n\nI am joining the payments team next week and will need access to the production dashboard. Could you add me to the payments-team group in AWS?\n\nThanks,\nAlex",
        tip: "State who you are, why you need it, and what exactly you need. Do not make them guess.",
      },
      {
        name: "Following up on an unanswered email",
        example: "Hi Carlos,\n\nJust following up on my email from Monday about the API rate limits. Let me know if you need any additional context from my side.\n\nThanks,\nAlex",
        tip: "One follow-up is professional. Two is the limit. Keep it short and assume good faith.",
      },
      {
        name: "Reporting a bug to a non-technical stakeholder",
        example: "Hi Maria,\n\nWe found an issue affecting the checkout flow. Users who add more than 10 items to their cart are seeing an error when they try to pay. We are working on a fix and expect to deploy it by end of day. I will update you when it is live.\n\nLet me know if you have any questions.\n\nBest,\nAlex",
        tip: "No technical jargon. Explain the impact, not the cause. Tell them what you are doing and when.",
      },
      {
        name: "Asking for help",
        example: "Hi Jordan,\n\nI am working on the authentication refactor and running into an issue with token refresh. I have checked the docs and tried a few approaches but I am stuck. Do you have 15 minutes this week to take a look?\n\nHappy to share my screen.\n\nThanks,\nAlex",
        tip: "Show you already tried something before asking. Offer a specific time commitment, not an open-ended \"can you help me.\"",
      },
      {
        name: "Escalating an issue",
        example: "Hi David,\n\nI wanted to flag that the database migration we planned for Friday is at risk. We are still waiting on approval from the security team, and we have not heard back since Tuesday. Could you help unblock this?\n\nHappy to set up a quick call if that is easier.\n\nBest,\nAlex",
        tip: "Escalate facts, not frustration. Say what is at risk and what you need, not how annoyed you are.",
      },
    ],
    labelExample: "Example",
    labelTip: "Tip",

    sectionSubjectTitle: "Subject lines: be specific",
    sectionSubjectBody:
      "The subject line determines whether your email gets read today or next week. Vague subjects get deferred. Specific subjects get answers.\n\nAvoid: \"Question\", \"Help needed\", \"Following up\"\n\nBetter: \"Access request: payments-team AWS group\", \"Follow-up: API rate limit question from Monday\", \"Checkout bug affecting payments, fix deploying today\"",

    sectionToneTitle: "How to sound professional without sounding cold",
    sectionToneBody:
      "English professional email tone sits somewhere between formal and casual. You do not use \"Hey\" unless you know the person well. You do not use \"Dear Mr. Smith\" unless you are writing to someone in a formal industry like law or finance.\n\nFor most emails inside a tech company, \"Hi [Name],\" is completely standard and accepted. But if you are writing to someone senior you have never met, or to an external contact at a more formal organization, \"Hello [Name],\" is a safer choice: it is professional without being stiff.\n\n\"Dear [Name],\" works for very formal external emails, but it can feel cold in a tech context. When in doubt about the culture: start with \"Hello\" the first time, and follow the other person's lead in their reply.\n\nFor sign-offs, these work in most professional contexts:",
    signoffs: [
      { phrase: "Thanks,", when: "Any email where you are asking for something or someone is helping you." },
      { phrase: "Best,", when: "Neutral, professional. Good for stakeholders and people you do not know well." },
      { phrase: "Best regards,", when: "Slightly more formal. Good for external contacts or first contact." },
      { phrase: "Let me know if you have any questions,", when: "Good closing line before your sign-off when you have delivered information." },
    ],

    sectionPolitenessTitle: "Polite phrases that do the heavy lifting",
    politenessGroups: [
      {
        situation: "Asking for something",
        phrases: [
          "Could you please...?",
          "Would it be possible to...?",
          "I would appreciate it if you could...",
          "When you get a chance, could you...?",
        ],
      },
      {
        situation: "Following up",
        phrases: [
          "Just following up on my previous email.",
          "I wanted to check in on...",
          "Any update on this when you have a moment?",
          "No rush, but wanted to make sure this did not get lost.",
        ],
      },
      {
        situation: "Delivering bad news or a delay",
        phrases: [
          "I wanted to give you a heads-up that...",
          "Unfortunately, we have run into an issue with...",
          "I am sorry for the delay on...",
          "We are working on this and will update you by [date].",
        ],
      },
      {
        situation: "Ending professionally",
        phrases: [
          "Let me know if you have any questions.",
          "Happy to jump on a call if that is easier.",
          "Please do not hesitate to reach out if you need anything else.",
          "Looking forward to hearing from you.",
        ],
      },
    ],

    sectionAvoidTitle: "Things that sound ruder than you think",
    avoidItems: [
      {
        avoid: "As per my last email,",
        why: "This is passive-aggressive in English. It implies the other person did not read your email and you are annoyed. Use \"As I mentioned\" or just repeat the information.",
      },
      {
        avoid: "Please advise.",
        why: "This sounds cold and demanding. Replace with a specific question: \"Could you let me know how you would like to proceed?\"",
      },
      {
        avoid: "Obviously,\" or \"Clearly,",
        why: "These words make the reader feel like they missed something obvious. Avoid them completely.",
      },
      {
        avoid: "I need this by [time].",
        why: "Framing your deadline as a demand. Try: \"Would it be possible to have this by [time]? I need it for...\"",
      },
      {
        avoid: "No subject, or subject: \"Hi\"",
        why: "It signals that you do not value the other person's time. Always write a descriptive subject.",
      },
    ],
    labelAvoid: "Avoid",
    labelWhy: "Why",

    sectionStoryTitle: "A real story: a polite reply that still caused problems",
    storyBody:
      "Early in my career I worked at a company with a very strict hierarchy. I found out the hard way.\n\nOne day, someone sent an email to our team with a question about the product. I knew the answer, so I did what seemed logical: I replied.\n\nI wrote a professional email, in formal English. I answered the question clearly and offered to help if they needed more information.\n\nI thought I had done a good job.\n\nShortly after, my manager's manager called me into a meeting.\n\nShe challenged me for having replied to that email.\n\nI was completely confused.\n\nMy reply had been polite. The information was correct. I had responded before the rest of the team. I did not understand what the problem was.\n\nThen she explained it to me.\n\nThe person who had sent the email held a much more senior position within the company. And in that organization there was an unwritten rule: someone at my level was not supposed to communicate directly with someone at theirs.\n\nIt did not matter that they had written first.\n\nIt did not matter that I had the correct answer.\n\nIt did not matter that my intention had been to help.\n\nI was expected to escalate the query and let someone more senior handle the communication.\n\nI never agreed with that rule. But I learned something important that day:\n\nBeing polite is necessary, but it is not always enough.\n\nIn some companies, hierarchy does not only determine who can give you instructions. It also determines who you are allowed to communicate with and who is authorized to represent the team.\n\nSo before you reply to an email from someone outside your immediate team, especially if they belong to another organization or hold a more senior position, it is worth asking yourself:\n\nAm I the right person to reply? Should I check with my manager first? Is there an internal protocol for this kind of communication?\n\nA perfectly written reply can cause problems if it is sent by the wrong person in the wrong company.\n\nWhen in doubt, check before you hit send.",

    sectionChecklistTitle: "Before you send: a quick checklist",
    checklist: [
      "Subject line is specific and descriptive.",
      "You are the right person to send or reply to this email.",
      "You have followed any required process first (ticket, Slack, your manager).",
      "You stated who you are and why you are writing in the first two lines.",
      "You are asking for one thing, not five.",
      "Your tone is direct but not blunt.",
      "You included a clear next step or question.",
      "You signed off professionally.",
    ],

    seeAlsoTitle: "Keep learning",
    seeAlsoLinks: [
      { href: "/scrum", label: "Scrum English: standups, sprint planning, retrospectives" },
      { href: "/code-review-comments", label: "Code review comments in English: orders, suggestions, and what blocks a merge" },
      { href: "/english-for-developers", label: "English for Developers: the complete guide" },
      { href: "/talking-about-code", label: "How to talk about code in English" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de emails profesionales para developers",
    title: "Cómo escribir emails profesionales en inglés: guía para developers",
    subtitle:
      "Cómo escribir emails claros, educados y apropiados para tu entorno laboral, tanto si haces un follow-up de un PR como si escalas un bug o pides ayuda.",
    introBody:
      "Los developers escriben más emails de los que creen. Solicitudes de acceso, actualizaciones de estado, reportes de bugs para stakeholders no técnicos, seguimientos de preguntas sin respuesta, escalaciones. Cada uno es un pequeño momento profesional.\n\nEn inglés, la diferencia entre un buen email y uno malo rara vez es de gramática. Es de tono: lo directo que eres, cómo abres, cómo cierras y si la otra persona se siente respetada. Estas cosas se aprenden despacio si nadie te las enseña de forma explícita.",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "En los emails en inglés, el tono importa más que la gramática: lo directo que eres, cómo abres y si el lector se siente respetado.",
      "El asunto determina si tu email se lee hoy o la semana que viene: sé específico, no vago.",
      "Frases como 'As per my last email' y 'Please advise' suenan pasivo-agresivas o frías en inglés, aunque se traduzcan literalmente.",
      "Antes de responder a alguien fuera de tu equipo inmediato, comprueba si eres la persona adecuada para enviar ese email.",
      "Pide una sola cosa por email: las solicitudes múltiples hacen que el asunto de menor prioridad se resuelva el último.",
    ],
    sectionEmailsTitle: "Los emails que los developers escriben de verdad",
    emailTypes: [
      {
        name: "Solicitud de acceso",
        example: "Hi Sarah,\n\nI am joining the payments team next week and will need access to the production dashboard. Could you add me to the payments-team group in AWS?\n\nThanks,\nAlex",
        tip: "Di quién eres, por qué lo necesitas y exactamente qué necesitas. No les hagas adivinar.",
      },
      {
        name: "Seguimiento de un email sin respuesta",
        example: "Hi Carlos,\n\nJust following up on my email from Monday about the API rate limits. Let me know if you need any additional context from my side.\n\nThanks,\nAlex",
        tip: "Un follow-up es profesional. Dos es el límite. Sé breve y asume buena fe.",
      },
      {
        name: "Reportar un bug a un stakeholder no técnico",
        example: "Hi Maria,\n\nWe found an issue affecting the checkout flow. Users who add more than 10 items to their cart are seeing an error when they try to pay. We are working on a fix and expect to deploy it by end of day. I will update you when it is live.\n\nLet me know if you have any questions.\n\nBest,\nAlex",
        tip: "Sin jerga técnica. Explica el impacto, no la causa. Di qué estás haciendo y cuándo.",
      },
      {
        name: "Pedir ayuda",
        example: "Hi Jordan,\n\nI am working on the authentication refactor and running into an issue with token refresh. I have checked the docs and tried a few approaches but I am stuck. Do you have 15 minutes this week to take a look?\n\nHappy to share my screen.\n\nThanks,\nAlex",
        tip: "Muestra que ya intentaste algo antes de preguntar. Ofrece un compromiso de tiempo específico, no un \"¿me puedes ayudar?\" genérico.",
      },
      {
        name: "Escalar un problema",
        example: "Hi David,\n\nI wanted to flag that the database migration we planned for Friday is at risk. We are still waiting on approval from the security team, and we have not heard back since Tuesday. Could you help unblock this?\n\nHappy to set up a quick call if that is easier.\n\nBest,\nAlex",
        tip: "Escala hechos, no frustración. Di qué está en riesgo y qué necesitas, no lo molesto que estás.",
      },
    ],
    labelExample: "Ejemplo",
    labelTip: "Consejo",

    sectionSubjectTitle: "Asuntos: sé específico",
    sectionSubjectBody:
      "El asunto determina si tu email se lee hoy o la semana que viene. Los asuntos vagos se aplazan. Los específicos obtienen respuesta.\n\nEvita: \"Question\", \"Help needed\", \"Following up\"\n\nMejor: \"Access request: payments-team AWS group\", \"Follow-up: API rate limit question from Monday\", \"Checkout bug affecting payments, fix deploying today\"",

    sectionToneTitle: "Cómo sonar profesional sin sonar frío",
    sectionToneBody:
      "El tono del email profesional en inglés está entre formal y casual. No uses \"Hey\" a menos que conozcas bien a la persona. No uses \"Dear Mr. Smith\" a menos que le escribas a alguien en una industria formal como el derecho o las finanzas.\n\nPara la mayoría de emails dentro de una empresa de tecnología, \"Hi [Nombre],\" es completamente estándar y aceptado. Pero si escribes a alguien senior que no conoces, o a un contacto externo de una organización más formal, \"Hello [Nombre],\" es la opción más segura: es profesional sin resultar rígido.\n\n\"Dear [Nombre],\" funciona para emails externos muy formales, pero puede sonar frío en un contexto tech. Cuando tengas dudas sobre la cultura: empieza con \"Hello\" la primera vez y sigue el ejemplo de la otra persona en su respuesta.\n\nPara los cierres, estos funcionan en la mayoría de contextos profesionales:",
    signoffs: [
      { phrase: "Thanks,", when: "Cualquier email en el que pides algo o alguien te está ayudando." },
      { phrase: "Best,", when: "Neutro, profesional. Bueno para stakeholders y personas que no conoces bien." },
      { phrase: "Best regards,", when: "Algo más formal. Bueno para contactos externos o primer contacto." },
      { phrase: "Let me know if you have any questions,", when: "Buena frase de cierre antes de tu firma cuando has entregado información." },
    ],

    sectionPolitenessTitle: "Frases educadas que hacen el trabajo",
    politenessGroups: [
      {
        situation: "Pedir algo",
        phrases: [
          "Could you please...?",
          "Would it be possible to...?",
          "I would appreciate it if you could...",
          "When you get a chance, could you...?",
        ],
      },
      {
        situation: "Hacer un seguimiento",
        phrases: [
          "Just following up on my previous email.",
          "I wanted to check in on...",
          "Any update on this when you have a moment?",
          "No rush, but wanted to make sure this did not get lost.",
        ],
      },
      {
        situation: "Dar malas noticias o un retraso",
        phrases: [
          "I wanted to give you a heads-up that...",
          "Unfortunately, we have run into an issue with...",
          "I am sorry for the delay on...",
          "We are working on this and will update you by [date].",
        ],
      },
      {
        situation: "Cerrar de forma profesional",
        phrases: [
          "Let me know if you have any questions.",
          "Happy to jump on a call if that is easier.",
          "Please do not hesitate to reach out if you need anything else.",
          "Looking forward to hearing from you.",
        ],
      },
    ],

    sectionAvoidTitle: "Frases que suenan más bruscas de lo que crees",
    avoidItems: [
      {
        avoid: "As per my last email,",
        why: "En inglés es pasivo-agresivo. Implica que la otra persona no leyó tu email y estás molesto. Usa \"As I mentioned\" o simplemente repite la información.",
      },
      {
        avoid: "Please advise.",
        why: "Suena frío y exigente. Reemplaza con una pregunta específica: \"Could you let me know how you would like to proceed?\"",
      },
      {
        avoid: "Obviously,\" o \"Clearly,",
        why: "Estas palabras hacen sentir al lector que se perdió algo obvio. Evítalas por completo.",
      },
      {
        avoid: "I need this by [hora].",
        why: "Enmarca tu deadline como una exigencia. Prueba: \"Would it be possible to have this by [hora]? I need it for...\"",
      },
      {
        avoid: "Sin asunto, o asunto: \"Hi\"",
        why: "Es una señal de que no valoras el tiempo de la otra persona. Escribe siempre un asunto descriptivo.",
      },
    ],
    labelAvoid: "Evitar",
    labelWhy: "Por qué",

    sectionStoryTitle: "Una historia real: una respuesta educada que aun así causó problemas",
    storyBody:
      "Al principio de mi carrera trabajaba en una empresa con una jerarquía muy estricta. Y lo descubrí de la peor manera.\n\nUn día, alguien envió un email a nuestro equipo con una pregunta sobre el producto. Yo sabía la respuesta, así que hice lo que me parecía lógico: respondí.\n\nEscribí un email profesional, en inglés formal. Contesté la pregunta con claridad y me ofrecí a ayudar si necesitaban más información.\n\nPensé que había hecho un buen trabajo.\n\nPoco después, el manager de mi manager me llamó a una reunión.\n\nMe retó por haber respondido ese email.\n\nYo estaba completamente confundida.\n\nMi respuesta había sido educada. La información era correcta. Había respondido antes que el resto del equipo. No entendía cuál era el problema.\n\nEntonces me lo explicó.\n\nLa persona que había enviado el correo ocupaba un cargo mucho más alto dentro de la empresa. Y en esa organización existía una regla no escrita: alguien de mi nivel no debía comunicarse directamente con alguien de ese nivel.\n\nNo importaba que la persona hubiera escrito primero.\n\nNo importaba que yo tuviera la respuesta correcta.\n\nNo importaba que mi intención hubiera sido ayudar.\n\nSe esperaba que escalara la consulta y dejara que alguien más senior gestionara la comunicación.\n\nAunque nunca estuve de acuerdo con esa regla, aprendí algo importante ese día:\n\nSer educado es necesario, pero no siempre es suficiente.\n\nEn algunas empresas, la jerarquía no solo determina quién puede darte instrucciones. También determina con quién puedes comunicarte y quién está autorizado para representar al equipo.\n\nPor eso, antes de responder un email de alguien fuera de tu equipo inmediato, especialmente si pertenece a otra organización o tiene un cargo más senior, vale la pena preguntarse:\n\n¿Soy la persona indicada para responder? ¿Debería consultarlo primero con mi manager? ¿Existe algún protocolo interno para este tipo de comunicación?\n\nUna respuesta perfectamente redactada puede generar problemas si se envía a la persona equivocada en la empresa equivocada.\n\nCuando tengas dudas, consulta antes de presionar \"Enviar\".",

    sectionChecklistTitle: "Antes de enviar: una lista rápida",
    checklist: [
      "El asunto es específico y descriptivo.",
      "Eres la persona adecuada para enviar o responder este email.",
      "Has seguido el proceso requerido primero (ticket, Slack, tu manager).",
      "Has dicho quién eres y por qué escribes en las primeras dos líneas.",
      "Pides una cosa, no cinco.",
      "Tu tono es directo pero no brusco.",
      "Incluiste un siguiente paso o pregunta clara.",
      "Cerraste de forma profesional.",
    ],

    seeAlsoTitle: "Sigue aprendiendo",
    seeAlsoLinks: [
      { href: "/scrum", label: "Inglés para Scrum: standups, sprint planning, retrospectivas" },
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés: órdenes, sugerencias y qué bloquea un merge" },
      { href: "/english-for-developers", label: "Inglés para developers: la guía completa" },
      { href: "/talking-about-code", label: "Cómo hablar de código en inglés" },
    ],
  },
};

export default function EmailsInEnglishContent() {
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

          {/* Section 1: Email types */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{C.sectionEmailsTitle}</h2>
            <div className="space-y-8">
              {C.emailTypes.map((email, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{email.name}</h3>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                      {C.labelExample}
                    </p>
                    <pre className="bg-gray-50 rounded-xl px-5 py-4 text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed">
                      {email.example}
                    </pre>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mt-0.5 shrink-0">
                      {C.labelTip}
                    </span>
                    <p className="text-sm text-gray-600">{email.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Subject lines */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionSubjectTitle}</h2>
            {C.sectionSubjectBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Section 3: Tone and sign-offs */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionToneTitle}</h2>
            {C.sectionToneBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {C.signoffs.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-mono font-semibold text-gray-800 whitespace-nowrap w-40">
                        {row.phrase}
                      </td>
                      <td className="py-3 px-4 text-gray-600">{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Polite phrases */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{C.sectionPolitenessTitle}</h2>
            <div className="space-y-6">
              {C.politenessGroups.map((group, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{group.situation}</h3>
                  <ul className="space-y-2">
                    {group.phrases.map((phrase, j) => (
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

          {/* Section 5: Things to avoid */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionAvoidTitle}</h2>
            <div className="space-y-4">
              {C.avoidItems.map((item, i) => (
                <div key={i} className="border border-red-100 rounded-2xl p-6">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="w-3 h-3 rounded-full bg-red-400 shrink-0 mt-1.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                        {C.labelAvoid}
                      </p>
                      <p className="font-mono text-sm text-gray-800 bg-red-50 rounded-lg px-3 py-2 inline-block">
                        &quot;{item.avoid}&quot;
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 pl-6 mt-2">
                    <span className="font-semibold text-gray-700">{C.labelWhy}: </span>
                    {item.why}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Real story */}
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

          {/* Section 7: Checklist */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionChecklistTitle}</h2>
            <ul className="space-y-3">
              {C.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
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
