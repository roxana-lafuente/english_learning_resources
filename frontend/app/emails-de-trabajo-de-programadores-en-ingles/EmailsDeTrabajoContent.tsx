"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

interface VocabRow {
  term: string;
  es: string;
  example: string;
}

interface EmailScenario {
  id: string;
  situationEn: string;
  situationEs: string;
  subject: string;
  body: string;
  notesEn: string;
  notesEs: string;
}

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer work emails in English",
    title: "Work Emails Every Developer Needs to Write in English",
    subtitle:
      "Access requests, deployment notifications, incident reports, code review requests, blocked task escalations, sprint updates. Real emails developers send every day, with full examples.",
    date: "July 15, 2026",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Most developer emails follow a simple structure: context, request or information, next steps. Once you know this, any email becomes easier.",
      "Subject lines should be specific. 'Question' or 'Update' are not useful. 'Access request for staging DB' is.",
      "For incidents and escalations, be factual and avoid blame. State what happened, the impact, and what you need.",
      "Code review request emails should tell the reviewer what to focus on, not just share a link.",
      "Sprint update emails to stakeholders need business language, not technical jargon. Translate the work into impact.",
    ],

    introTitle: "The emails you actually write every day",
    introSubtitle: "Los emails que escribes todos los dias",
    introBody:
      "You can read English documentation. You can write code with English variable names. But writing a work email in English to a stakeholder, your team lead, or DevOps at 9 AM on a Monday when something is broken is a different challenge.\n\nThis guide covers the six most common email scenarios for developers working in English. Each one includes a complete example you can adapt today.\n\nNote: this guide focuses on developer-specific scenarios. If you want the general vocabulary and phrase patterns for professional emails, see the companion article on writing professional emails in English.",

    scenariosTitle: "The six email scenarios every developer faces",
    scenariosSubtitle: "Los seis escenarios de email que todo developer enfrenta",
    scenarios: [
      {
        id: "access-request",
        situationEn: "1. Requesting access to a system or resource",
        situationEs: "1. Pedir acceso a un sistema o recurso",
        subject: "Access request: staging database / [your name]",
        body: `Hi [Name],

I need read access to the staging database to investigate a data issue we found during testing. I do not currently have access to that environment.

Could you grant access to my account ([your-email@company.com]) when you get a chance? I need it to continue with the task I am working on this sprint.

Let me know if you need any approvals from my manager before proceeding.

Thanks,
[Your name]`,
        notesEn:
          "Always state why you need the access, which account to grant it to, and whether there is any urgency. Offering to get manager approval shows you understand the process.",
        notesEs:
          "Indica siempre por que necesitas el acceso, a que cuenta concederlo y si hay urgencia. Ofrecer conseguir la aprobacion del manager demuestra que entiendes el proceso.",
      },
      {
        id: "deployment-notification",
        situationEn: "2. Notifying the team of a deployment",
        situationEs: "2. Notificar al equipo de un despliegue",
        subject: "Deployment notice: payment service v2.4.1 — production — 15:00 UTC",
        body: `Hi team,

We are deploying payment service v2.4.1 to production today at 15:00 UTC.

What is included:
- Fix for the duplicate charge bug (ticket PAY-892)
- Performance improvement to the checkout flow (average response time reduced by 40%)
- No breaking API changes

Expected downtime: none. The deployment is rolling.

Rollback plan: if error rates spike above 1% within 15 minutes of deployment, we will revert to v2.4.0 automatically.

I will post an update here once the deployment is complete.

[Your name]`,
        notesEn:
          "A deployment notification should include: what is being deployed, when, what changed, whether there is downtime, and what the rollback plan is. This protects everyone on the team.",
        notesEs:
          "Una notificacion de despliegue debe incluir: que se despliega, cuando, que cambia, si hay tiempo de inactividad y cual es el plan de rollback. Esto protege a todo el equipo.",
      },
      {
        id: "incident-report",
        situationEn: "3. Reporting an incident or production issue",
        situationEs: "3. Reportar un incidente o problema en produccion",
        subject: "[INCIDENT] Payment service returning 500 errors — ongoing",
        body: `Hi team,

We are currently experiencing an incident with the payment service.

Status: ongoing
Started: approximately 14:32 UTC
Impact: users are unable to complete purchases. Error rate is at 18% (normally below 0.5%).

What we know:
- The issue started shortly after the v2.4.1 deployment at 14:15 UTC.
- Error logs show a database connection timeout in the payment processor module.
- We have rolled back to v2.4.0 as of 14:45 UTC. We are monitoring to confirm recovery.

Next update: 15:15 UTC or sooner if the situation changes.

I will send a post-mortem report by end of day tomorrow.

[Your name]`,
        notesEn:
          "For incident emails, the structure is: current status, when it started, what the impact is, what you know, and when the next update will come. Stay factual. Do not guess about causes until you know.",
        notesEs:
          "Para emails de incidentes, la estructura es: estado actual, cuando empezo, cual es el impacto, lo que sabes y cuando sera la proxima actualizacion. Se factual. No hagas suposiciones sobre las causas hasta que las sepas.",
      },
      {
        id: "code-review-request",
        situationEn: "4. Requesting a code review",
        situationEs: "4. Pedir revision de codigo",
        subject: "Code review request: add rate limiting to the API gateway",
        body: `Hi [Name],

Could you review this PR when you have time? It should not take more than 20 minutes.

PR link: [link]
Ticket: [PROJ-123]

What this does:
- Adds token bucket rate limiting to all public API endpoints
- Configurable limits per endpoint via environment variables
- Returns 429 with a Retry-After header when the limit is exceeded

What to focus on:
- The rate limiter logic in src/middleware/rateLimiter.ts — I am not 100% sure the sliding window calculation is correct
- The tests in __tests__/rateLimiter.test.ts cover the main cases but let me know if you see gaps

No rush, but I would like to merge this before the end of the sprint on Friday.

Thanks,
[Your name]`,
        notesEn:
          "A good code review request saves the reviewer time. Tell them what the PR does, how long the review should take, and specifically what to look at. This gets you a faster and more focused review.",
        notesEs:
          "Una buena solicitud de revision ahorra tiempo al revisor. Dile que hace el PR, cuanto tiempo deberia llevar la revision y especificamente que debe mirar. Asi obtendras una revision mas rapida y enfocada.",
      },
      {
        id: "blocked-task-escalation",
        situationEn: "5. Escalating a blocked task",
        situationEs: "5. Escalar una tarea bloqueada",
        subject: "Escalation needed: blocked on API credentials for 3 days",
        body: `Hi [Manager's name],

I wanted to flag a blocker that is affecting my sprint work.

I need API credentials for the third-party payment provider to complete ticket PROJ-456. I submitted a request to the vendor portal on Monday (July 12) but have not received a response after three business days.

Impact: I cannot finish the payment integration task. This blocks the sprint goal for Q3.

What I have tried:
- Submitted the vendor portal request on July 12
- Sent a follow-up email to vendor support on July 14
- Asked in the #devops Slack channel — no one has a contact there

I need help finding the right person to escalate this to, either at our company or at the vendor.

Is there anything you can do to unblock this?

Thanks,
[Your name]`,
        notesEn:
          "When escalating a blocker, show that you tried to resolve it yourself first. Give the manager the context they need to act: what you need, how long you have been blocked, the impact, and what you have already tried.",
        notesEs:
          "Al escalar un bloqueo, demuestra que intentaste resolverlo por tu cuenta primero. Dale al manager el contexto que necesita para actuar: que necesitas, cuanto tiempo llevas bloqueado, el impacto y lo que ya has intentado.",
      },
      {
        id: "sprint-update",
        situationEn: "6. Sprint update to stakeholders",
        situationEs: "6. Actualizacion de sprint para stakeholders",
        subject: "Sprint 24 update: payment integration — week 2 of 2",
        body: `Hi all,

Here is the week 2 update for the payment integration project.

Progress this week:
- The checkout flow redesign is live in staging and passing QA. We are on track to release to production on Friday.
- The refund API is complete and integrated. Users will be able to request refunds directly from the order page.
- We resolved the blocking issue with third-party API credentials (thank you, Sarah, for the quick escalation).

What is still in progress:
- Performance testing for the new checkout flow is ongoing. We expect results by Thursday.

Risks:
- We are waiting on legal review of the new refund policy copy. If this is delayed past Wednesday, the production release may shift to next week.

Next update: end of next sprint (July 29).

Let me know if you have any questions.

[Your name]`,
        notesEn:
          "Sprint updates to stakeholders should use business language, not technical jargon. Translate your work into outcomes: what is ready, what is not, and what could affect the timeline. Keep it short.",
        notesEs:
          "Las actualizaciones de sprint para stakeholders deben usar lenguaje de negocio, no jerga tecnica. Traduce tu trabajo en resultados: que esta listo, que no lo esta y que podria afectar al plazo. Mantenlo breve.",
      },
    ] as EmailScenario[],

    vocabTitle: "Developer email vocabulary",
    vocabSubtitle: "Vocabulario de email para developers",
    vocabBody:
      "These terms appear in developer work emails constantly. Learn the English version and you will write faster and sound more natural.",
    vocab: [
      {
        term: "to flag",
        es: "señalar, avisar",
        example: "I wanted to flag a blocker that is affecting this sprint.",
      },
      {
        term: "to unblock",
        es: "desbloquear",
        example: "Is there anything you can do to unblock this?",
      },
      {
        term: "impact",
        es: "impacto, consecuencia",
        example: "Impact: users are unable to complete purchases.",
      },
      {
        term: "rollback plan",
        es: "plan de rollback, plan de vuelta atras",
        example: "Rollback plan: we will revert to the previous version if errors spike.",
      },
      {
        term: "post-mortem",
        es: "analisis posterior al incidente",
        example: "I will send a post-mortem report by end of day tomorrow.",
      },
      {
        term: "on track",
        es: "en camino, sin retrasos",
        example: "We are on track to release to production on Friday.",
      },
      {
        term: "at risk",
        es: "en riesgo",
        example: "The release date is at risk if legal review is delayed.",
      },
      {
        term: "to escalate",
        es: "escalar, llevar a un nivel superior",
        example: "I need to escalate this to get it resolved quickly.",
      },
      {
        term: "breaking change",
        es: "cambio que rompe compatibilidad",
        example: "There are no breaking API changes in this release.",
      },
      {
        term: "dependency",
        es: "dependencia (de otro equipo o tarea)",
        example: "We have a dependency on the legal team for the policy copy.",
      },
    ] as VocabRow[],

    mistakesTitle: "Common mistakes in developer emails",
    mistakesSubtitle: "Errores comunes en emails de developers",
    mistakesBody:
      "These mistakes make your emails harder to act on. Avoid them and your emails will be clearer and get faster responses.",
    mistakes: [
      {
        wrong: "Subject: Question",
        right: "Subject: Question about deployment schedule for next Tuesday",
        noteEn: "A vague subject line makes people open the email without knowing why. Be specific.",
        noteEs: "Un asunto vago hace que la gente abra el email sin saber por que. Se especifico.",
      },
      {
        wrong: "Hi, I have a problem with the API and I need help can you help me?",
        right:
          "Hi [Name], I am getting a 403 error when calling the /orders endpoint. I have already checked my credentials and they seem correct. Could you take a look when you have a moment?",
        noteEn:
          "State the problem precisely. Include what you already tried. Make the request specific.",
        noteEs:
          "Describe el problema con precision. Incluye lo que ya intentaste. Haz la peticion especifica.",
      },
      {
        wrong: "The system crashed because the DevOps team pushed a bad config.",
        right:
          "The deployment at 14:15 UTC introduced a configuration change that caused the service to fail. We are investigating the root cause.",
        noteEn:
          "Avoid assigning blame in incident emails. State facts. You can do root cause analysis later.",
        noteEs:
          "Evita asignar culpa en emails de incidentes. Describe los hechos. El analisis de causa raiz viene despues.",
      },
      {
        wrong: "Please review my PR.",
        right:
          "Could you review this PR? It adds rate limiting to the API. Focus on the middleware logic in src/middleware/rateLimiter.ts. The review should take about 15 minutes.",
        noteEn:
          "Give context in every code review request. What does it do? What should they look at? How long will it take?",
        noteEs:
          "Da contexto en cada solicitud de revision. Que hace? Que deben mirar? Cuanto tiempo llevara?",
      },
    ],

    tipsTitle: "Five tips for better developer emails in English",
    tipsSubtitle: "Cinco consejos para escribir mejores emails de trabajo en ingles",
    tips: [
      "Write the subject line last. Once you know what you wrote, you can summarize it in one line.",
      "Use bullet points for lists of facts, changes, or steps. Paragraphs hide information. Bullets expose it.",
      "Start with the most important thing. Busy people read the first sentence and decide whether to keep reading.",
      "If you need something by a specific date, say it explicitly: 'I need this by Thursday EOD.' Do not assume the reader will guess.",
      "Read your email once before sending and ask yourself: if I received this, would I know exactly what to do next? If not, revise.",
    ],

    relatedTitle: "Related articles",
    related: [
      {
        href: "/emails-in-english",
        tag: "Guide",
        title: "Writing Professional Emails in English",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "English for Programmers: The Complete Guide",
      },
      {
        href: "/standup-phrases",
        tag: "Vocabulary",
        title: "50 English Phrases for Your Daily Standup",
      },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Emails de trabajo en ingles para developers",
    title: "Emails de Trabajo en Ingles para Programadores: Los 6 Tipos que Escribes Todos los Dias",
    subtitle:
      "Solicitudes de acceso, notificaciones de despliegue, reportes de incidentes, peticiones de code review, escalacion de bloqueos y actualizaciones de sprint. Emails reales que los developers escriben todos los dias, con ejemplos completos.",
    date: "15 de julio de 2026",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "La mayoria de los emails de developers siguen una estructura simple: contexto, solicitud o informacion, proximos pasos. Una vez que la conoces, cualquier email se vuelve mas facil.",
      "El asunto debe ser especifico. 'Question' o 'Update' no son utiles. 'Access request for staging DB' si lo es.",
      "Para incidentes y escalaciones, se factual y evita culpar. Describe lo que ocurrio, el impacto y lo que necesitas.",
      "Los emails de solicitud de code review deben decirle al revisor en que enfocarse, no solo compartir un enlace.",
      "Los emails de actualizacion de sprint para stakeholders necesitan lenguaje de negocio, no jerga tecnica. Traduce el trabajo en impacto.",
    ],

    introTitle: "The emails you actually write every day",
    introSubtitle: "Los emails que escribes todos los dias",
    introBody:
      "Puedes leer documentacion en ingles. Puedes escribir codigo con nombres de variables en ingles. Pero escribir un email de trabajo en ingles a un stakeholder, a tu tech lead o a DevOps a las 9 de la manana de un lunes cuando algo esta roto es un desafio diferente.\n\nEsta guia cubre los seis escenarios de email mas comunes para developers que trabajan en ingles. Cada uno incluye un ejemplo completo que puedes adaptar hoy mismo.\n\nNota: esta guia se centra en escenarios especificos de developers. Si quieres el vocabulario general y los patrones de frases para emails profesionales, consulta el articulo sobre como escribir emails profesionales en ingles.",

    scenariosTitle: "The six email scenarios every developer faces",
    scenariosSubtitle: "Los seis escenarios de email que todo developer enfrenta",
    scenarios: [
      {
        id: "access-request",
        situationEn: "1. Requesting access to a system or resource",
        situationEs: "1. Pedir acceso a un sistema o recurso",
        subject: "Access request: staging database / [tu nombre]",
        body: `Hi [Name],

I need read access to the staging database to investigate a data issue we found during testing. I do not currently have access to that environment.

Could you grant access to my account ([tu-email@empresa.com]) when you get a chance? I need it to continue with the task I am working on this sprint.

Let me know if you need any approvals from my manager before proceeding.

Thanks,
[Tu nombre]`,
        notesEn:
          "Always state why you need the access, which account to grant it to, and whether there is any urgency. Offering to get manager approval shows you understand the process.",
        notesEs:
          "Indica siempre por que necesitas el acceso, a que cuenta concederlo y si hay urgencia. Ofrecer conseguir la aprobacion del manager demuestra que entiendes el proceso.",
      },
      {
        id: "deployment-notification",
        situationEn: "2. Notifying the team of a deployment",
        situationEs: "2. Notificar al equipo de un despliegue",
        subject: "Deployment notice: payment service v2.4.1 — production — 15:00 UTC",
        body: `Hi team,

We are deploying payment service v2.4.1 to production today at 15:00 UTC.

What is included:
- Fix for the duplicate charge bug (ticket PAY-892)
- Performance improvement to the checkout flow (average response time reduced by 40%)
- No breaking API changes

Expected downtime: none. The deployment is rolling.

Rollback plan: if error rates spike above 1% within 15 minutes of deployment, we will revert to v2.4.0 automatically.

I will post an update here once the deployment is complete.

[Tu nombre]`,
        notesEn:
          "A deployment notification should include: what is being deployed, when, what changed, whether there is downtime, and what the rollback plan is. This protects everyone on the team.",
        notesEs:
          "Una notificacion de despliegue debe incluir: que se despliega, cuando, que cambia, si hay tiempo de inactividad y cual es el plan de rollback. Esto protege a todo el equipo.",
      },
      {
        id: "incident-report",
        situationEn: "3. Reporting an incident or production issue",
        situationEs: "3. Reportar un incidente o problema en produccion",
        subject: "[INCIDENT] Payment service returning 500 errors — ongoing",
        body: `Hi team,

We are currently experiencing an incident with the payment service.

Status: ongoing
Started: approximately 14:32 UTC
Impact: users are unable to complete purchases. Error rate is at 18% (normally below 0.5%).

What we know:
- The issue started shortly after the v2.4.1 deployment at 14:15 UTC.
- Error logs show a database connection timeout in the payment processor module.
- We have rolled back to v2.4.0 as of 14:45 UTC. We are monitoring to confirm recovery.

Next update: 15:15 UTC or sooner if the situation changes.

I will send a post-mortem report by end of day tomorrow.

[Tu nombre]`,
        notesEn:
          "For incident emails, the structure is: current status, when it started, what the impact is, what you know, and when the next update will come. Stay factual. Do not guess about causes until you know.",
        notesEs:
          "Para emails de incidentes, la estructura es: estado actual, cuando empezo, cual es el impacto, lo que sabes y cuando sera la proxima actualizacion. Se factual. No hagas suposiciones sobre las causas hasta que las sepas.",
      },
      {
        id: "code-review-request",
        situationEn: "4. Requesting a code review",
        situationEs: "4. Pedir revision de codigo",
        subject: "Code review request: add rate limiting to the API gateway",
        body: `Hi [Name],

Could you review this PR when you have time? It should not take more than 20 minutes.

PR link: [enlace]
Ticket: [PROJ-123]

What this does:
- Adds token bucket rate limiting to all public API endpoints
- Configurable limits per endpoint via environment variables
- Returns 429 with a Retry-After header when the limit is exceeded

What to focus on:
- The rate limiter logic in src/middleware/rateLimiter.ts — I am not 100% sure the sliding window calculation is correct
- The tests in __tests__/rateLimiter.test.ts cover the main cases but let me know if you see gaps

No rush, but I would like to merge this before the end of the sprint on Friday.

Thanks,
[Tu nombre]`,
        notesEn:
          "A good code review request saves the reviewer time. Tell them what the PR does, how long the review should take, and specifically what to look at. This gets you a faster and more focused review.",
        notesEs:
          "Una buena solicitud de revision ahorra tiempo al revisor. Dile que hace el PR, cuanto tiempo deberia llevar la revision y especificamente que debe mirar. Asi obtendras una revision mas rapida y enfocada.",
      },
      {
        id: "blocked-task-escalation",
        situationEn: "5. Escalating a blocked task",
        situationEs: "5. Escalar una tarea bloqueada",
        subject: "Escalation needed: blocked on API credentials for 3 days",
        body: `Hi [Nombre del manager],

I wanted to flag a blocker that is affecting my sprint work.

I need API credentials for the third-party payment provider to complete ticket PROJ-456. I submitted a request to the vendor portal on Monday (July 12) but have not received a response after three business days.

Impact: I cannot finish the payment integration task. This blocks the sprint goal for Q3.

What I have tried:
- Submitted the vendor portal request on July 12
- Sent a follow-up email to vendor support on July 14
- Asked in the #devops Slack channel — no one has a contact there

I need help finding the right person to escalate this to, either at our company or at the vendor.

Is there anything you can do to unblock this?

Thanks,
[Tu nombre]`,
        notesEn:
          "When escalating a blocker, show that you tried to resolve it yourself first. Give the manager the context they need to act: what you need, how long you have been blocked, the impact, and what you have already tried.",
        notesEs:
          "Al escalar un bloqueo, demuestra que intentaste resolverlo por tu cuenta primero. Dale al manager el contexto que necesita para actuar: que necesitas, cuanto tiempo llevas bloqueado, el impacto y lo que ya has intentado.",
      },
      {
        id: "sprint-update",
        situationEn: "6. Sprint update to stakeholders",
        situationEs: "6. Actualizacion de sprint para stakeholders",
        subject: "Sprint 24 update: payment integration — week 2 of 2",
        body: `Hi all,

Here is the week 2 update for the payment integration project.

Progress this week:
- The checkout flow redesign is live in staging and passing QA. We are on track to release to production on Friday.
- The refund API is complete and integrated. Users will be able to request refunds directly from the order page.
- We resolved the blocking issue with third-party API credentials (thank you, Sarah, for the quick escalation).

What is still in progress:
- Performance testing for the new checkout flow is ongoing. We expect results by Thursday.

Risks:
- We are waiting on legal review of the new refund policy copy. If this is delayed past Wednesday, the production release may shift to next week.

Next update: end of next sprint (July 29).

Let me know if you have any questions.

[Tu nombre]`,
        notesEn:
          "Sprint updates to stakeholders should use business language, not technical jargon. Translate your work into outcomes: what is ready, what is not, and what could affect the timeline. Keep it short.",
        notesEs:
          "Las actualizaciones de sprint para stakeholders deben usar lenguaje de negocio, no jerga tecnica. Traduce tu trabajo en resultados: que esta listo, que no lo esta y que podria afectar al plazo. Mantenlo breve.",
      },
    ] as EmailScenario[],

    vocabTitle: "Developer email vocabulary",
    vocabSubtitle: "Vocabulario de email para developers",
    vocabBody:
      "Estos terminos aparecen constantemente en los emails de trabajo de los developers. Aprender la version en ingles te hara escribir mas rapido y sonar mas natural.",
    vocab: [
      {
        term: "to flag",
        es: "señalar, avisar",
        example: "I wanted to flag a blocker that is affecting this sprint.",
      },
      {
        term: "to unblock",
        es: "desbloquear",
        example: "Is there anything you can do to unblock this?",
      },
      {
        term: "impact",
        es: "impacto, consecuencia",
        example: "Impact: users are unable to complete purchases.",
      },
      {
        term: "rollback plan",
        es: "plan de rollback, plan de vuelta atras",
        example: "Rollback plan: we will revert to the previous version if errors spike.",
      },
      {
        term: "post-mortem",
        es: "analisis posterior al incidente",
        example: "I will send a post-mortem report by end of day tomorrow.",
      },
      {
        term: "on track",
        es: "en camino, sin retrasos",
        example: "We are on track to release to production on Friday.",
      },
      {
        term: "at risk",
        es: "en riesgo",
        example: "The release date is at risk if legal review is delayed.",
      },
      {
        term: "to escalate",
        es: "escalar, llevar a un nivel superior",
        example: "I need to escalate this to get it resolved quickly.",
      },
      {
        term: "breaking change",
        es: "cambio que rompe compatibilidad",
        example: "There are no breaking API changes in this release.",
      },
      {
        term: "dependency",
        es: "dependencia (de otro equipo o tarea)",
        example: "We have a dependency on the legal team for the policy copy.",
      },
    ] as VocabRow[],

    mistakesTitle: "Common mistakes in developer emails",
    mistakesSubtitle: "Errores comunes en emails de developers",
    mistakesBody:
      "Estos errores hacen que tus emails sean mas dificiles de responder. Evitalos y conseguiras respuestas mas rapidas y claras.",
    mistakes: [
      {
        wrong: "Subject: Question",
        right: "Subject: Question about deployment schedule for next Tuesday",
        noteEn: "A vague subject line makes people open the email without knowing why. Be specific.",
        noteEs: "Un asunto vago hace que la gente abra el email sin saber por que. Se especifico.",
      },
      {
        wrong: "Hi, I have a problem with the API and I need help can you help me?",
        right:
          "Hi [Name], I am getting a 403 error when calling the /orders endpoint. I have already checked my credentials and they seem correct. Could you take a look when you have a moment?",
        noteEn:
          "State the problem precisely. Include what you already tried. Make the request specific.",
        noteEs:
          "Describe el problema con precision. Incluye lo que ya intentaste. Haz la peticion especifica.",
      },
      {
        wrong: "The system crashed because the DevOps team pushed a bad config.",
        right:
          "The deployment at 14:15 UTC introduced a configuration change that caused the service to fail. We are investigating the root cause.",
        noteEn:
          "Avoid assigning blame in incident emails. State facts. You can do root cause analysis later.",
        noteEs:
          "Evita asignar culpa en emails de incidentes. Describe los hechos. El analisis de causa raiz viene despues.",
      },
      {
        wrong: "Please review my PR.",
        right:
          "Could you review this PR? It adds rate limiting to the API. Focus on the middleware logic in src/middleware/rateLimiter.ts. The review should take about 15 minutes.",
        noteEn:
          "Give context in every code review request. What does it do? What should they look at? How long will it take?",
        noteEs:
          "Da contexto en cada solicitud de revision. Que hace? Que deben mirar? Cuanto tiempo llevara?",
      },
    ],

    tipsTitle: "Five tips for better developer emails in English",
    tipsSubtitle: "Cinco consejos para escribir mejores emails de trabajo en ingles",
    tips: [
      "Escribe el asunto al final. Una vez que sabes lo que escribiste, puedes resumirlo en una linea.",
      "Usa bullet points para listas de hechos, cambios o pasos. Los parrafos ocultan informacion. Las viñetas la exponen.",
      "Empieza por lo mas importante. Las personas ocupadas leen la primera frase y deciden si siguen leyendo.",
      "Si necesitas algo para una fecha concreta, dilo explicitamente: 'I need this by Thursday EOD.' No asumas que el lector lo va a adivinar.",
      "Lee tu email una vez antes de enviarlo y preguntate: si recibiera esto, sabria exactamente que hacer a continuacion? Si no, revisalo.",
    ],

    relatedTitle: "Articulos relacionados",
    related: [
      {
        href: "/emails-in-english",
        tag: "Guide",
        title: "Writing Professional Emails in English",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "Ingles para Programadores: La Guia Completa",
      },
      {
        href: "/standup-phrases",
        tag: "Vocabulary",
        title: "50 English Phrases for Your Daily Standup",
      },
    ],
  },
} as const;

export default function EmailsDeTrabajoContent() {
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
                {para.includes("writing professional emails in English") ||
                para.includes("emails profesionales en ingles") ? (
                  <>
                    {lang === "es"
                      ? "Nota: esta guia se centra en escenarios especificos de developers. Si quieres el vocabulario general y los patrones de frases para emails profesionales, consulta el articulo sobre "
                      : "Note: this guide focuses on developer-specific scenarios. If you want the general vocabulary and phrase patterns for professional emails, see the companion article on "}
                    <Link
                      href="/emails-in-english"
                      className="text-[rgb(255,55,1)] font-semibold hover:underline"
                    >
                      {lang === "es"
                        ? "como escribir emails profesionales en ingles"
                        : "writing professional emails in English"}
                    </Link>
                    {lang === "es" ? "." : "."}
                  </>
                ) : (
                  para
                )}
              </p>
            ))}
          </section>

          {/* Email Scenarios */}
          <section id="scenarios">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.scenariosTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-6">
                {C.scenariosSubtitle}
              </p>
            )}
            <div className="space-y-10 mt-6">
              {C.scenarios.map((scenario) => (
                <div key={scenario.id} id={scenario.id} className="scroll-mt-8">
                  <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-1">
                    {scenario.situationEn}
                  </h3>
                  {lang === "es" && (
                    <p className="text-[17px] font-semibold text-neutral-400 italic mb-4">
                      {scenario.situationEs}
                    </p>
                  )}
                  <div className="border border-neutral-200 rounded-2xl overflow-hidden">
                    <div className="bg-neutral-50 border-b border-neutral-200 px-5 py-3">
                      <span className="text-[12px] font-bold uppercase tracking-wide text-neutral-400 mr-2">
                        Subject:
                      </span>
                      <span className="text-[14px] font-semibold text-[#1a1a1a]">
                        {scenario.subject}
                      </span>
                    </div>
                    <pre className="px-5 py-5 text-[14px] text-[#1a1a1a] leading-relaxed whitespace-pre-wrap font-mono bg-white">
                      {scenario.body}
                    </pre>
                  </div>
                  <div className="mt-3 flex gap-2 items-start">
                    <span className="text-[12px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] shrink-0 mt-0.5">
                      {lang === "es" ? "Nota" : "Note"}:
                    </span>
                    <p className="text-[14px] text-neutral-500 leading-relaxed">
                      {lang === "es" ? scenario.notesEs : scenario.notesEn}
                    </p>
                  </div>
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
                  <p className="text-[14px] text-neutral-500 leading-relaxed mt-2 border-t border-neutral-100 pt-3">
                    {lang === "es" ? m.noteEs : m.noteEn}
                  </p>
                </div>
              ))}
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

          <BlogCTA />
          <BlogAuthor />
        </div>
      </main>
      <Footer />
    </>
  );
}
