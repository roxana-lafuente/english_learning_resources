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
    eyebrow: "Complete guide: English for programmers",
    title: "English for Programmers: The Complete Guide to Working at International Companies",
    subtitle:
      "Everything you need to know to use English confidently as a software developer, from daily standups to technical interviews.",

    introTitle: "Why English is not optional anymore for developers",
    introSubtitle: "Por qué el inglés ya no es opcional para los developers",
    introBody:
      "Ten years ago, you could be a great developer and work entirely in Spanish. Today, that is getting harder.\n\nGitHub is in English. Stack Overflow is in English. Most documentation, error messages, open-source projects, and best practices are written in English. If you work on a team with people from Argentina, Colombia, Spain, Brazil, and India, the shared language is English.\n\nThis is not about accent or perfection. It is about being able to participate, contribute, and grow in the global developer ecosystem.\n\nThis guide covers every situation where you need English as a developer, with practical examples, phrases, and links to deeper resources for each one.",

    tocTitle: "What is in this guide",
    toc: [
      { href: "#standups", label: "Daily Standups: what to say and how to say it" },
      { href: "#meetings", label: "Meetings and calls: participating with confidence" },
      { href: "#pull-requests", label: "Pull Requests: writing and reviewing code in English" },
      { href: "#emails", label: "Emails: professional communication in English" },
      { href: "#vocabulary", label: "Technical Vocabulary: the words you actually need" },
      { href: "#interviews", label: "Interviews: technical interviews in English" },
      { href: "#level", label: "Your English Level: where you are and where you need to go" },
      { href: "#grammar", label: "Grammar you actually need as a developer" },
      { href: "#practice", label: "Keep Practicing: exercises and resources" },
    ],

    standupTitle: "Daily Standups: What to Say and How to Say It",
    standupSubtitle: "Daily Standups: qué decir y cómo decirlo",
    standupBody:
      "The daily standup is 15 minutes, but it is the moment when your English is most visible to the whole team. You have to speak without preparation. You have to be clear and concise. And you have to do it every single day.\n\nThe good news: standups are highly structured. There are three questions you answer every time. Yesterday, today, blockers. Once you know the right phrases for each, the standup becomes predictable and manageable.",
    standupPhrases: [
      {
        label: "Reporting what you did yesterday",
        phrases: [
          "I finished the login page yesterday.",
          "I wrapped up the authentication refactor.",
          "I reviewed two pull requests.",
          "I spent most of the day on the database migration.",
        ],
      },
      {
        label: "Reporting what you are doing today",
        phrases: [
          "Today I am working on the payment integration.",
          "I am going to start the API documentation.",
          "I am picking up the bug we found in the checkout flow.",
          "I plan to finish the unit tests for the user service.",
        ],
      },
      {
        label: "Reporting blockers",
        phrases: [
          "I am blocked on the third-party API credentials. I need access from the DevOps team.",
          "No blockers on my end.",
          "I have a dependency on the backend team finishing the endpoint first.",
          "I am waiting for a review on my PR before I can continue.",
        ],
      },
    ],
    standupCTALabel: "Practice standup English with exercises",
    standupCTAHref: "/a1/daily-standup",
    standupCTADesc: "Interactive exercises to practice your daily standup English",
    standupArticleLabel: "50 standup phrase templates to read and study",
    standupArticleHref: "/standup-phrases",

    meetingsTitle: "Meetings and Calls: Participating with Confidence",
    meetingsSubtitle: "Reuniones y llamadas: cómo participar con confianza",
    meetingsBody:
      "Meetings are harder than standups because they are less predictable. Someone might ask you a question you were not expecting. You might need to interrupt, disagree, or ask for clarification. In English, there are standard ways to do all of these without sounding rude or confused.",
    meetingsCategories: [
      {
        label: "Asking for clarification",
        phrases: [
          "Sorry, could you repeat that?",
          "I did not catch that. Could you say it again?",
          "When you say X, do you mean Y?",
          "Just to make sure I understand: you are saying that...",
        ],
      },
      {
        label: "Interrupting politely",
        phrases: [
          "Sorry to interrupt, but I have a quick question.",
          "Can I jump in here for a second?",
          "Just to add to that point...",
          "Before we move on, I want to mention...",
        ],
      },
      {
        label: "Agreeing and disagreeing professionally",
        phrases: [
          "That makes sense. I agree.",
          "I see your point, but I think there might be another way to look at this.",
          "I am not sure about that. My concern is...",
          "Could we explore the alternative of...?",
        ],
      },
      {
        label: "Buying time when you need to think",
        phrases: [
          "That is a good question. Let me think for a second.",
          "I want to make sure I give you an accurate answer.",
          "Let me check my notes.",
          "I am not 100% sure off the top of my head. Can I follow up after this call?",
        ],
      },
    ],

    prTitle: "Pull Requests: Writing and Reviewing Code in English",
    prSubtitle: "Pull Requests: cómo escribir y revisar código en inglés",
    prBody:
      "Pull requests are where a lot of professional English happens in writing. You write PR descriptions, leave comments on other people's code, respond to feedback, and request changes. The tone matters here as much as the content.\n\nOne of the most common mistakes is accidentally sounding bossy or rude in review comments. In English, there is a big difference between \"Change this\" and \"Could you change this?\" Learning to signal severity and soften your tone makes your reviews more professional and more effective.",
    prToneExamples: [
      {
        label: "Blocking comment",
        example: "Blocking: this will throw a null pointer exception if the list is empty.",
      },
      {
        label: "Suggestion (not blocking)",
        example: "Nit: I would rename this variable to make it clearer, but feel free to ignore.",
      },
      {
        label: "Question",
        example: "Could we extract this into a helper function? It would make it easier to test.",
      },
      {
        label: "Approval",
        example: "LGTM! Nice refactor. Left one small comment but it is not blocking.",
      },
    ],
    prCTALabel: "Full guide to code review comments in English",
    prCTAHref: "/code-review-comments",
    prCTADesc: "Orders vs suggestions, blocking vs nit, and how to approve a PR professionally",

    emailsTitle: "Emails: Professional Communication in English",
    emailsSubtitle: "Emails: comunicación profesional en inglés",
    emailsBody:
      "Developers write more emails than they think. Access requests, follow-ups, bug reports to stakeholders, escalations. Each one is a small professional moment where tone matters.\n\nIn English emails, the opening and closing are formulas you learn once and reuse forever. The body is where clarity matters most.",
    emailsExamples: [
      {
        label: "Access request",
        example: "Hi Sarah,\n\nI am joining the payments team next week and will need access to the production dashboard. Could you add me to the payments-team group in AWS?\n\nThanks,\nAlex",
      },
      {
        label: "Following up on a PR",
        example: "Hi Carlos,\n\nJust following up on my PR from last Tuesday (link below). Let me know if you have any questions or if there is anything you would like me to change.\n\nThanks,\nAlex",
      },
    ],
    emailsCTALabel: "Full guide to professional emails for developers",
    emailsCTAHref: "/emails-in-english",
    emailsCTADesc: "Access requests, follow-ups, escalations, and the tone rules that matter",

    vocabTitle: "Technical Vocabulary: The Words You Actually Need",
    vocabSubtitle: "Vocabulario técnico: las palabras que realmente necesitas",
    vocabBody:
      "Technical English is a specific dialect. The words developers use in code reviews, standups, architecture discussions, and job interviews are not the same words you learn in a generic English course.\n\nHere is the vocabulary every developer working in English needs:",
    vocabAreas: [
      {
        label: "Coding acronyms (LGTM, WIP, AFK, PR, TBD...)",
        href: "/coding-acronyms",
        desc: "The short codes that show up everywhere in developer communication",
      },
      {
        label: "Phrasal verbs for developers (set up, roll back, hand off...)",
        href: "/phrasal-verbs",
        desc: "The multi-word verbs that native speakers use constantly in tech contexts",
      },
      {
        label: "Idioms in tech teams (boil the ocean, low hanging fruit...)",
        href: "/idioms",
        desc: "Expressions that do not mean what they literally say",
      },
      {
        label: "AI vocabulary (LLM, RAG, token, hallucination...)",
        href: "/ai-vocabulary",
        desc: "Essential terms for developers working with AI tools and systems",
      },
      {
        label: "How to talk about code in English",
        href: "/talking-about-code",
        desc: "The verbs and sentence patterns for walkthroughs, reviews, and explanations",
      },
      {
        label: "System design vocabulary (load balancer, CAP theorem, sharding...)",
        href: "/system-design-vocabulary",
        desc: "The concepts that come up in every system design discussion and interview",
      },
      {
        label: "Job ad vocabulary (greenfield, IC, OTE, vesting cliff...)",
        href: "/job-ad-vocabulary",
        desc: "What the words on LinkedIn job postings actually mean",
      },
      {
        label: "SOLID principles in English (SRP, OCP, LSP...)",
        href: "/solid-principles",
        desc: "Design principles you need to know and explain in code reviews and interviews",
      },
      {
        label: "Coding terms: Spanish to English glossary",
        href: "/codigos-en-ingles",
        desc: "The most common dev terms explained for Spanish-speaking developers",
      },
    ],

    interviewsTitle: "Interviews: Technical Interviews in English",
    interviewsSubtitle: "Entrevistas: cómo hacer entrevistas técnicas en inglés",
    interviewsBody:
      "Technical interviews in English are challenging on two levels at the same time: you have to solve the problem AND explain your thinking clearly. Most developers practice the problem-solving part but not the explanation part.\n\nHere are the types of interviews you will face and what English you need for each:",
    interviewTypes: [
      {
        label: "Recruiter screen",
        phrases: [
          "I have been working as a backend developer for four years, mostly in Python and Go.",
          "I am looking for a role where I can work on distributed systems at scale.",
          "My most recent project was a real-time notification system handling about two million events per day.",
        ],
      },
      {
        label: "Coding challenge",
        phrases: [
          "My first thought is to use a hash map here, which would give us O(1) lookup.",
          "Let me think through the edge cases before I write the code.",
          "I am going to start with a brute-force solution and then optimize.",
          "Could I ask a clarifying question? Is the input always sorted?",
        ],
      },
      {
        label: "System design",
        phrases: [
          "Before I jump in, could you tell me more about the expected scale?",
          "I would start with a simple architecture and then scale out the bottlenecks.",
          "The tradeoff here is between consistency and availability.",
          "I would use a message queue here to decouple the services.",
        ],
      },
      {
        label: "Cultural fit",
        phrases: [
          "I prefer to get feedback early, even on incomplete work, rather than waiting until I think it is perfect.",
          "When I disagree with a decision, I usually raise my concern once clearly, and then I commit to the team's direction.",
          "I learn best by doing. I tend to pick up a new technology by building something small with it.",
        ],
      },
    ],
    interviewsCTALabel: "Full guide to coding interview questions in English",
    interviewsCTAHref: "/coding-interviews",
    interviewsCTADesc: "Common questions for every interview type, with example answers",

    levelTitle: "Your English Level: Where You Are and Where You Need to Go",
    levelSubtitle: "Tu nivel de inglés: dónde estás y adónde necesitas llegar",
    levelBody:
      "Before you practice, it helps to know what level you are at. The CEFR scale (A1 to C2) is the international standard for measuring English proficiency. Most developer jobs at international companies require at least a B2 level.\n\nHere is what each level means in a developer context:",
    levelTable: {
      headers: ["CEFR Level", "What you can do", "Developer context"],
      rows: [
        ["A1-A2", "Basic phrases and simple sentences", "You can read simple error messages. Standups are very difficult."],
        ["B1", "Most everyday work situations", "You can follow meetings and write basic PR descriptions."],
        ["B2", "Complex topics, fluent interaction", "You can lead discussions and explain your architecture clearly."],
        ["C1", "Advanced professional texts", "You can write documentation and mentor others in English."],
        ["C2", "Native-level fluency", "Almost no developer needs this for work purposes."],
      ],
    },
    levelCTALabel: "Understand the CEFR scale for developers",
    levelCTAHref: "/cefr-for-developers",
    levelCTADesc: "Which level you need for remote work, FAANG, and international teams",
    levelTestCTALabel: "Take the CEFR levels guide",
    levelTestCTAHref: "/cefr",
    levelTestCTADesc: "What A1 to C2 means and how each level is tested",

    grammarTitle: "Grammar You Actually Need as a Developer",
    grammarSubtitle: "La gramática que realmente necesitas como developer",
    grammarBody:
      "You do not need to master all of English grammar. Developers use a specific subset of verb tenses and structures in their daily work. If you focus on these, you will cover 90% of what you need.",
    grammarTenses: [
      {
        tense: "Present simple",
        use: "Describing how things work",
        example: "This function returns the user ID from the token.",
      },
      {
        tense: "Present continuous",
        use: "Reporting current work (standups)",
        example: "I am working on the payment integration.",
      },
      {
        tense: "Present perfect",
        use: "Reporting completed work with recent relevance",
        example: "I have merged the authentication PR.",
      },
      {
        tense: "Past simple",
        use: "Reporting what you did",
        example: "I finished the code review yesterday.",
      },
      {
        tense: "Future simple / going to",
        use: "Announcing upcoming work",
        example: "I am going to start the refactor tomorrow.",
      },
      {
        tense: "Conditional (would)",
        use: "Making suggestions politely",
        example: "I would extract this into a separate function.",
      },
    ],
    grammarCTALabel: "Full guide to verb tenses for developers",
    grammarCTAHref: "/verb-tenses",
    grammarCTADesc: "The seven tenses you actually use, with standup and code review examples",

    practiceTitle: "Keep Practicing: Exercises and Resources",
    practiceSubtitle: "Sigue practicando: ejercicios y recursos",
    practiceBody:
      "Reading this guide is the first step. But fluency comes from practice, not reading. Here are the interactive exercises and resources you can use to build real confidence in technical English.",
    practiceSections: [
      {
        label: "Practice real situations (A1 exercises)",
        links: [
          { href: "/a1/daily-standup", label: "Daily standup exercises" },
          { href: "/a1/sprint-review", label: "Sprint review exercises" },
          { href: "/a1/talking-about-code", label: "Talking about code exercises" },
          { href: "/a1/talking-about-your-work", label: "Talking about your work exercises" },
          { href: "/a1/greetings-and-introductions", label: "Greetings and introductions exercises" },
        ],
      },
      {
        label: "Interactive vocabulary exercises",
        links: [
          { href: "/practice/developer-vocabulary", label: "Developer vocabulary practice" },
          { href: "/practice/computer-vocabulary", label: "Computer vocabulary practice" },
          { href: "/practice/github-vocabulary", label: "GitHub vocabulary practice" },
          { href: "/practice/verb-tenses", label: "Verb tenses practice" },
        ],
      },
      {
        label: "More resources for developer English",
        links: [
          { href: "/english-for-developers", label: "English for Developers: How to Practice the English You Use at Work" },
          { href: "/english-for-developers-level-test", label: "Take the English level test for developers" },
        ],
      },
    ],

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "GitHub, Stack Overflow, most documentation, and open-source projects are in English: it is the shared language of global software development.",
      "The six situations where developers need English most: standups, meetings, pull requests, emails, technical vocabulary, and interviews.",
      "Accent and perfection are not the goal: the goal is being able to participate, contribute, and grow in the global developer ecosystem.",
      "Developer English is different from tourist English: you need standup phrases, PR vocabulary, and incident communication, not restaurant phrases.",
      "Repeated exposure to the same professional contexts builds fluency faster than grammar drills.",
    ],
    seeAlsoTitle: "Related Articles",
    seeAlsoLinks: [
      { href: "/ingles-tecnico-para-programadores", label: "Technical English for Programmers: Error Messages, API Docs, Code Comments, and Jargon" },
      { href: "/ingles-para-el-standup", label: "Standup English Survival Guide: What to Say and How to Handle Moments When You Do Not Understand" },
      { href: "/standup-phrases", label: "50 English Phrases for Your Daily Standup" },
      { href: "/one-on-one-en-ingles", label: "How to Talk to Your Manager in English in 1-on-1s" },
      { href: "/code-review-comments", label: "Code Review Comments in English" },
      { href: "/coding-interviews", label: "Coding Interview Questions Every Developer Should Know" },
      { href: "/behavioral-interview-questions", label: "The 10 Most Common Behavioral Interview Questions in English" },
      { href: "/cefr-for-developers", label: "CEFR for Developers: Which English Level Do You Need?" },
      { href: "/verb-tenses", label: "English Verb Tenses for Developers" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía completa: inglés para programadores",
    title: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
    subtitle:
      "Todo lo que necesitas saber para usar el inglés con confianza como developer, desde el daily standup hasta las entrevistas técnicas.",

    introTitle: "Por qué el inglés ya no es opcional para los developers",
    introSubtitle: "Why English is not optional anymore for developers",
    introBody:
      "Hace diez años, podías ser un gran developer y trabajar completamente en español. Hoy, eso es cada vez más difícil.\n\nGitHub está en inglés. Stack Overflow está en inglés. La mayoría de la documentación, mensajes de error, proyectos open source y mejores prácticas están escritos en inglés. Si trabajas en un equipo con personas de Argentina, Colombia, España, Brasil e India, el idioma común es el inglés.\n\nNo se trata de acento ni de perfección. Se trata de poder participar, contribuir y crecer en el ecosistema global de developers.\n\nEsta guía cubre cada situación donde necesitas inglés como developer, con ejemplos prácticos, frases y enlaces a recursos más profundos para cada una.",

    tocTitle: "Qué hay en esta guía",
    toc: [
      { href: "#standups", label: "Daily Standups: qué decir y cómo decirlo" },
      { href: "#meetings", label: "Reuniones y llamadas: participar con confianza" },
      { href: "#pull-requests", label: "Pull Requests: escribir y revisar código en inglés" },
      { href: "#emails", label: "Emails: comunicación profesional en inglés" },
      { href: "#vocabulary", label: "Vocabulario técnico: las palabras que realmente necesitas" },
      { href: "#interviews", label: "Entrevistas: entrevistas técnicas en inglés" },
      { href: "#level", label: "Tu nivel de inglés: dónde estás y adónde necesitas llegar" },
      { href: "#grammar", label: "La gramática que realmente necesitas como developer" },
      { href: "#practice", label: "Sigue practicando: ejercicios y recursos" },
    ],

    standupTitle: "Daily Standups: Qué Decir y Cómo Decirlo",
    standupSubtitle: "Daily Standups: What to Say and How to Say It",
    standupBody:
      "El daily standup dura 15 minutos, pero es el momento en que tu inglés es más visible para todo el equipo. Tienes que hablar sin preparación. Tienes que ser claro y conciso. Y tienes que hacerlo todos los días.\n\nLa buena noticia: los standups tienen una estructura muy predecible. Hay tres preguntas que respondes cada vez. Ayer, hoy, blockers. Una vez que conoces las frases correctas para cada una, el standup se vuelve manejable.",
    standupPhrases: [
      {
        label: "Reportar lo que hiciste ayer",
        phrases: [
          "I finished the login page yesterday.",
          "I wrapped up the authentication refactor.",
          "I reviewed two pull requests.",
          "I spent most of the day on the database migration.",
        ],
      },
      {
        label: "Reportar en qué estás trabajando hoy",
        phrases: [
          "Today I am working on the payment integration.",
          "I am going to start the API documentation.",
          "I am picking up the bug we found in the checkout flow.",
          "I plan to finish the unit tests for the user service.",
        ],
      },
      {
        label: "Reportar blockers",
        phrases: [
          "I am blocked on the third-party API credentials. I need access from the DevOps team.",
          "No blockers on my end.",
          "I have a dependency on the backend team finishing the endpoint first.",
          "I am waiting for a review on my PR before I can continue.",
        ],
      },
    ],
    standupCTALabel: "Practicar inglés del standup con ejercicios",
    standupCTAHref: "/a1/daily-standup",
    standupCTADesc: "Ejercicios interactivos para practicar tu inglés del daily standup",
    standupArticleLabel: "50 plantillas de frases del standup para leer y estudiar",
    standupArticleHref: "/standup-phrases",

    meetingsTitle: "Reuniones y Llamadas: Participar con Confianza",
    meetingsSubtitle: "Meetings and Calls: Participating with Confidence",
    meetingsBody:
      "Las reuniones son más difíciles que los standups porque son menos predecibles. Alguien puede hacerte una pregunta inesperada. Puede que necesites interrumpir, estar en desacuerdo o pedir aclaración. En inglés, hay formas estándar de hacer todo esto sin sonar grosero o confundido.",
    meetingsCategories: [
      {
        label: "Pedir aclaración",
        phrases: [
          "Sorry, could you repeat that?",
          "I did not catch that. Could you say it again?",
          "When you say X, do you mean Y?",
          "Just to make sure I understand: you are saying that...",
        ],
      },
      {
        label: "Interrumpir con educación",
        phrases: [
          "Sorry to interrupt, but I have a quick question.",
          "Can I jump in here for a second?",
          "Just to add to that point...",
          "Before we move on, I want to mention...",
        ],
      },
      {
        label: "Estar de acuerdo y en desacuerdo de forma profesional",
        phrases: [
          "That makes sense. I agree.",
          "I see your point, but I think there might be another way to look at this.",
          "I am not sure about that. My concern is...",
          "Could we explore the alternative of...?",
        ],
      },
      {
        label: "Ganar tiempo cuando necesitas pensar",
        phrases: [
          "That is a good question. Let me think for a second.",
          "I want to make sure I give you an accurate answer.",
          "Let me check my notes.",
          "I am not 100% sure off the top of my head. Can I follow up after this call?",
        ],
      },
    ],

    prTitle: "Pull Requests: Cómo Escribir y Revisar Código en Inglés",
    prSubtitle: "Pull Requests: Writing and Reviewing Code in English",
    prBody:
      "Los pull requests son donde ocurre mucho inglés profesional por escrito. Escribes descripciones de PRs, dejas comentarios en el código de otros, respondes feedback y solicitas cambios. El tono importa tanto como el contenido.\n\nUno de los errores más comunes es sonar mandón o grosero por accidente en los comentarios de revisión. En inglés, hay una gran diferencia entre \"Change this\" y \"Could you change this?\" Aprender a señalar la severidad y suavizar tu tono hace tus revisiones más profesionales y más efectivas.",
    prToneExamples: [
      {
        label: "Comentario bloqueante",
        example: "Blocking: this will throw a null pointer exception if the list is empty.",
      },
      {
        label: "Sugerencia (no bloqueante)",
        example: "Nit: I would rename this variable to make it clearer, but feel free to ignore.",
      },
      {
        label: "Pregunta",
        example: "Could we extract this into a helper function? It would make it easier to test.",
      },
      {
        label: "Aprobación",
        example: "LGTM! Nice refactor. Left one small comment but it is not blocking.",
      },
    ],
    prCTALabel: "Guía completa de comentarios en code reviews en inglés",
    prCTAHref: "/code-review-comments",
    prCTADesc: "Órdenes vs sugerencias, blocking vs nit, y cómo aprobar un PR profesionalmente",

    emailsTitle: "Emails: Comunicación Profesional en Inglés",
    emailsSubtitle: "Emails: Professional Communication in English",
    emailsBody:
      "Los developers escriben más emails de lo que creen. Solicitudes de acceso, seguimientos, reportes de bugs para stakeholders, escalaciones. Cada uno es un pequeño momento profesional donde el tono importa.\n\nEn los emails en inglés, la apertura y el cierre son fórmulas que aprendes una vez y reutilizas para siempre. El cuerpo es donde más importa la claridad.",
    emailsExamples: [
      {
        label: "Solicitud de acceso",
        example: "Hi Sarah,\n\nI am joining the payments team next week and will need access to the production dashboard. Could you add me to the payments-team group in AWS?\n\nThanks,\nAlex",
      },
      {
        label: "Seguimiento de un PR",
        example: "Hi Carlos,\n\nJust following up on my PR from last Tuesday (link below). Let me know if you have any questions or if there is anything you would like me to change.\n\nThanks,\nAlex",
      },
    ],
    emailsCTALabel: "Guía completa de emails profesionales para developers",
    emailsCTAHref: "/emails-in-english",
    emailsCTADesc: "Solicitudes de acceso, seguimientos, escalaciones y las reglas de tono que importan",

    vocabTitle: "Vocabulario Técnico: Las Palabras que Realmente Necesitas",
    vocabSubtitle: "Technical Vocabulary: The Words You Actually Need",
    vocabBody:
      "El inglés técnico es un dialecto específico. Las palabras que los developers usan en code reviews, standups, discusiones de arquitectura y entrevistas de trabajo no son las mismas que aprendes en un curso de inglés genérico.\n\nAquí está el vocabulario que todo developer que trabaja en inglés necesita:",
    vocabAreas: [
      {
        label: "Acrónimos de programación (LGTM, WIP, AFK, PR, TBD...)",
        href: "/coding-acronyms",
        desc: "Los códigos cortos que aparecen en todas partes en la comunicación de developers",
      },
      {
        label: "Phrasal verbs para developers (set up, roll back, hand off...)",
        href: "/phrasal-verbs",
        desc: "Los verbos de múltiples palabras que los hablantes nativos usan constantemente en contextos tech",
      },
      {
        label: "Idioms en equipos tech (boil the ocean, low hanging fruit...)",
        href: "/idioms",
        desc: "Expresiones que no significan lo que dicen literalmente",
      },
      {
        label: "Vocabulario de AI (LLM, RAG, token, hallucination...)",
        href: "/ai-vocabulary",
        desc: "Términos esenciales para developers que trabajan con herramientas y sistemas de IA",
      },
      {
        label: "Cómo hablar sobre código en inglés",
        href: "/talking-about-code",
        desc: "Los verbos y patrones de oraciones para walkthroughs, reviews y explicaciones",
      },
      {
        label: "Vocabulario de system design (load balancer, CAP theorem, sharding...)",
        href: "/system-design-vocabulary",
        desc: "Los conceptos que aparecen en cada discusión e entrevista de system design",
      },
      {
        label: "Vocabulario de ofertas de trabajo (greenfield, IC, OTE, vesting cliff...)",
        href: "/job-ad-vocabulary",
        desc: "Lo que realmente significan las palabras en las ofertas de trabajo de LinkedIn",
      },
      {
        label: "Principios SOLID en inglés (SRP, OCP, LSP...)",
        href: "/solid-principles",
        desc: "Principios de diseño que necesitas conocer y explicar en code reviews y entrevistas",
      },
      {
        label: "Términos de programación: glosario español-inglés",
        href: "/codigos-en-ingles",
        desc: "Los términos dev más comunes explicados para developers hispanohablantes",
      },
    ],

    interviewsTitle: "Entrevistas: Entrevistas Técnicas en Inglés",
    interviewsSubtitle: "Interviews: Technical Interviews in English",
    interviewsBody:
      "Las entrevistas técnicas en inglés son desafiantes en dos niveles al mismo tiempo: tienes que resolver el problema Y explicar tu razonamiento claramente. La mayoría de los developers practican la resolución del problema pero no la parte de la explicación.\n\nAquí están los tipos de entrevistas que enfrentarás y qué inglés necesitas para cada una:",
    interviewTypes: [
      {
        label: "Pantalla con reclutador",
        phrases: [
          "I have been working as a backend developer for four years, mostly in Python and Go.",
          "I am looking for a role where I can work on distributed systems at scale.",
          "My most recent project was a real-time notification system handling about two million events per day.",
        ],
      },
      {
        label: "Desafío de código (coding challenge)",
        phrases: [
          "My first thought is to use a hash map here, which would give us O(1) lookup.",
          "Let me think through the edge cases before I write the code.",
          "I am going to start with a brute-force solution and then optimize.",
          "Could I ask a clarifying question? Is the input always sorted?",
        ],
      },
      {
        label: "System design",
        phrases: [
          "Before I jump in, could you tell me more about the expected scale?",
          "I would start with a simple architecture and then scale out the bottlenecks.",
          "The tradeoff here is between consistency and availability.",
          "I would use a message queue here to decouple the services.",
        ],
      },
      {
        label: "Cultural fit",
        phrases: [
          "I prefer to get feedback early, even on incomplete work, rather than waiting until I think it is perfect.",
          "When I disagree with a decision, I usually raise my concern once clearly, and then I commit to the team's direction.",
          "I learn best by doing. I tend to pick up a new technology by building something small with it.",
        ],
      },
    ],
    interviewsCTALabel: "Guía completa de preguntas de entrevistas de coding en inglés",
    interviewsCTAHref: "/coding-interviews",
    interviewsCTADesc: "Preguntas comunes para cada tipo de entrevista, con respuestas de ejemplo",

    levelTitle: "Tu Nivel de Inglés: Dónde Estás y Adónde Necesitas Llegar",
    levelSubtitle: "Your English Level: Where You Are and Where You Need to Go",
    levelBody:
      "Antes de practicar, ayuda saber en qué nivel estás. La escala CEFR (A1 a C2) es el estándar internacional para medir el dominio del inglés. La mayoría de los trabajos de developer en empresas internacionales requieren al menos un nivel B2.\n\nAquí está lo que significa cada nivel en un contexto de developer:",
    levelTable: {
      headers: ["Nivel CEFR", "Qué puedes hacer", "Contexto developer"],
      rows: [
        ["A1-A2", "Frases básicas y oraciones simples", "Puedes leer mensajes de error simples. Los standups son muy difíciles."],
        ["B1", "La mayoría de situaciones de trabajo cotidianas", "Puedes seguir reuniones y escribir descripciones básicas de PR."],
        ["B2", "Temas complejos, interacción fluida", "Puedes liderar discusiones y explicar tu arquitectura claramente."],
        ["C1", "Textos profesionales avanzados", "Puedes escribir documentación y hacer mentoring en inglés."],
        ["C2", "Fluidez a nivel nativo", "Casi ningún developer necesita este nivel para trabajar."],
      ],
    },
    levelCTALabel: "Entender la escala CEFR para developers",
    levelCTAHref: "/cefr-for-developers",
    levelCTADesc: "Qué nivel necesitas para trabajo remoto, FAANG y equipos internacionales",
    levelTestCTALabel: "Ver la guía de niveles CEFR",
    levelTestCTAHref: "/cefr",
    levelTestCTADesc: "Qué significa A1 a C2 y cómo se evalúa cada nivel",

    grammarTitle: "La Gramática que Realmente Necesitas como Developer",
    grammarSubtitle: "Grammar You Actually Need as a Developer",
    grammarBody:
      "No necesitas dominar toda la gramática inglesa. Los developers usan un subconjunto específico de tiempos verbales y estructuras en su trabajo diario. Si te enfocas en estos, cubrirás el 90% de lo que necesitas.",
    grammarTenses: [
      {
        tense: "Present simple",
        use: "Describir cómo funcionan las cosas",
        example: "This function returns the user ID from the token.",
      },
      {
        tense: "Present continuous",
        use: "Reportar trabajo actual (standups)",
        example: "I am working on the payment integration.",
      },
      {
        tense: "Present perfect",
        use: "Reportar trabajo completado con relevancia reciente",
        example: "I have merged the authentication PR.",
      },
      {
        tense: "Past simple",
        use: "Reportar lo que hiciste",
        example: "I finished the code review yesterday.",
      },
      {
        tense: "Future simple / going to",
        use: "Anunciar trabajo próximo",
        example: "I am going to start the refactor tomorrow.",
      },
      {
        tense: "Conditional (would)",
        use: "Hacer sugerencias con educación",
        example: "I would extract this into a separate function.",
      },
    ],
    grammarCTALabel: "Guía completa de tiempos verbales para developers",
    grammarCTAHref: "/verb-tenses",
    grammarCTADesc: "Los siete tiempos que realmente usas, con ejemplos de standups y code reviews",

    practiceTitle: "Sigue Practicando: Ejercicios y Recursos",
    practiceSubtitle: "Keep Practicing: Exercises and Resources",
    practiceBody:
      "Leer esta guía es el primer paso. Pero la fluidez viene de la práctica, no de la lectura. Aquí están los ejercicios interactivos y recursos que puedes usar para desarrollar confianza real en el inglés técnico.",
    practiceSections: [
      {
        label: "Practicar situaciones reales (ejercicios A1)",
        links: [
          { href: "/a1/daily-standup", label: "Ejercicios de daily standup" },
          { href: "/a1/sprint-review", label: "Ejercicios de sprint review" },
          { href: "/a1/talking-about-code", label: "Ejercicios para hablar sobre código" },
          { href: "/a1/talking-about-your-work", label: "Ejercicios para hablar de tu trabajo" },
          { href: "/a1/greetings-and-introductions", label: "Ejercicios de saludos e introducciones" },
        ],
      },
      {
        label: "Ejercicios interactivos de vocabulario",
        links: [
          { href: "/practice/developer-vocabulary", label: "Práctica de vocabulario para developers" },
          { href: "/practice/computer-vocabulary", label: "Práctica de vocabulario de computación" },
          { href: "/practice/github-vocabulary", label: "Práctica de vocabulario de GitHub" },
          { href: "/practice/verb-tenses", label: "Práctica de tiempos verbales" },
        ],
      },
      {
        label: "Más recursos para inglés de developer",
        links: [
          { href: "/english-for-developers", label: "English for Developers: How to Practice the English You Use at Work" },
          { href: "/english-for-developers-level-test", label: "Hacer el test de nivel de inglés para developers" },
        ],
      },
    ],

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "GitHub, Stack Overflow, la mayoría de la documentación y los proyectos open source están en inglés: es el idioma común del desarrollo de software global.",
      "Las seis situaciones donde los developers más necesitan inglés: standups, reuniones, pull requests, emails, vocabulario técnico y entrevistas.",
      "No se trata de acento ni de perfección: se trata de poder participar, contribuir y crecer en el ecosistema global de developers.",
      "El inglés para developers es diferente al inglés para turistas: necesitas frases de standup, vocabulario de PR y comunicación de incidentes, no frases de restaurante.",
      "La exposición repetida a los mismos contextos profesionales construye la fluidez más rápido que los ejercicios de gramática.",
    ],
    seeAlsoTitle: "Artículos relacionados",
    seeAlsoLinks: [
      { href: "/ingles-tecnico-para-programadores", label: "Inglés Técnico para Programadores: Mensajes de Error, Docs de APIs, Comentarios y Jerga" },
      { href: "/ingles-para-el-standup", label: "Guía de supervivencia para el standup en inglés: qué decir y cómo salir del paso" },
      { href: "/standup-phrases", label: "50 frases en inglés para tu daily standup" },
      { href: "/one-on-one-en-ingles", label: "Cómo hablar con tu manager en inglés en las 1-1" },
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés" },
      { href: "/coding-interviews", label: "Preguntas de entrevistas de coding que todo developer debería conocer" },
      { href: "/behavioral-interview-questions", label: "Las 10 preguntas más comunes en entrevistas de comportamiento en inglés" },
      { href: "/cefr-for-developers", label: "CEFR para developers: qué nivel de inglés necesitas" },
      { href: "/verb-tenses", label: "Tiempos verbales en inglés para developers" },
    ],
  },
};

export default function InglesProgramadoresContent() {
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
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.introTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.introSubtitle}</p>
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Table of contents */}
          <section className="mb-16 border border-gray-100 rounded-2xl p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">{C.tocTitle}</h2>
            <ol className="space-y-2">
              {C.toc.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="text-[rgb(255,55,1)] hover:underline font-medium"
                  >
                    {i + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Standups */}
          <section id="standups" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.standupTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.standupSubtitle}</p>
            {C.standupBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-8">
              {C.standupPhrases.map((group, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{group.label}</h3>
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
            <div className="mt-8 border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                {C.standupCTALabel}
              </p>
              <p className="text-gray-600 text-sm mb-3">{C.standupCTADesc}</p>
              <Link
                href={C.standupCTAHref}
                className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
              >
                {C.standupCTALabel} →
              </Link>
              <p className="mt-4 text-sm text-gray-500">
                <Link href={C.standupArticleHref} className="text-[rgb(255,55,1)] hover:underline font-medium">
                  {C.standupArticleLabel}
                </Link>
              </p>
            </div>
          </section>

          {/* Meetings */}
          <section id="meetings" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.meetingsTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.meetingsSubtitle}</p>
            {C.meetingsBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-8">
              {C.meetingsCategories.map((group, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{group.label}</h3>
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

          {/* Pull Requests */}
          <section id="pull-requests" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.prTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.prSubtitle}</p>
            {C.prBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-4 mt-8">
              {C.prToneExamples.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2 block">
                    {item.label}
                  </span>
                  <p className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-3 text-gray-700">
                    {item.example}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                {C.prCTALabel}
              </p>
              <p className="text-gray-600 text-sm mb-3">{C.prCTADesc}</p>
              <Link
                href={C.prCTAHref}
                className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
              >
                {C.prCTALabel} →
              </Link>
            </div>
          </section>

          {/* Emails */}
          <section id="emails" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.emailsTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.emailsSubtitle}</p>
            {C.emailsBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-8">
              {C.emailsExamples.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{item.label}</h3>
                  <pre className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-3 text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {item.example}
                  </pre>
                </div>
              ))}
            </div>
            <div className="mt-8 border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                {C.emailsCTALabel}
              </p>
              <p className="text-gray-600 text-sm mb-3">{C.emailsCTADesc}</p>
              <Link
                href={C.emailsCTAHref}
                className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
              >
                {C.emailsCTALabel} →
              </Link>
            </div>
          </section>

          {/* Vocabulary */}
          <section id="vocabulary" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.vocabTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.vocabSubtitle}</p>
            {C.vocabBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <ul className="mt-8 space-y-4">
              {C.vocabAreas.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="group block border border-gray-100 rounded-2xl p-5 hover:border-[rgb(255,55,1)] transition-colors"
                  >
                    <span className="font-semibold text-[rgb(255,55,1)] group-hover:underline block mb-1">
                      {area.label}
                    </span>
                    <span className="text-sm text-gray-500">{area.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Interviews */}
          <section id="interviews" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.interviewsTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.interviewsSubtitle}</p>
            {C.interviewsBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-6 mt-8">
              {C.interviewTypes.map((type, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{type.label}</h3>
                  <ul className="space-y-2">
                    {type.phrases.map((phrase, j) => (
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
            <div className="mt-8 border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                {C.interviewsCTALabel}
              </p>
              <p className="text-gray-600 text-sm mb-3">{C.interviewsCTADesc}</p>
              <Link
                href={C.interviewsCTAHref}
                className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
              >
                {C.interviewsCTALabel} →
              </Link>
            </div>
          </section>

          {/* Level */}
          <section id="level" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.levelTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.levelSubtitle}</p>
            {C.levelBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-8 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {C.levelTable.headers.map((h, i) => (
                      <th
                        key={i}
                        className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {C.levelTable.rows.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`px-4 py-3 text-gray-600 border border-gray-100 ${j === 0 ? "font-semibold text-[rgb(255,55,1)]" : ""}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border-2 border-[rgb(255,55,1)] rounded-2xl p-5 bg-orange-50">
                <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                  {C.levelCTALabel}
                </p>
                <p className="text-gray-600 text-sm mb-3">{C.levelCTADesc}</p>
                <Link
                  href={C.levelCTAHref}
                  className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
                >
                  {C.levelCTALabel} →
                </Link>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5">
                <p className="text-sm font-semibold text-gray-700 mb-2">{C.levelTestCTALabel}</p>
                <p className="text-gray-500 text-sm mb-3">{C.levelTestCTADesc}</p>
                <Link
                  href={C.levelTestCTAHref}
                  className="inline-block border border-[rgb(255,55,1)] text-[rgb(255,55,1)] font-semibold px-5 py-2 rounded-full text-sm hover:bg-orange-50 transition-colors"
                >
                  {C.levelTestCTALabel} →
                </Link>
              </div>
            </div>
          </section>

          {/* Grammar */}
          <section id="grammar" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.grammarTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.grammarSubtitle}</p>
            {C.grammarBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-8 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">Tense</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">When to use it</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {C.grammarTenses.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="px-4 py-3 font-semibold text-[rgb(255,55,1)] border border-gray-100 whitespace-nowrap">
                        {row.tense}
                      </td>
                      <td className="px-4 py-3 text-gray-600 border border-gray-100">{row.use}</td>
                      <td className="px-4 py-3 font-mono text-sm text-gray-700 border border-gray-100">
                        &quot;{row.example}&quot;
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-2">
                {C.grammarCTALabel}
              </p>
              <p className="text-gray-600 text-sm mb-3">{C.grammarCTADesc}</p>
              <Link
                href={C.grammarCTAHref}
                className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
              >
                {C.grammarCTALabel} →
              </Link>
            </div>
          </section>

          {/* Practice */}
          <section id="practice" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.practiceTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.practiceSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.practiceBody}</p>
            <div className="space-y-8">
              {C.practiceSections.map((section, i) => (
                <div key={i} className="border-2 border-[rgb(255,55,1)] rounded-2xl p-6 bg-orange-50">
                  <h3 className="text-base font-semibold text-gray-800 mb-4">{section.label}</h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="flex items-center gap-2 text-[rgb(255,55,1)] font-medium hover:underline"
                        >
                          <span className="text-[rgb(255,55,1)]">→</span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Related Articles */}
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
