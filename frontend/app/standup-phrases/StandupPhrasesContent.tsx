"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import GlosarioTermsSection from "@/components/blog/GlosarioTermsSection";
import PracticeLinksSection from "@/components/blog/PracticeLinksSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

interface Phrase {
  template: string;
  examples?: string[];
}

interface Subsection {
  title: string;
  description: string;
  color: "green" | "yellow" | "red" | "blue" | "purple" | "gray";
  phrases: Phrase[];
}

interface Section {
  id: string;
  title: string;
  intro: string;
  subsections: Subsection[];
}

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Daily standup English guide",
    title: "50 English Phrases You Can Use Today in Your Daily Standup",
    subtitle:
      "A ready-to-use phrase bank organized by situation. Each phrase is a template: replace the blanks with your own task, feature, or ticket.",
    introBody:
      "The daily standup is 15 minutes, but it is the moment when your English is most visible to the whole team. You need to sound natural under mild pressure, with no time to prepare each sentence.\n\nThis is a phrase bank. Each phrase is a template with a blank you fill in. The examples next to each template show you what fits there. Bookmark it, practice it, use it.",
    labelExamples: "e.g.",
    sections: [
      {
        id: "yesterday",
        title: "Yesterday",
        intro:
          "Start with what you did yesterday. Your team needs to know if things moved forward, if something is still in progress, or if you were unavailable.",
        subsections: [
          {
            title: "I finished something",
            description:
              "Use this when you completed a task, closed a ticket, merged a PR, or shipped something. The key is to name what you finished and signal that it is done.",
            color: "green",
            phrases: [
              {
                template: "I finished the ____ yesterday.",
                examples: ["login page", "checkout flow", "settings screen", "analytics dashboard"],
              },
              {
                template: "I wrapped up the ____.",
                examples: ["authentication refactor", "database migration", "code review for the payments PR"],
              },
              {
                template: "I shipped the fix for ____.",
                examples: ["the cache bug", "the login error", "the broken pagination", "the timeout issue"],
              },
              {
                template: "I got the ____ working and opened a PR.",
                examples: ["feature", "integration", "payment flow", "search functionality"],
              },
              {
                template: "I merged the ____.",
                examples: ["database migration", "hotfix", "feature branch", "dependency update"],
              },
              {
                template: "I closed out the ticket for ____.",
                examples: ["the onboarding flow", "the password reset", "the email notifications"],
              },
              {
                template: "I finished earlier than expected, so I picked up ____.",
                examples: ["another ticket", "the next story", "the failing tests", "a code review"],
              },
              {
                template: "It is in review now.",
                examples: [],
              },
            ],
          },
          {
            title: "I did not finish it",
            description:
              "Use this when you worked on something but did not complete it. Be direct: say you did not finish, then say what is left or when you will continue. Do not over-explain or apologize.",
            color: "yellow",
            phrases: [
              {
                template: "I did not finish ____ yet. I am still working on it.",
                examples: ["the login page", "the refactor", "the tests", "the migration"],
              },
              {
                template: "____ took longer than expected. I will continue today.",
                examples: ["The refactor", "The migration", "The integration", "The investigation"],
              },
              {
                template: "I got most of it done. I just need to wrap up ____.",
                examples: ["the tests", "the documentation", "the edge cases", "the error handling"],
              },
              {
                template: "I made good progress but did not get to the end. I will finish ____ today.",
                examples: ["it", "the tests", "the last part", "the review"],
              },
              {
                template: "I ran out of time. I will pick it up this morning.",
                examples: [],
              },
              {
                template: "I was close but hit a blocker. More on that in a second.",
                examples: [],
              },
            ],
          },
          {
            title: "I kept working on the same thing",
            description:
              "Use this when you were doing the same thing as the day before and there is nothing new to report. It is the shortest update and that is fine.",
            color: "gray",
            phrases: [
              {
                template: "I continued working on ____.",
                examples: ["the refactor", "the integration tests", "the API design", "the migration"],
              },
              {
                template: "I was heads down on ____ all day.",
                examples: ["the authentication issue", "the performance bug", "the integration tests"],
              },
              {
                template: "I spent most of the day on ____. Still in progress.",
                examples: ["the API design", "the code review", "the migration", "the investigation"],
              },
              {
                template: "Nothing new to report. I was focused on ____.",
                examples: ["the same ticket", "the refactor", "the documentation"],
              },
            ],
          },
          {
            title: "I was not working",
            description:
              "Use this to explain why you have nothing to report. Keep it to one sentence. No need to justify or elaborate.",
            color: "gray",
            phrases: [
              { template: "I was out yesterday.", examples: [] },
              { template: "I was in meetings most of the day. No coding.", examples: [] },
              { template: "I had a day off.", examples: [] },
              { template: "I was at a training session.", examples: [] },
            ],
          },
        ],
      },
      {
        id: "today",
        title: "Today",
        intro:
          "Tell your team what you are going to do. Be specific enough that people can flag if there is a dependency or overlap, but do not list every detail.",
        subsections: [
          {
            title: "I have plans and goals",
            description:
              "Use this to say what you intend to do. Start with \"Today\" or \"I plan to\" to signal you are talking about now, not yesterday.",
            color: "blue",
            phrases: [
              {
                template: "Today I am going to start ____.",
                examples: ["the checkout flow", "the email notifications", "the admin panel", "the API integration"],
              },
              {
                template: "I plan to open a PR for ____ by end of day.",
                examples: ["the login page", "the refactor", "the bug fix", "the new feature"],
              },
              {
                template: "My goal for today is to ____.",
                examples: ["have a working prototype", "finish the tests", "review all open PRs", "get the feature merged"],
              },
              {
                template: "I am going to focus on ____ today.",
                examples: ["reviewing the open PRs", "writing the tests", "the backend side", "performance improvements"],
              },
              {
                template: "I want to finish ____ today.",
                examples: ["the tests", "the documentation", "the refactor", "the integration"],
              },
            ],
          },
          {
            title: "I have meetings",
            description:
              "Mention meetings when they will significantly reduce your coding time. Your team needs to know not to expect full output from you.",
            color: "blue",
            phrases: [
              {
                template: "I have ____ this ____, so my coding time will be limited.",
                examples: ["sprint planning / afternoon", "a design review / morning", "interviews / most of the day"],
              },
              {
                template: "I have a 1:1 with ____ at ____. I will work on ____ in between.",
                examples: ["my manager / 3pm / the ticket", "the tech lead / 2pm / the PR review"],
              },
              {
                template: "I have a few meetings but I will try to make progress on ____.",
                examples: ["the ticket", "the refactor", "the tests", "the PR review"],
              },
              {
                template: "Most of my day is meetings. I will pick up ____ tomorrow.",
                examples: ["the implementation", "the ticket", "the review"],
              },
            ],
          },
          {
            title: "I am debugging or investigating",
            description:
              "Use this when you do not have a clear deliverable for the day — just an investigation. It sets the right expectations: you may not have something concrete to show by end of day.",
            color: "blue",
            phrases: [
              {
                template: "I am going to investigate ____.",
                examples: ["the performance issue", "the login error", "why the tests are failing", "the memory leak"],
              },
              {
                template: "I need to dig into ____.",
                examples: ["the failing tests", "the memory leak", "the timeout issue", "the build failure"],
              },
              {
                template: "I am going to spend some time debugging ____.",
                examples: ["the login error", "the race condition", "the flaky test", "the production issue"],
              },
              {
                template: "I will look into the issue with ____.",
                examples: ["the third-party API", "the database", "the cache layer", "the auth service"],
              },
            ],
          },
          {
            title: "I need focus time",
            description:
              "Use this when you need uninterrupted time and want to signal that you may be slower to respond to messages. It helps your team plan around you.",
            color: "blue",
            phrases: [
              {
                template: "I am going to be heads down on ____ today.",
                examples: ["the refactor", "the implementation", "the migration", "the performance work"],
              },
              {
                template: "I need some focus time to finish ____. I will have it ready by ____.",
                examples: ["the implementation / end of day", "the tests / this afternoon", "the PR / lunchtime"],
              },
              {
                template: "Today is a deep work day for me. I will be focused on ____.",
                examples: ["the implementation", "the refactor", "the architecture design"],
              },
            ],
          },
        ],
      },
      {
        id: "future",
        title: "Coming up",
        intro:
          "Use this to give context beyond today. It helps your team see what is coming so they can flag dependencies early. Keep it brief.",
        subsections: [
          {
            title: "What comes next",
            description:
              "Mention what you plan to work on after your current task is done, or later in the week. One sentence is enough.",
            color: "purple",
            phrases: [
              {
                template: "Later this week I am planning to ____.",
                examples: ["start the deployment", "finish the integration", "pick up the refactor"],
              },
              {
                template: "Once ____ is merged I will move on to ____.",
                examples: ["this PR / the testing phase", "the migration / performance improvements", "the feature / the next ticket"],
              },
              {
                template: "I am aiming to have ____ ready by ____.",
                examples: ["the prototype / Thursday", "the PR / end of day", "the feature / Friday", "the fix / this afternoon"],
              },
              {
                template: "After this I will pick up ____.",
                examples: ["the next ticket in the sprint", "the notification system", "the API documentation"],
              },
              {
                template: "Once I get unblocked I will move fast on ____.",
                examples: ["this", "the integration", "the deployment"],
              },
            ],
          },
        ],
      },
      {
        id: "blockers",
        title: "Blockers",
        intro:
          "This is the most important part of the standup for your team. Be specific about what is blocked, what you are waiting for, and who can help. Do not skip this even if you think your blocker is minor.",
        subsections: [
          {
            title: "I am waiting for something",
            description:
              "Name the blocker clearly. Say what you are waiting for, who is responsible if relevant, and what the impact is on your work. The more specific you are, the faster someone can help.",
            color: "red",
            phrases: [
              {
                template: "I am blocked waiting for ____ on ____.",
                examples: ["feedback / the design", "approval / the PR", "a response / the API spec", "access / staging"],
              },
              {
                template: "I am waiting for ____ before I can continue.",
                examples: ["the backend API to be ready", "the design to be signed off", "the migration to run", "the PR to be approved"],
              },
              {
                template: "I need access to ____ to move forward.",
                examples: ["the staging environment", "the production logs", "the third-party API", "the repository"],
              },
              {
                template: "I am waiting for a PR review. If anyone has ____ minutes, I would appreciate it.",
                examples: ["10", "15", "5"],
              },
              {
                template: "I have a question about ____. I will reach out to ____ after the standup.",
                examples: ["the requirements / [Name]", "the API contract / the backend team", "the design / [Name]"],
              },
              {
                template: "I am blocked on ____. Waiting for their response.",
                examples: ["the third-party integration", "the security review", "the vendor"],
              },
              {
                template: "I need a decision on ____ before I can move forward.",
                examples: ["the architecture", "which approach to use", "the scope of the ticket", "the API design"],
              },
              {
                template: "I am stuck on ____. I might need some help after this.",
                examples: ["the database query", "the race condition", "the authentication flow"],
              },
            ],
          },
          {
            title: "No blockers",
            description:
              "Always say this explicitly if you have nothing blocked. It closes your standup update cleanly and confirms to the team that you are unblocked.",
            color: "green",
            phrases: [
              { template: "No blockers. I am good to go.", examples: [] },
              { template: "Nothing blocking me right now.", examples: [] },
              { template: "All clear on my side.", examples: [] },
            ],
          },
        ],
      },
    ] as Section[],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "The standup has three parts: what you did yesterday, what you are doing today, and what is blocking you.",
      "Specific language makes you sound senior: 'I finished the authentication refactor and opened a PR' beats 'I worked on the auth stuff'.",
      "Blockers should name the cause: 'I am blocked waiting for the API credentials from the infra team' is more useful than 'I am blocked'.",
      "Use 'I am still working on...' to signal ongoing work without making it sound like you are stuck.",
      "Templates help when you are nervous: fill in the blanks rather than improvising from scratch every morning.",
    ],
    seeAlsoTitle: "Keep learning",
    seeAlsoLinks: [
      { href: "/ingles-para-el-standup", label: "Standup English survival guide: what to say and how to handle moments when you do not understand" },
      { href: "/scrum", label: "Scrum English: full standup, sprint planning, retrospective guide" },
      { href: "/one-on-one-en-ingles", label: "How to Talk to Your Manager in English in 1-on-1s" },
      { href: "/negotiating-deadlines-in-english", label: "How to Negotiate Deadlines in English" },
      { href: "/english-for-developers", label: "English for Developers: the complete guide" },
      { href: "/code-review-comments", label: "Code review comments in English" },
      { href: "/emails-in-english", label: "Writing professional emails in English" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para el standup diario",
    title: "50 frases en inglés que puedes usar hoy mismo en tu daily standup",
    subtitle:
      "Un banco de frases listas para usar, organizadas por situación. Cada frase es una plantilla: reemplaza los espacios con tu propia tarea, feature o ticket.",
    introBody:
      "El daily standup dura 15 minutos, pero es el momento en que tu inglés es más visible para todo el equipo. Necesitas sonar natural bajo una ligera presión, sin tiempo para preparar cada frase.\n\nEsto es un banco de frases. Cada frase es una plantilla con un espacio en blanco que tú rellenas. Los ejemplos junto a cada plantilla te muestran qué encaja ahí. Guárdalo en favoritos, practica y úsalo.",
    labelExamples: "ej.",
    sections: [
      {
        id: "yesterday",
        title: "Ayer",
        intro:
          "Empieza por lo que hiciste ayer. Tu equipo necesita saber si las cosas avanzaron, si algo sigue en progreso o si no estuviste disponible.",
        subsections: [
          {
            title: "Terminé algo",
            description:
              "Úsalo cuando completaste una tarea, cerraste un ticket, hiciste merge de un PR o entregaste algo. Lo importante es nombrar qué terminaste y dejar claro que está hecho.",
            color: "green",
            phrases: [
              {
                template: "I finished the ____ yesterday.",
                examples: ["login page", "checkout flow", "settings screen", "analytics dashboard"],
              },
              {
                template: "I wrapped up the ____.",
                examples: ["authentication refactor", "database migration", "code review for the payments PR"],
              },
              {
                template: "I shipped the fix for ____.",
                examples: ["the cache bug", "the login error", "the broken pagination", "the timeout issue"],
              },
              {
                template: "I got the ____ working and opened a PR.",
                examples: ["feature", "integration", "payment flow", "search functionality"],
              },
              {
                template: "I merged the ____.",
                examples: ["database migration", "hotfix", "feature branch", "dependency update"],
              },
              {
                template: "I closed out the ticket for ____.",
                examples: ["the onboarding flow", "the password reset", "the email notifications"],
              },
              {
                template: "I finished earlier than expected, so I picked up ____.",
                examples: ["another ticket", "the next story", "the failing tests", "a code review"],
              },
              {
                template: "It is in review now.",
                examples: [],
              },
            ],
          },
          {
            title: "No terminé",
            description:
              "Úsalo cuando trabajaste en algo pero no lo completaste. Sé directo: di que no terminaste, luego di qué queda o cuándo continuarás. No te excuses ni des demasiadas explicaciones.",
            color: "yellow",
            phrases: [
              {
                template: "I did not finish ____ yet. I am still working on it.",
                examples: ["the login page", "the refactor", "the tests", "the migration"],
              },
              {
                template: "____ took longer than expected. I will continue today.",
                examples: ["The refactor", "The migration", "The integration", "The investigation"],
              },
              {
                template: "I got most of it done. I just need to wrap up ____.",
                examples: ["the tests", "the documentation", "the edge cases", "the error handling"],
              },
              {
                template: "I made good progress but did not get to the end. I will finish ____ today.",
                examples: ["it", "the tests", "the last part", "the review"],
              },
              {
                template: "I ran out of time. I will pick it up this morning.",
                examples: [],
              },
              {
                template: "I was close but hit a blocker. More on that in a second.",
                examples: [],
              },
            ],
          },
          {
            title: "Seguí trabajando en lo mismo",
            description:
              "Úsalo cuando hiciste lo mismo que el día anterior y no hay nada nuevo que reportar. Es el update más corto y eso está bien.",
            color: "gray",
            phrases: [
              {
                template: "I continued working on ____.",
                examples: ["the refactor", "the integration tests", "the API design", "the migration"],
              },
              {
                template: "I was heads down on ____ all day.",
                examples: ["the authentication issue", "the performance bug", "the integration tests"],
              },
              {
                template: "I spent most of the day on ____. Still in progress.",
                examples: ["the API design", "the code review", "the migration", "the investigation"],
              },
              {
                template: "Nothing new to report. I was focused on ____.",
                examples: ["the same ticket", "the refactor", "the documentation"],
              },
            ],
          },
          {
            title: "No estaba trabajando",
            description:
              "Úsalo para explicar por qué no tienes nada que reportar. Una frase es suficiente. No hace falta justificarse.",
            color: "gray",
            phrases: [
              { template: "I was out yesterday.", examples: [] },
              { template: "I was in meetings most of the day. No coding.", examples: [] },
              { template: "I had a day off.", examples: [] },
              { template: "I was at a training session.", examples: [] },
            ],
          },
        ],
      },
      {
        id: "today",
        title: "Hoy",
        intro:
          "Di a tu equipo qué vas a hacer. Sé lo suficientemente específico como para que la gente pueda señalar dependencias o solapamientos, pero sin entrar en cada detalle.",
        subsections: [
          {
            title: "Tengo planes y objetivos",
            description:
              "Úsalo para decir qué tienes previsto hacer. Empieza con \"Today\" o \"I plan to\" para indicar que estás hablando del presente, no del pasado.",
            color: "blue",
            phrases: [
              {
                template: "Today I am going to start ____.",
                examples: ["the checkout flow", "the email notifications", "the admin panel", "the API integration"],
              },
              {
                template: "I plan to open a PR for ____ by end of day.",
                examples: ["the login page", "the refactor", "the bug fix", "the new feature"],
              },
              {
                template: "My goal for today is to ____.",
                examples: ["have a working prototype", "finish the tests", "review all open PRs", "get the feature merged"],
              },
              {
                template: "I am going to focus on ____ today.",
                examples: ["reviewing the open PRs", "writing the tests", "the backend side", "performance improvements"],
              },
              {
                template: "I want to finish ____ today.",
                examples: ["the tests", "the documentation", "the refactor", "the integration"],
              },
            ],
          },
          {
            title: "Tengo reuniones",
            description:
              "Menciona las reuniones cuando vayan a reducir significativamente tu tiempo de código. Tu equipo necesita saber que no debe esperar el output habitual de ti.",
            color: "blue",
            phrases: [
              {
                template: "I have ____ this ____, so my coding time will be limited.",
                examples: ["sprint planning / afternoon", "a design review / morning", "interviews / most of the day"],
              },
              {
                template: "I have a 1:1 with ____ at ____. I will work on ____ in between.",
                examples: ["my manager / 3pm / the ticket", "the tech lead / 2pm / the PR review"],
              },
              {
                template: "I have a few meetings but I will try to make progress on ____.",
                examples: ["the ticket", "the refactor", "the tests", "the PR review"],
              },
              {
                template: "Most of my day is meetings. I will pick up ____ tomorrow.",
                examples: ["the implementation", "the ticket", "the review"],
              },
            ],
          },
          {
            title: "Voy a debuggear o investigar",
            description:
              "Úsalo cuando no tienes una entrega clara para el día, solo una investigación. Establece las expectativas correctas: puede que no tengas algo concreto que mostrar al final del día.",
            color: "blue",
            phrases: [
              {
                template: "I am going to investigate ____.",
                examples: ["the performance issue", "the login error", "why the tests are failing", "the memory leak"],
              },
              {
                template: "I need to dig into ____.",
                examples: ["the failing tests", "the memory leak", "the timeout issue", "the build failure"],
              },
              {
                template: "I am going to spend some time debugging ____.",
                examples: ["the login error", "the race condition", "the flaky test", "the production issue"],
              },
              {
                template: "I will look into the issue with ____.",
                examples: ["the third-party API", "the database", "the cache layer", "the auth service"],
              },
            ],
          },
          {
            title: "Necesito concentración",
            description:
              "Úsalo cuando necesitas tiempo sin interrupciones y quieres indicar que puede que tardes más en responder mensajes. Ayuda a tu equipo a planificarse.",
            color: "blue",
            phrases: [
              {
                template: "I am going to be heads down on ____ today.",
                examples: ["the refactor", "the implementation", "the migration", "the performance work"],
              },
              {
                template: "I need some focus time to finish ____. I will have it ready by ____.",
                examples: ["the implementation / end of day", "the tests / this afternoon", "the PR / lunchtime"],
              },
              {
                template: "Today is a deep work day for me. I will be focused on ____.",
                examples: ["the implementation", "the refactor", "the architecture design"],
              },
            ],
          },
        ],
      },
      {
        id: "future",
        title: "Lo que viene",
        intro:
          "Úsalo para dar contexto más allá de hoy. Ayuda a tu equipo a ver qué se avecina para poder señalar dependencias a tiempo. Sé breve.",
        subsections: [
          {
            title: "Qué sigue después",
            description:
              "Menciona en qué planeas trabajar después de tu tarea actual o más adelante en la semana. Una frase es suficiente.",
            color: "purple",
            phrases: [
              {
                template: "Later this week I am planning to ____.",
                examples: ["start the deployment", "finish the integration", "pick up the refactor"],
              },
              {
                template: "Once ____ is merged I will move on to ____.",
                examples: ["this PR / the testing phase", "the migration / performance improvements", "the feature / the next ticket"],
              },
              {
                template: "I am aiming to have ____ ready by ____.",
                examples: ["the prototype / Thursday", "the PR / end of day", "the feature / Friday", "the fix / this afternoon"],
              },
              {
                template: "After this I will pick up ____.",
                examples: ["the next ticket in the sprint", "the notification system", "the API documentation"],
              },
              {
                template: "Once I get unblocked I will move fast on ____.",
                examples: ["this", "the integration", "the deployment"],
              },
            ],
          },
        ],
      },
      {
        id: "blockers",
        title: "Blockers",
        intro:
          "Esta es la parte más importante del standup para tu equipo. Sé específico sobre qué está bloqueado, qué estás esperando y quién puede ayudar. No te la saltes aunque pienses que tu blocker es menor.",
        subsections: [
          {
            title: "Estoy esperando algo",
            description:
              "Nombra el blocker con claridad. Di qué estás esperando, quién es responsable si es relevante y cuál es el impacto en tu trabajo. Cuanto más específico seas, más rápido podrá alguien ayudarte.",
            color: "red",
            phrases: [
              {
                template: "I am blocked waiting for ____ on ____.",
                examples: ["feedback / the design", "approval / the PR", "a response / the API spec", "access / staging"],
              },
              {
                template: "I am waiting for ____ before I can continue.",
                examples: ["the backend API to be ready", "the design to be signed off", "the migration to run", "the PR to be approved"],
              },
              {
                template: "I need access to ____ to move forward.",
                examples: ["the staging environment", "the production logs", "the third-party API", "the repository"],
              },
              {
                template: "I am waiting for a PR review. If anyone has ____ minutes, I would appreciate it.",
                examples: ["10", "15", "5"],
              },
              {
                template: "I have a question about ____. I will reach out to ____ after the standup.",
                examples: ["the requirements / [Name]", "the API contract / the backend team", "the design / [Name]"],
              },
              {
                template: "I am blocked on ____. Waiting for their response.",
                examples: ["the third-party integration", "the security review", "the vendor"],
              },
              {
                template: "I need a decision on ____ before I can move forward.",
                examples: ["the architecture", "which approach to use", "the scope of the ticket", "the API design"],
              },
              {
                template: "I am stuck on ____. I might need some help after this.",
                examples: ["the database query", "the race condition", "the authentication flow"],
              },
            ],
          },
          {
            title: "Sin blockers",
            description:
              "Di esto siempre de forma explícita si no tienes nada bloqueado. Cierra tu update del standup de forma limpia y confirma al equipo que estás desbloqueado.",
            color: "green",
            phrases: [
              { template: "No blockers. I am good to go.", examples: [] },
              { template: "Nothing blocking me right now.", examples: [] },
              { template: "All clear on my side.", examples: [] },
            ],
          },
        ],
      },
    ] as Section[],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El standup tiene tres partes: qué hiciste ayer, qué haces hoy y qué te bloquea.",
      "El lenguaje específico suena a senior: 'I finished the authentication refactor and opened a PR' supera a 'I worked on the auth stuff'.",
      "Los blockers deben nombrar la causa: 'I am blocked waiting for the API credentials from the infra team' es más útil que 'I am blocked'.",
      "Usa 'I am still working on...' para indicar trabajo en curso sin parecer que estás atascado.",
      "Las plantillas ayudan cuando estás nervioso: rellena los huecos en lugar de improvisar desde cero cada mañana.",
    ],
    seeAlsoTitle: "Sigue aprendiendo",
    seeAlsoLinks: [
      { href: "/ingles-para-el-standup", label: "Guía de supervivencia para el standup en inglés: qué decir y cómo salir del paso cuando no entiendes" },
      { href: "/scrum", label: "Inglés para Scrum: standup completo, sprint planning, retrospectiva" },
      { href: "/one-on-one-en-ingles", label: "Cómo hablar con tu manager en inglés en las 1-1" },
      { href: "/negotiating-deadlines-in-english", label: "Cómo negociar plazos en inglés" },
      { href: "/english-for-developers", label: "Inglés para developers: la guía completa" },
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés" },
      { href: "/emails-in-english", label: "Cómo escribir emails profesionales en inglés" },
    ],
  },
};

const colorMap = {
  green:  { border: "border-green-100",  bg: "bg-green-50",  text: "text-green-800",  dot: "bg-green-500",  exBg: "bg-green-100",  exText: "text-green-700"  },
  yellow: { border: "border-yellow-100", bg: "bg-yellow-50", text: "text-yellow-800", dot: "bg-yellow-400", exBg: "bg-yellow-100", exText: "text-yellow-700" },
  red:    { border: "border-red-100",    bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500",    exBg: "bg-red-100",    exText: "text-red-600"    },
  blue:   { border: "border-blue-100",   bg: "bg-blue-50",   text: "text-blue-800",   dot: "bg-blue-500",   exBg: "bg-blue-100",   exText: "text-blue-700"   },
  purple: { border: "border-purple-100", bg: "bg-purple-50", text: "text-purple-800", dot: "bg-purple-500", exBg: "bg-purple-100", exText: "text-purple-700" },
  gray:   { border: "border-gray-100",   bg: "bg-gray-50",   text: "text-gray-700",   dot: "bg-gray-400",   exBg: "bg-gray-100",   exText: "text-gray-500"   },
};

const sectionIcons: Record<string, string> = {
  yesterday: "📅",
  today: "🎯",
  future: "🔜",
  blockers: "🚧",
};

export default function StandupPhrasesContent() {
  const { lang } = useLang();
  const C = content[lang];

  const totalPhrases = C.sections.reduce(
    (sum, s) => sum + s.subsections.reduce((s2, sub) => s2 + sub.phrases.length, 0),
    0,
  );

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
          <p className="text-xl text-gray-500 leading-relaxed mb-2">{C.subtitle}</p>
          <p className="text-sm text-gray-400 mb-8">{totalPhrases} phrases</p>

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
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">{para}</p>
            ))}
          </section>

          {/* Sections */}
          {C.sections.map((section) => (
            <section key={section.id} className="mb-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span>{sectionIcons[section.id]}</span>
                {section.title}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">{section.intro}</p>

              <div className="space-y-8">
                {section.subsections.map((sub, si) => {
                  const c = colorMap[sub.color];
                  return (
                    <div key={si} className={`border ${c.border} rounded-2xl p-6`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${c.dot}`} />
                        <h3 className="text-base font-semibold text-gray-900">{sub.title}</h3>
                      </div>
                      <p className="text-sm text-gray-500 mb-5 pl-5">{sub.description}</p>
                      <ul className="space-y-3">
                        {sub.phrases.map((phrase, pi) => (
                          <li key={pi}>
                            <p className={`font-mono text-sm ${c.bg} rounded-lg px-4 py-2.5 ${c.text} mb-1`}>
                              &quot;{phrase.template}&quot;
                            </p>
                            {phrase.examples && phrase.examples.length > 0 && (
                              <p className="text-xs text-gray-400 pl-4">
                                <span className="font-semibold">{C.labelExamples} </span>
                                {phrase.examples.join(", ")}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          <GlosarioTermsSection slugs={["standup", "blocker", "ticket"]} />

          {/* See also */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.seeAlsoTitle}</h2>
            <ul className="space-y-3">
              {C.seeAlsoLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[rgb(255,55,1)] hover:underline font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <PracticeLinksSection
            links={[
              { level: "A1", topicTitle: "Daily Standup", href: "/a1/daily-standup/blockers" },
              { level: "A2", topicTitle: "Daily Standup", href: "/a2/daily-standup/current-tasks" },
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
