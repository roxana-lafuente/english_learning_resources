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
    eyebrow: "Technical English guide",
    title: "How to Explain a Bug in English",
    subtitle:
      "The vocabulary, sentence structures, and templates you need to explain bugs clearly in standups, tickets, Slack, and code reviews.",

    introBody:
      "Bugs block the team. And unclear bug reports block the team even longer.\n\nWhen you work on an international team, you need to explain a bug in English quickly and precisely. Whether it is a 15-second standup update, a Jira ticket, or a Slack message to a senior engineer, the words you choose matter.\n\nThis guide gives you the vocabulary and sentence structures to explain bugs like a professional.",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Every bug explanation has five parts: what you expected, what happened, where it occurs, how to reproduce it, and its severity.",
      "Use severity labels (P0, P1, P2) to help your team prioritize without drama.",
      "When talking to non-technical stakeholders, describe the user impact, not the technical cause.",
      "In standups, name the type of bug and its current status: investigating, reproduced, or fixed.",
      "Specific language beats vague language: 'null reference in CartService.checkout()' beats 'there is a bug in the code'.",
    ],

    sectionAnatomyTitle: "The anatomy of a bug report",
    sectionAnatomySubtitle: "Partes de un buen reporte de bug",
    sectionAnatomyBody:
      "Every bug explanation has the same structure, whether you are saying it out loud or writing it in a ticket. If you include all five parts, your teammates can understand and fix the bug faster.",
    anatomyParts: [
      {
        label: "What you expected to happen",
        phrases: [
          "I expected the form to submit successfully.",
          "The button should redirect the user to the dashboard.",
          "I expected the API to return a 200 status.",
        ],
      },
      {
        label: "What actually happened",
        phrases: [
          "Instead, the page returned a 500 error.",
          "What actually happened is that the app crashed.",
          "The user sees a blank screen instead of the results.",
        ],
      },
      {
        label: "Steps to reproduce",
        phrases: [
          "To reproduce: log in as a regular user, go to Settings, and click Save.",
          "You can reproduce this by opening the app on iOS 17 with a slow connection.",
          "Steps to reproduce: 1) Add more than 10 items to the cart, 2) Click Checkout.",
        ],
      },
      {
        label: "Environment / context",
        phrases: [
          "This happens on Chrome 124 on macOS.",
          "I can reproduce it on the staging environment but not locally.",
          "It only happens when the user is not logged in.",
        ],
      },
      {
        label: "Severity / impact",
        phrases: [
          "This is blocking all users from checking out.",
          "It affects around 10% of mobile users.",
          "It is a visual issue and does not affect functionality.",
        ],
      },
    ],

    sectionVocabTitle: "Vocabulary: the words you need",
    sectionVocabSubtitle: "El vocabulario que necesitas para hablar de bugs",
    sectionVocabBody:
      "These are the terms you will hear and use every week. Learn the definition and the example sentence. Then you will be ready.",
    vocabTable: [
      {
        term: "bug",
        translation: "error / fallo",
        definition: "An error in the code that causes unexpected behavior.",
        example: "There is a bug in the login flow that prevents users from resetting their password.",
      },
      {
        term: "defect",
        translation: "defecto",
        definition: "A flaw in the software that makes it behave incorrectly. More formal than 'bug'.",
        example: "QA logged three defects in the latest release.",
      },
      {
        term: "issue",
        translation: "problema / incidencia",
        definition: "A general term for a problem. Can be a bug, a task, or a feature request.",
        example: "Can you have a look at this issue? It is affecting the checkout page.",
      },
      {
        term: "regression",
        translation: "regresión",
        definition: "A bug that was not present before and appeared after a recent change.",
        example: "The new deploy introduced a regression in the payment flow.",
      },
      {
        term: "edge case",
        translation: "caso extremo / caso límite",
        definition: "An unusual situation that only happens under specific or rare conditions.",
        example: "This bug only appears as an edge case when the user has no internet connection.",
      },
      {
        term: "root cause",
        translation: "causa raíz",
        definition: "The original reason a bug exists, not just the visible symptom.",
        example: "I found the root cause: the timeout was set to zero in the config.",
      },
      {
        term: "workaround",
        translation: "solución temporal",
        definition: "A temporary fix that avoids the bug without solving it permanently.",
        example: "There is a workaround: refresh the page after saving.",
      },
      {
        term: "hotfix",
        translation: "hotfix / parche urgente",
        definition: "A quick fix deployed directly to production to resolve a critical bug.",
        example: "We pushed a hotfix to production this morning.",
      },
      {
        term: "reproducer",
        translation: "caso de reproducción",
        definition: "A minimal example or set of steps that reliably triggers the bug.",
        example: "I built a reproducer — you can see the bug in three steps.",
      },
      {
        term: "flaky test",
        translation: "test inestable",
        definition: "A test that sometimes passes and sometimes fails with no code change.",
        example: "This CI failure is a flaky test, not a real bug.",
      },
      {
        term: "stack trace",
        translation: "traza de pila / stack trace",
        definition: "The log showing which functions were called when an error occurred.",
        example: "Can you share the stack trace? I need to see where the error originates.",
      },
      {
        term: "deadlock",
        translation: "bloqueo mutuo / deadlock",
        definition: "A situation where two processes wait for each other and neither can proceed.",
        example: "We have a deadlock in the database — two transactions are waiting on each other.",
      },
      {
        term: "race condition",
        translation: "condición de carrera",
        definition: "A bug that depends on the timing of two processes running at the same time.",
        example: "I am blocked because of a race condition in the notification service.",
      },
      {
        term: "memory leak",
        translation: "fuga de memoria",
        definition: "A bug where the program keeps using memory but never releases it.",
        example: "The app slows down over time because of a memory leak in the image loader.",
      },
      {
        term: "off-by-one error",
        translation: "error de desplazamiento por uno",
        definition: "A bug caused by a loop or index starting or ending one position too early or too late.",
        example: "There is an off-by-one error in the pagination — the last item is missing.",
      },
    ],
    vocabTermCol: "Term",
    vocabTranslationCol: "Translation",
    vocabDefinitionCol: "Definition",
    vocabExampleCol: "Example",

    sectionStandupTitle: "Explaining a bug in a standup",
    sectionStandupSubtitle: "Cómo explicar un bug en el standup",
    sectionStandupBody:
      "The standup is 15 minutes. You need to be clear and brief. These phrases give you a template to fill in with your own bug.",
    standupPhrases: [
      {
        phrase: "I found a bug in the payment flow. It only happens when the user has an expired card.",
        note: "State where the bug is and when it appears.",
      },
      {
        phrase: "I am blocked because of a race condition in the notification service.",
        note: "Use 'blocked because of' to explain the reason clearly.",
      },
      {
        phrase: "I have a reproducer for the bug but I have not found the root cause yet.",
        note: "This shows progress without overpromising a fix.",
      },
      {
        phrase: "I am investigating a regression that appeared after yesterday's deploy.",
        note: "Use 'regression' when the bug appeared after a recent change.",
      },
      {
        phrase: "I fixed the bug from yesterday. It was an off-by-one error in the pagination.",
        note: "When the bug is fixed, name what it was.",
      },
      {
        phrase: "There is a flaky test in CI. I am checking if it is a real bug or just the test.",
        note: "Separate the flaky test from a real code problem.",
      },
      {
        phrase: "I found a memory leak in the image loader. It slows down the app after 10 minutes.",
        note: "Include the visible impact so the team understands urgency.",
      },
      {
        phrase: "I need someone from the backend team to look at this. It might be a deadlock.",
        note: "Ask for help specifically and name the type of issue.",
      },
    ],
    standupLinksTitle: "Practice standup English:",
    standupLinks: [
      { href: "/standup-phrases", label: "50 English phrases for your daily standup" },
      { href: "/a1/daily-standup", label: "Daily standup exercises (A1)" },
    ],

    sectionTicketTitle: "Explaining a bug in a ticket or Slack",
    sectionTicketSubtitle: "Cómo explicar un bug en un ticket o en Slack",
    sectionTicketBody:
      "Written bug reports need more detail than a standup update. Here is a full example of a GitHub issue or Jira ticket, with each part labeled.",
    ticketLabel: "Example ticket",
    ticket: {
      summary: "Checkout button disabled when cart has more than 10 items",
      stepsToReproduce: [
        "Log in as a registered user.",
        "Add 11 or more items to the cart.",
        "Go to the cart page.",
        "Observe that the 'Checkout' button is disabled.",
      ],
      expectedBehavior:
        "The Checkout button should be enabled as long as the cart is not empty.",
      actualBehavior:
        "The Checkout button is disabled and the user cannot complete the purchase.",
      environment: "Chrome 124 on macOS 14. Also reproduced on Firefox 125.",
      severity: "High — this blocks a significant portion of users from completing a purchase.",
    },
    ticketSummaryLabel: "Summary",
    ticketStepsLabel: "Steps to reproduce",
    ticketExpectedLabel: "Expected behavior",
    ticketActualLabel: "Actual behavior",
    ticketEnvLabel: "Environment",
    ticketSeverityLabel: "Severity",

    sectionNonTechnicalTitle: "Explaining a bug to a non-technical person",
    sectionNonTechnicalSubtitle: "Cómo explicar un bug a alguien no técnico",
    sectionNonTechnicalBody:
      "When you talk to a product manager, a stakeholder, or a customer, avoid technical jargon. Focus on what the user cannot do, not on what caused the code to fail.",
    nonTechnicalExamples: [
      {
        technical: "There is a null pointer exception in the checkout service when the cart exceeds the item limit in the session object.",
        simple: "The checkout button stops working when the cart has more than 10 items. Customers cannot complete their purchase.",
        note: "Remove the cause. Keep the impact and the user action.",
      },
      {
        technical: "The authentication token is not being refreshed after the JWT expiry window, causing a 401 on subsequent API calls.",
        simple: "Users get logged out unexpectedly after about an hour. They have to log in again to continue.",
        note: "Replace the technical mechanism with what the user experiences.",
      },
      {
        technical: "There is a race condition between the payment callback and the order status update.",
        simple: "Sometimes an order is marked as failed even though the payment went through. The customer is charged but cannot access their order.",
        note: "Lead with the user impact, especially if it involves money.",
      },
    ],
    technicalLabel: "Technical version",
    simpleLabel: "Plain English version",
    noteLabel: "Why it works",

    sectionSeverityTitle: "Describing severity in English",
    sectionSeveritySubtitle: "Cómo describir la urgencia de un bug en inglés",
    sectionSeverityBody:
      "Using the right severity language helps the team prioritize without drama. Here are common severity levels with example phrases.",
    severityLevels: [
      {
        level: "Critical / P0",
        color: "red" as const,
        phrases: [
          "This is blocking all users from logging in. We need to fix this now.",
          "Production is down. This is a P0.",
          "This is a critical bug — it is causing data loss.",
        ],
      },
      {
        level: "High / P1",
        color: "orange" as const,
        phrases: [
          "This affects around 20% of users on mobile. We should fix it in this sprint.",
          "This is a high-priority issue. It is blocking checkout for users with large carts.",
          "I would classify this as P1 — it is not down but it is hurting conversions.",
        ],
      },
      {
        level: "Medium / P2",
        color: "yellow" as const,
        phrases: [
          "This is a visual bug on the settings page. It does not affect functionality.",
          "This is medium priority. It is inconvenient but there is a workaround.",
          "It is P2 — we should fix it, but it is not blocking anything.",
        ],
      },
      {
        level: "Low / P3",
        color: "green" as const,
        phrases: [
          "This is a minor typo in an error message. We can fix it when we have time.",
          "Low priority — cosmetic only.",
          "This is a P3. Nice to fix, but it is not urgent.",
        ],
      },
    ],
    severityLinksTitle: "Learn more about blocking vs optional in code reviews:",
    severityLinks: [
      { href: "/code-review-comments", label: "Code review comments: blocking, nits, and suggestions" },
    ],

    sectionMistakesTitle: "Common mistakes when explaining bugs in English",
    sectionMistakesSubtitle: "Errores comunes al explicar bugs en inglés",
    sectionMistakesBody:
      "These are mistakes many developers make when switching from Spanish to English. The fix is usually more specific language.",
    mistakes: [
      {
        wrong: "The bug is in the code.",
        right: "There is a null reference bug in the CartService.checkout() method.",
        note: "Too vague. Name the location and the type of bug.",
      },
      {
        wrong: "It's not my bug.",
        right: "This might be coming from the auth service, not our code.",
        note: "'It is not my bug' sounds defensive. Point to the source instead.",
      },
      {
        wrong: "I don't know why.",
        right: "I have not found the root cause yet, but I am investigating.",
        note: "Show that you are working on it. 'I do not know' with no follow-up sounds like giving up.",
      },
      {
        wrong: "There is an error in production.",
        right: "There is a bug in production that is preventing users from logging in.",
        note: "'Error' can mean a compile error, a runtime exception, or a user error. Use 'bug' for unexpected behavior in working code.",
      },
      {
        wrong: "The thing is broken.",
        right: "The file upload feature is not working on Safari 17.",
        note: "Name the specific feature and the environment where it breaks.",
      },
    ],
    wrongLabel: "Avoid",
    rightLabel: "Better",

    sectionPracticeTitle: "Keep practicing",
    sectionPracticeSubtitle: "Sigue practicando",
    sectionPracticeBody:
      "Understanding the vocabulary is just the first step. Practice using these phrases until they come naturally.",
    practiceLinks: [
      { href: "/a1/talking-about-code", label: "Talking about code exercises (A1)" },
      { href: "/a1/daily-standup", label: "Daily standup exercises (A1)" },
      { href: "/practice/developer-vocabulary", label: "Developer vocabulary practice" },
      { href: "/standup-phrases", label: "50 English phrases for your daily standup" },
      { href: "/code-review-comments", label: "Code review comments in English" },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés técnico",
    title: "Cómo Explicar un Bug en Inglés",
    subtitle:
      "El vocabulario, las estructuras y las plantillas que necesitas para explicar bugs con claridad en standups, tickets, Slack y code reviews.",

    introBody:
      "Los bugs bloquean al equipo. Y los reportes poco claros bloquean al equipo todavía más tiempo.\n\nCuando trabajas en un equipo internacional, necesitas explicar un bug en inglés de forma rápida y precisa. Ya sea en un standup de 15 segundos, un ticket de Jira o un mensaje de Slack a un senior engineer, las palabras que eliges importan.\n\nEsta guía te da el vocabulario y las estructuras para explicar bugs como un profesional.",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Todo reporte de bug tiene cinco partes: qué esperabas, qué pasó, dónde ocurre, cómo reproducirlo y su gravedad.",
      "Usa etiquetas de severidad (P0, P1, P2) para ayudar a tu equipo a priorizar sin dramatismos.",
      "Al hablar con stakeholders no técnicos, describe el impacto para el usuario, no la causa técnica.",
      "En los standups, nombra el tipo de bug y su estado actual: investigando, reproducido o arreglado.",
      "El lenguaje específico supera al vago: 'null reference in CartService.checkout()' es mejor que 'hay un bug en el código'.",
    ],

    sectionAnatomyTitle: "The anatomy of a bug report",
    sectionAnatomySubtitle: "Partes de un buen reporte de bug",
    sectionAnatomyBody:
      "Todo reporte de bug tiene la misma estructura, tanto si lo dices en voz alta como si lo escribes en un ticket. Si incluyes las cinco partes, tu equipo puede entender y arreglar el bug más rápido.",
    anatomyParts: [
      {
        label: "Lo que esperabas que ocurriera (Expected behavior)",
        phrases: [
          "I expected the form to submit successfully.",
          "The button should redirect the user to the dashboard.",
          "I expected the API to return a 200 status.",
        ],
      },
      {
        label: "Lo que ocurrió en realidad (Actual behavior)",
        phrases: [
          "Instead, the page returned a 500 error.",
          "What actually happened is that the app crashed.",
          "The user sees a blank screen instead of the results.",
        ],
      },
      {
        label: "Pasos para reproducirlo (Steps to reproduce)",
        phrases: [
          "To reproduce: log in as a regular user, go to Settings, and click Save.",
          "You can reproduce this by opening the app on iOS 17 with a slow connection.",
          "Steps to reproduce: 1) Add more than 10 items to the cart, 2) Click Checkout.",
        ],
      },
      {
        label: "Entorno / contexto (Environment)",
        phrases: [
          "This happens on Chrome 124 on macOS.",
          "I can reproduce it on the staging environment but not locally.",
          "It only happens when the user is not logged in.",
        ],
      },
      {
        label: "Gravedad / impacto (Severity / impact)",
        phrases: [
          "This is blocking all users from checking out.",
          "It affects around 10% of mobile users.",
          "It is a visual issue and does not affect functionality.",
        ],
      },
    ],

    sectionVocabTitle: "Vocabulary: the words you need",
    sectionVocabSubtitle: "El vocabulario que necesitas para hablar de bugs",
    sectionVocabBody:
      "Estos son los términos que escucharás y usarás cada semana. Aprende la definición y la frase de ejemplo. Después estarás listo.",
    vocabTable: [
      {
        term: "bug",
        translation: "error / fallo",
        definition: "An error in the code that causes unexpected behavior.",
        example: "There is a bug in the login flow that prevents users from resetting their password.",
      },
      {
        term: "defect",
        translation: "defecto",
        definition: "A flaw in the software that makes it behave incorrectly. More formal than 'bug'.",
        example: "QA logged three defects in the latest release.",
      },
      {
        term: "issue",
        translation: "problema / incidencia",
        definition: "A general term for a problem. Can be a bug, a task, or a feature request.",
        example: "Can you have a look at this issue? It is affecting the checkout page.",
      },
      {
        term: "regression",
        translation: "regresión",
        definition: "A bug that was not present before and appeared after a recent change.",
        example: "The new deploy introduced a regression in the payment flow.",
      },
      {
        term: "edge case",
        translation: "caso extremo / caso límite",
        definition: "An unusual situation that only happens under specific or rare conditions.",
        example: "This bug only appears as an edge case when the user has no internet connection.",
      },
      {
        term: "root cause",
        translation: "causa raíz",
        definition: "The original reason a bug exists, not just the visible symptom.",
        example: "I found the root cause: the timeout was set to zero in the config.",
      },
      {
        term: "workaround",
        translation: "solución temporal",
        definition: "A temporary fix that avoids the bug without solving it permanently.",
        example: "There is a workaround: refresh the page after saving.",
      },
      {
        term: "hotfix",
        translation: "hotfix / parche urgente",
        definition: "A quick fix deployed directly to production to resolve a critical bug.",
        example: "We pushed a hotfix to production this morning.",
      },
      {
        term: "reproducer",
        translation: "caso de reproducción",
        definition: "A minimal example or set of steps that reliably triggers the bug.",
        example: "I built a reproducer — you can see the bug in three steps.",
      },
      {
        term: "flaky test",
        translation: "test inestable",
        definition: "A test that sometimes passes and sometimes fails with no code change.",
        example: "This CI failure is a flaky test, not a real bug.",
      },
      {
        term: "stack trace",
        translation: "traza de pila / stack trace",
        definition: "The log showing which functions were called when an error occurred.",
        example: "Can you share the stack trace? I need to see where the error originates.",
      },
      {
        term: "deadlock",
        translation: "bloqueo mutuo / deadlock",
        definition: "A situation where two processes wait for each other and neither can proceed.",
        example: "We have a deadlock in the database — two transactions are waiting on each other.",
      },
      {
        term: "race condition",
        translation: "condición de carrera",
        definition: "A bug that depends on the timing of two processes running at the same time.",
        example: "I am blocked because of a race condition in the notification service.",
      },
      {
        term: "memory leak",
        translation: "fuga de memoria",
        definition: "A bug where the program keeps using memory but never releases it.",
        example: "The app slows down over time because of a memory leak in the image loader.",
      },
      {
        term: "off-by-one error",
        translation: "error de desplazamiento por uno",
        definition: "A bug caused by a loop or index starting or ending one position too early or too late.",
        example: "There is an off-by-one error in the pagination — the last item is missing.",
      },
    ],
    vocabTermCol: "Término",
    vocabTranslationCol: "Traducción",
    vocabDefinitionCol: "Definición",
    vocabExampleCol: "Ejemplo",

    sectionStandupTitle: "Explaining a bug in a standup",
    sectionStandupSubtitle: "Cómo explicar un bug en el standup",
    sectionStandupBody:
      "El standup dura 15 minutos. Tienes que ser claro y breve. Estas frases te dan una plantilla que puedes rellenar con tu propio bug.",
    standupPhrases: [
      {
        phrase: "I found a bug in the payment flow. It only happens when the user has an expired card.",
        note: "Di dónde está el bug y cuándo aparece.",
      },
      {
        phrase: "I am blocked because of a race condition in the notification service.",
        note: "Usa 'blocked because of' para explicar el motivo con claridad.",
      },
      {
        phrase: "I have a reproducer for the bug but I have not found the root cause yet.",
        note: "Muestra progreso sin prometer más de lo que puedes cumplir.",
      },
      {
        phrase: "I am investigating a regression that appeared after yesterday's deploy.",
        note: "Usa 'regression' cuando el bug apareció tras un cambio reciente.",
      },
      {
        phrase: "I fixed the bug from yesterday. It was an off-by-one error in the pagination.",
        note: "Cuando el bug está arreglado, di qué era.",
      },
      {
        phrase: "There is a flaky test in CI. I am checking if it is a real bug or just the test.",
        note: "Separa el flaky test de un problema real en el código.",
      },
      {
        phrase: "I found a memory leak in the image loader. It slows down the app after 10 minutes.",
        note: "Incluye el impacto visible para que el equipo entienda la urgencia.",
      },
      {
        phrase: "I need someone from the backend team to look at this. It might be a deadlock.",
        note: "Pide ayuda de forma específica y nombra el tipo de problema.",
      },
    ],
    standupLinksTitle: "Practica tu inglés en standups:",
    standupLinks: [
      { href: "/standup-phrases", label: "50 frases en inglés para tu daily standup" },
      { href: "/a1/daily-standup", label: "Ejercicios de daily standup (A1)" },
    ],

    sectionTicketTitle: "Explaining a bug in a ticket or Slack",
    sectionTicketSubtitle: "Cómo explicar un bug en un ticket o en Slack",
    sectionTicketBody:
      "Los reportes escritos necesitan más detalle que una actualización en el standup. Aquí tienes un ejemplo completo de GitHub issue o ticket de Jira, con cada parte etiquetada.",
    ticketLabel: "Ejemplo de ticket",
    ticket: {
      summary: "Checkout button disabled when cart has more than 10 items",
      stepsToReproduce: [
        "Log in as a registered user.",
        "Add 11 or more items to the cart.",
        "Go to the cart page.",
        "Observe that the 'Checkout' button is disabled.",
      ],
      expectedBehavior:
        "The Checkout button should be enabled as long as the cart is not empty.",
      actualBehavior:
        "The Checkout button is disabled and the user cannot complete the purchase.",
      environment: "Chrome 124 on macOS 14. Also reproduced on Firefox 125.",
      severity: "High — this blocks a significant portion of users from completing a purchase.",
    },
    ticketSummaryLabel: "Summary (resumen)",
    ticketStepsLabel: "Steps to reproduce (pasos para reproducir)",
    ticketExpectedLabel: "Expected behavior (comportamiento esperado)",
    ticketActualLabel: "Actual behavior (comportamiento real)",
    ticketEnvLabel: "Environment (entorno)",
    ticketSeverityLabel: "Severity (gravedad)",

    sectionNonTechnicalTitle: "Explaining a bug to a non-technical person",
    sectionNonTechnicalSubtitle: "Cómo explicar un bug a alguien no técnico",
    sectionNonTechnicalBody:
      "Cuando hablas con un product manager, un stakeholder o un cliente, evita el lenguaje técnico. Céntrate en lo que el usuario no puede hacer, no en qué falló en el código.",
    nonTechnicalExamples: [
      {
        technical: "There is a null pointer exception in the checkout service when the cart exceeds the item limit in the session object.",
        simple: "The checkout button stops working when the cart has more than 10 items. Customers cannot complete their purchase.",
        note: "Quita la causa. Quédate con el impacto y la acción del usuario.",
      },
      {
        technical: "The authentication token is not being refreshed after the JWT expiry window, causing a 401 on subsequent API calls.",
        simple: "Users get logged out unexpectedly after about an hour. They have to log in again to continue.",
        note: "Sustituye el mecanismo técnico por lo que el usuario experimenta.",
      },
      {
        technical: "There is a race condition between the payment callback and the order status update.",
        simple: "Sometimes an order is marked as failed even though the payment went through. The customer is charged but cannot access their order.",
        note: "Empieza por el impacto en el usuario, especialmente si implica dinero.",
      },
    ],
    technicalLabel: "Versión técnica",
    simpleLabel: "En inglés sencillo",
    noteLabel: "Por qué funciona",

    sectionSeverityTitle: "Describing severity in English",
    sectionSeveritySubtitle: "Cómo describir la urgencia de un bug en inglés",
    sectionSeverityBody:
      "Usar el lenguaje de gravedad correcto ayuda al equipo a priorizar sin dramatismos. Aquí tienes los niveles de gravedad más comunes con frases de ejemplo.",
    severityLevels: [
      {
        level: "Critical / P0",
        color: "red" as const,
        phrases: [
          "This is blocking all users from logging in. We need to fix this now.",
          "Production is down. This is a P0.",
          "This is a critical bug — it is causing data loss.",
        ],
      },
      {
        level: "High / P1",
        color: "orange" as const,
        phrases: [
          "This affects around 20% of users on mobile. We should fix it in this sprint.",
          "This is a high-priority issue. It is blocking checkout for users with large carts.",
          "I would classify this as P1 — it is not down but it is hurting conversions.",
        ],
      },
      {
        level: "Medium / P2",
        color: "yellow" as const,
        phrases: [
          "This is a visual bug on the settings page. It does not affect functionality.",
          "This is medium priority. It is inconvenient but there is a workaround.",
          "It is P2 — we should fix it, but it is not blocking anything.",
        ],
      },
      {
        level: "Low / P3",
        color: "green" as const,
        phrases: [
          "This is a minor typo in an error message. We can fix it when we have time.",
          "Low priority — cosmetic only.",
          "This is a P3. Nice to fix, but it is not urgent.",
        ],
      },
    ],
    severityLinksTitle: "Aprende más sobre blocking vs optional en code reviews:",
    severityLinks: [
      { href: "/code-review-comments", label: "Comentarios de code review: blocking, nits y sugerencias" },
    ],

    sectionMistakesTitle: "Common mistakes when explaining bugs in English",
    sectionMistakesSubtitle: "Errores comunes al explicar bugs en inglés",
    sectionMistakesBody:
      "Estos son errores que cometen muchos developers al cambiar del español al inglés. La solución suele ser usar un lenguaje más específico.",
    mistakes: [
      {
        wrong: "The bug is in the code.",
        right: "There is a null reference bug in the CartService.checkout() method.",
        note: "Demasiado vago. Nombra la ubicación y el tipo de bug.",
      },
      {
        wrong: "It's not my bug.",
        right: "This might be coming from the auth service, not our code.",
        note: "'It is not my bug' suena defensivo. Señala el origen en su lugar.",
      },
      {
        wrong: "I don't know why.",
        right: "I have not found the root cause yet, but I am investigating.",
        note: "Muestra que estás trabajando en ello. 'I do not know' sin seguimiento suena como rendirse.",
      },
      {
        wrong: "There is an error in production.",
        right: "There is a bug in production that is preventing users from logging in.",
        note: "'Error' puede significar un error de compilación, una excepción o un error del usuario. Usa 'bug' para comportamiento inesperado en código que funciona.",
      },
      {
        wrong: "The thing is broken.",
        right: "The file upload feature is not working on Safari 17.",
        note: "Nombra la funcionalidad específica y el entorno donde falla.",
      },
    ],
    wrongLabel: "Evita",
    rightLabel: "Mejor así",

    sectionPracticeTitle: "Keep practicing",
    sectionPracticeSubtitle: "Sigue practicando",
    sectionPracticeBody:
      "Entender el vocabulario es solo el primer paso. Practica usando estas frases hasta que salgan de forma natural.",
    practiceLinks: [
      { href: "/a1/talking-about-code", label: "Ejercicios de hablar sobre código (A1)" },
      { href: "/a1/daily-standup", label: "Ejercicios de daily standup (A1)" },
      { href: "/practice/developer-vocabulary", label: "Practica el vocabulario de developers" },
      { href: "/standup-phrases", label: "50 frases en inglés para tu daily standup" },
      { href: "/code-review-comments", label: "Comentarios de code review en inglés" },
    ],
  },
};

type SeverityColor = "red" | "orange" | "yellow" | "green";

const severityColorMap: Record<
  SeverityColor,
  { border: string; dot: string; bg: string; text: string; label: string }
> = {
  red: {
    border: "border-red-200",
    dot: "bg-red-500",
    bg: "bg-red-50",
    text: "text-red-700",
    label: "text-red-700",
  },
  orange: {
    border: "border-orange-200",
    dot: "bg-orange-500",
    bg: "bg-orange-50",
    text: "text-orange-700",
    label: "text-orange-700",
  },
  yellow: {
    border: "border-yellow-200",
    dot: "bg-yellow-400",
    bg: "bg-yellow-50",
    text: "text-yellow-800",
    label: "text-yellow-800",
  },
  green: {
    border: "border-green-200",
    dot: "bg-green-500",
    bg: "bg-green-50",
    text: "text-green-800",
    label: "text-green-800",
  },
};

export default function ComoExplicarUnBugContent() {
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

          {/* Section 1: Anatomy */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionAnatomyTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionAnatomySubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionAnatomyBody}</p>
            <div className="space-y-6">
              {C.anatomyParts.map((part, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{part.label}</h3>
                  <ul className="space-y-2">
                    {part.phrases.map((phrase, j) => (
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

          {/* Section 2: Vocabulary table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionVocabTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionVocabSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionVocabBody}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-3 text-gray-500 font-semibold uppercase tracking-wide text-xs whitespace-nowrap">
                      {C.vocabTermCol}
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-semibold uppercase tracking-wide text-xs whitespace-nowrap">
                      {C.vocabTranslationCol}
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.vocabDefinitionCol}
                    </th>
                    <th className="text-left py-3 px-3 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.vocabExampleCol}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.vocabTable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-3 font-mono font-semibold text-gray-800 whitespace-nowrap align-top">
                        {row.term}
                      </td>
                      <td className="py-3 px-3 text-gray-500 whitespace-nowrap align-top text-xs">
                        {row.translation}
                      </td>
                      <td className="py-3 px-3 text-gray-600 align-top">{row.definition}</td>
                      <td className="py-3 px-3 text-gray-600 align-top italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Standup */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionStandupTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionStandupSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionStandupBody}</p>
            <div className="space-y-4">
              {C.standupPhrases.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-5">
                  <p className="font-mono text-sm text-gray-800 bg-gray-50 rounded-lg px-4 py-3 mb-3">
                    &quot;{item.phrase}&quot;
                  </p>
                  <p className="text-sm text-gray-500 italic">{item.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.standupLinksTitle}</p>
              <ul className="space-y-2">
                {C.standupLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[rgb(255,55,1)] hover:underline font-medium text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 4: Ticket */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionTicketTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionTicketSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionTicketBody}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">
              {C.ticketLabel}
            </p>
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <div className="bg-gray-900 px-6 py-4">
                <p className="text-white font-semibold text-sm">{C.ticket.summary}</p>
              </div>
              <div className="divide-y divide-gray-100">
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketSummaryLabel}
                  </p>
                  <p className="text-gray-700 text-sm">{C.ticket.summary}</p>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketStepsLabel}
                  </p>
                  <ol className="list-decimal list-inside space-y-1">
                    {C.ticket.stepsToReproduce.map((step, i) => (
                      <li key={i} className="text-gray-700 text-sm">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketExpectedLabel}
                  </p>
                  <p className="text-gray-700 text-sm">{C.ticket.expectedBehavior}</p>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketActualLabel}
                  </p>
                  <p className="text-gray-700 text-sm">{C.ticket.actualBehavior}</p>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketEnvLabel}
                  </p>
                  <p className="text-gray-700 text-sm">{C.ticket.environment}</p>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                    {C.ticketSeverityLabel}
                  </p>
                  <p className="text-gray-700 text-sm">{C.ticket.severity}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Non-technical */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionNonTechnicalTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionNonTechnicalSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionNonTechnicalBody}</p>
            <div className="space-y-6">
              {C.nonTechnicalExamples.map((ex, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                      {C.technicalLabel}
                    </p>
                    <p className="text-sm font-mono bg-gray-50 rounded-lg px-4 py-3 text-gray-600">
                      &quot;{ex.technical}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.simpleLabel}
                    </p>
                    <p className="text-sm font-mono bg-green-50 rounded-lg px-4 py-3 text-green-800">
                      &quot;{ex.simple}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">{ex.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Severity */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionSeverityTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionSeveritySubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionSeverityBody}</p>
            <div className="space-y-6">
              {C.severityLevels.map((item, i) => {
                const c = severityColorMap[item.color];
                return (
                  <div key={i} className={`border ${c.border} rounded-2xl p-6`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${c.dot}`} />
                      <h3 className={`text-base font-semibold ${c.label}`}>{item.level}</h3>
                    </div>
                    <ul className="space-y-2">
                      {item.phrases.map((phrase, j) => (
                        <li
                          key={j}
                          className={`font-mono text-sm ${c.bg} rounded-lg px-4 py-2 ${c.text}`}
                        >
                          &quot;{phrase}&quot;
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">
                {C.severityLinksTitle}
              </p>
              <ul className="space-y-2">
                {C.severityLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[rgb(255,55,1)] hover:underline font-medium text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 7: Common mistakes */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionMistakesTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionMistakesSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionMistakesBody}</p>
            <div className="space-y-6">
              {C.mistakes.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-400 mb-1">
                      {C.wrongLabel}
                    </p>
                    <p className="text-sm font-mono bg-red-50 rounded-lg px-4 py-3 text-red-700">
                      &quot;{item.wrong}&quot;
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                      {C.rightLabel}
                    </p>
                    <p className="text-sm font-mono bg-green-50 rounded-lg px-4 py-3 text-green-800">
                      &quot;{item.right}&quot;
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 italic">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8: Keep practicing */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionPracticeTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionPracticeSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">{C.sectionPracticeBody}</p>
            <ul className="space-y-3">
              {C.practiceLinks.map((link) => (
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
