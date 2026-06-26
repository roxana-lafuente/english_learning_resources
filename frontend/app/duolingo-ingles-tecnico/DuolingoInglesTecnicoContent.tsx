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
    title: "Why Duolingo Is Not Improving Your Technical English",
    subtitle:
      "You have a streak. You complete every lesson. But you still freeze in standups and code reviews. Here is why Duolingo is not the right tool for a developer's English goals.",

    introBody:
      "You have been using Duolingo for months. Maybe over a year. Your streak is intact. You earn your XP every day.\n\nBut in your next standup in English, you still freeze. In your next code review, you still write comments that feel clumsy. In your next interview, you still struggle to explain your architecture clearly.\n\nThis is not your fault. Duolingo was not built for you. It was built for tourists and students, not for developers working on international teams.\n\nThis article explains why Duolingo does not work for technical English, and what to do instead.",

    sectionGoodTitle: "What Duolingo is actually good at",
    sectionGoodSubtitle: "En qué sí es bueno Duolingo",
    sectionGoodBody:
      "Let us be fair. Duolingo is a good product. It is free, accessible, and it does some things very well.\n\nIf you are at A0 and want to reach A1, Duolingo works. It builds the habit of daily practice, which matters. It introduces basic vocabulary and simple sentence patterns. It is gamified in a way that keeps beginners engaged.\n\nBut after A2, the returns drop fast, especially for developers. The problem is not the app. The problem is that Duolingo was built for a completely different goal than what you need.",
    goodPoints: [
      { point: "Builds a daily learning habit", note: "The streak and XP system keeps beginners consistent." },
      { point: "Good for A0 to A1", note: "If you know almost no English, Duolingo is a solid starting point." },
      { point: "Free and accessible", note: "No cost barrier. Available on any device." },
      { point: "Introduces basic patterns", note: "Simple sentences, common words, basic grammar." },
    ],

    sectionVocabTitle: "The vocabulary problem",
    sectionVocabSubtitle: "El problema del vocabulario",
    sectionVocabBody:
      "Duolingo teaches general English. \"The cat is on the table.\" \"I would like a coffee.\" \"Where is the train station?\"\n\nDeveloper English is completely different. Here is a comparison:",
    vocabTable: [
      { duolingo: "I would like a coffee", developer: "I am blocked waiting for a review" },
      { duolingo: "The cat is on the table", developer: "The build is failing on main" },
      { duolingo: "Where is the train station?", developer: "Can you take a look at my PR?" },
      { duolingo: "I am going to the market", developer: "I am pushing this to a feature branch" },
      { duolingo: "She likes to travel", developer: "This introduces a regression" },
    ],
    vocabTableDuolingo: "Duolingo teaches",
    vocabTableDeveloper: "What you actually need",
    vocabAfterTable:
      "You can finish 600 Duolingo lessons and still not know how to say \"I am blocked waiting for a review\" in a standup. Terms like pull request, sprint, regression, dependency, merge conflict, and code review simply do not appear in Duolingo.\n\nThe vocabulary gap is not small. It is the difference between being able to order a coffee and being able to participate in a technical discussion.",
    vocabLinks: [
      { href: "/coding-acronyms", label: "Developer acronyms and abbreviations" },
      { href: "/talking-about-code", label: "Talking about code in English" },
      { href: "/ai-vocabulary", label: "AI vocabulary for developers" },
    ],
    vocabLinksTitle: "Learn the vocabulary you actually need:",

    sectionSpeakingTitle: "The speaking problem",
    sectionSpeakingSubtitle: "El problema del speaking",
    sectionSpeakingBody:
      "Duolingo is mostly reading and listening. You read a sentence and choose the right answer. You listen to an audio and type what you heard. Occasionally you repeat a phrase.\n\nReal developer work requires producing English under pressure. Standups. Meetings. 1-on-1s with your manager. Technical interviews. You need to speak and write in real time, not recognize the correct answer in a multiple choice test.\n\nDuolingo trains recognition. Your job requires production. These are different skills, and Duolingo trains the wrong one for your context.",
    speakingScenarios: [
      {
        scenario: "Daily standup",
        example: "You need to say: \"Yesterday I worked on the auth service. Today I am fixing the bug from the ticket. I am blocked waiting for design feedback.\"",
        note: "This requires producing English, not recognizing it.",
      },
      {
        scenario: "Code review comment",
        example: "You need to write: \"This approach works but it might cause a performance issue with large datasets. Consider using pagination here.\"",
        note: "This requires real writing skill, not multiple choice.",
      },
      {
        scenario: "Technical interview",
        example: "You need to explain: \"I chose a microservices architecture because each service can scale independently. The main tradeoff is operational complexity.\"",
        note: "This is production English under pressure. Duolingo does not prepare you for this.",
      },
    ],
    speakingLinksTitle: "Practice speaking for the situations you actually face:",
    speakingLinks: [
      { href: "/standup-phrases", label: "50 phrases for your daily standup" },
      { href: "/one-on-one-en-ingles", label: "How to talk to your manager in 1-on-1s" },
    ],

    sectionContextTitle: "The context problem",
    sectionContextSubtitle: "El problema del contexto",
    sectionContextBody:
      "Duolingo teaches English in tourist contexts: ordering food, asking for directions, shopping, talking about family. These situations almost never come up in a developer's workday.\n\nA developer's context is different:",
    contextItems: [
      "Writing a pull request description that explains what changed and why",
      "Explaining a bug in a Jira ticket with steps to reproduce",
      "Asking for help in Slack without sounding vague",
      "Participating in a sprint retrospective and suggesting improvements",
      "Joining a technical discussion about architecture choices",
      "Writing a professional email to a client about a delay",
    ],
    contextAfter:
      "These situations require completely different vocabulary and register. \"Register\" means the level of formality and the type of language appropriate for the context. Writing a Slack message to a teammate is different from writing an email to a client. Explaining a bug to a product manager is different from explaining it to a senior engineer.\n\nDuolingo teaches none of this.",
    contextLinksTitle: "Practice real developer contexts:",
    contextLinks: [
      { href: "/como-explicar-un-bug", label: "How to explain a bug in English" },
      { href: "/emails-in-english", label: "Professional emails for developers" },
      { href: "/scrum", label: "Scrum vocabulary in English" },
    ],

    sectionLevelTitle: "The level problem",
    sectionLevelSubtitle: "El problema del nivel",
    sectionLevelBody:
      "Duolingo is optimized for beginners. Its algorithm is designed to keep beginners engaged, because that is its largest audience.\n\nMost developers who have used Duolingo for a year are already at A2 or B1. But Duolingo keeps them in the beginner loop. The exercises stay easy. The vocabulary stays simple. The retention algorithm rewards streaks, not progress.\n\nTo work comfortably at an international tech company, you need B2. At B2, you can understand most meetings, express your ideas clearly, and write professional emails without constant help. Duolingo will not get you from B1 to B2, because B2 requires practicing the specific situations of your work, not the general English of its curriculum.",
    levelComparison: [
      {
        level: "A2",
        duolingo: "Duolingo can help here",
        developer: "Not ready for international work",
        color: "red" as const,
      },
      {
        level: "B1",
        duolingo: "Duolingo keeps you here",
        developer: "Understand basic meetings, but struggle with complex discussions",
        color: "yellow" as const,
      },
      {
        level: "B2",
        duolingo: "Duolingo will not get you here",
        developer: "Work comfortably at an international tech company",
        color: "green" as const,
      },
    ],
    levelLinksTitle: "Find out your real level and what to do next:",
    levelLinks: [
      { href: "/cefr", label: "CEFR levels explained" },
      { href: "/cefr-for-developers", label: "CEFR levels for developers: what each level means at work" },
    ],

    sectionAlternativesTitle: "What actually works instead",
    sectionAlternativesSubtitle: "Qué funciona en cambio",
    sectionAlternativesBody:
      "The key is to spend most of your practice time on the English you actually need, not the English Duolingo decides to teach you.",
    alternatives: [
      {
        title: "Use English at work, not just in an app",
        description: "Write your commit messages in English. Comment your code in English. Change your IDE and tools to English. Every small action builds real habit.",
        icon: "code",
      },
      {
        title: "Practice the exact situations you face",
        description: "Standups, code reviews, technical emails, sprint ceremonies. Practice those specific scenarios, not generic conversations about food and travel.",
        icon: "practice",
      },
      {
        title: "Learn developer vocabulary, not general vocabulary",
        description: "Focus on the terms you hear every week: pull request, merge conflict, regression, dependency, standup, retrospective. That vocabulary gives you real ROI.",
        icon: "vocab",
      },
      {
        title: "Know where you actually are",
        description: "Take a CEFR level test built for developers. Knowing your real level helps you focus on the right exercises instead of guessing.",
        icon: "level",
      },
      {
        title: "Use Lingua-e for developer-specific practice",
        description: "Lingua-e is built specifically for developers. Exercises on standups, code reviews, bug reports, emails, and the vocabulary you actually use at work.",
        icon: "linguae",
      },
    ],
    alternativesLinksTitle: "Start practicing with exercises built for developers:",
    alternativesLinks: [
      { href: "/english-for-developers-level-test", label: "Take the developer English level test" },
      { href: "/ingles-para-programadores", label: "English for programmers: the complete guide" },
      { href: "/a1/daily-standup", label: "Daily standup exercises (A1)" },
      { href: "/practice/developer-vocabulary", label: "Developer vocabulary practice" },
    ],

    sectionUselessTitle: "Is Duolingo useless?",
    sectionUselessSubtitle: "¿Es Duolingo inútil?",
    sectionUselessBody:
      "Short answer: no.\n\nDuolingo is a good warm-up habit. Ten minutes of Duolingo plus thirty minutes of real developer practice is better than forty minutes of Duolingo.\n\nThe problem is when Duolingo becomes your main English learning tool. When you spend 40 minutes a day on Duolingo and call it English practice, you are spending most of your time on the wrong things.\n\nUse Duolingo for what it is good at: maintaining a daily habit and reviewing basics. But make sure the majority of your practice time is on the English that matters for your specific job.",
    uselessBox: {
      heading: "The 80/20 rule for developer English",
      body: "Spend 80% of your practice time on developer-specific English: standups, code reviews, technical emails, vocabulary you use at work. Use Duolingo or similar apps for the remaining 20% as a warm-up habit.",
    },

    sectionPracticeTitle: "Keep practicing with developer-specific exercises",
    sectionPracticeSubtitle: "Sigue practicando con ejercicios para developers",
    practiceLinks: [
      { href: "/a1/daily-standup", label: "Daily standup exercises (A1)" },
      { href: "/a1/talking-about-code", label: "Talking about code exercises (A1)" },
      { href: "/practice/developer-vocabulary", label: "Developer vocabulary practice" },
      { href: "/ingles-para-programadores", label: "English for programmers: the complete guide" },
    ],

    relatedTitle: "Related articles",
    relatedLinks: [
      { href: "/ingles-para-programadores", label: "English for programmers: the complete guide" },
      { href: "/cefr-for-developers", label: "CEFR levels for developers: what each level means at work" },
      { href: "/standup-phrases", label: "50 phrases for your daily standup" },
      { href: "/coding-acronyms", label: "Developer acronyms and abbreviations" },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Duolingo builds a daily habit and is useful from A0 to A1, but it was designed for tourists, not developers.",
      "The vocabulary gap is the core problem: terms like pull request, regression, and merge conflict do not appear in Duolingo.",
      "Duolingo trains recognition (choosing the right answer); your job requires production (speaking and writing under pressure).",
      "Most developers plateau at A2-B1 because Duolingo keeps them in the beginner loop. Reaching B2 requires practicing developer-specific situations.",
      "Use Duolingo for 20% of your practice as a warm-up habit. Spend 80% on standup phrases, code review comments, and technical vocabulary.",
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés técnico",
    title: "Por Qué Duolingo No Está Mejorando Tu Inglés Técnico",
    subtitle:
      "Tienes racha. Completas cada lección. Pero en el standup y el code review todavía te bloqueas. Aquí está el motivo por el que Duolingo no es la herramienta adecuada para los objetivos de inglés de un developer.",

    introBody:
      "Llevas meses usando Duolingo. Quizás más de un año. Tu racha está intacta. Consigues tu XP cada día.\n\nPero en tu próximo standup en inglés, sigues bloqueándote. En tu próximo code review, sigues escribiendo comentarios que suenan torpes. En tu próxima entrevista, todavía te cuesta explicar tu arquitectura con claridad.\n\nEsto no es culpa tuya. Duolingo no fue construido para ti. Fue construido para turistas y estudiantes, no para developers que trabajan en equipos internacionales.\n\nEste artículo explica por qué Duolingo no funciona para el inglés técnico, y qué hacer en cambio.",

    sectionGoodTitle: "What Duolingo is actually good at",
    sectionGoodSubtitle: "En qué sí es bueno Duolingo",
    sectionGoodBody:
      "Seamos justos. Duolingo es un buen producto. Es gratuito, accesible, y hace algunas cosas muy bien.\n\nSi estás en A0 y quieres llegar a A1, Duolingo funciona. Construye el hábito de practicar a diario, lo que importa. Introduce vocabulario básico y patrones de frases simples. Está gamificado de una manera que mantiene a los principiantes enganchados.\n\nPero a partir de A2, los beneficios caen rápido, especialmente para los developers. El problema no es la app. El problema es que Duolingo fue construido para un objetivo completamente diferente al que tú necesitas.",
    goodPoints: [
      { point: "Construye un hábito de aprendizaje diario", note: "El sistema de racha y XP mantiene constantes a los principiantes." },
      { point: "Bueno para ir de A0 a A1", note: "Si no sabes casi nada de inglés, Duolingo es un buen punto de partida." },
      { point: "Gratis y accesible", note: "Sin barrera de coste. Disponible en cualquier dispositivo." },
      { point: "Introduce patrones básicos", note: "Frases simples, palabras comunes, gramática básica." },
    ],

    sectionVocabTitle: "The vocabulary problem",
    sectionVocabSubtitle: "El problema del vocabulario",
    sectionVocabBody:
      "Duolingo enseña inglés general. \"El gato está en la mesa.\" \"Me gustaría un café.\" \"¿Dónde está la estación de tren?\"\n\nEl inglés de los developers es completamente diferente. Aquí tienes una comparación:",
    vocabTable: [
      { duolingo: "I would like a coffee", developer: "I am blocked waiting for a review" },
      { duolingo: "The cat is on the table", developer: "The build is failing on main" },
      { duolingo: "Where is the train station?", developer: "Can you take a look at my PR?" },
      { duolingo: "I am going to the market", developer: "I am pushing this to a feature branch" },
      { duolingo: "She likes to travel", developer: "This introduces a regression" },
    ],
    vocabTableDuolingo: "Duolingo enseña",
    vocabTableDeveloper: "Lo que tú necesitas",
    vocabAfterTable:
      "Puedes terminar 600 lecciones de Duolingo y seguir sin saber cómo decir \"estoy bloqueado esperando un review\" en un standup. Términos como pull request, sprint, regression, dependency, merge conflict y code review simplemente no aparecen en Duolingo.\n\nLa brecha de vocabulario no es pequeña. Es la diferencia entre poder pedir un café y poder participar en una discusión técnica.",
    vocabLinks: [
      { href: "/coding-acronyms", label: "Acrónimos y abreviaciones de developers" },
      { href: "/talking-about-code", label: "Cómo hablar sobre código en inglés" },
      { href: "/ai-vocabulary", label: "Vocabulario de IA para developers" },
    ],
    vocabLinksTitle: "Aprende el vocabulario que realmente necesitas:",

    sectionSpeakingTitle: "The speaking problem",
    sectionSpeakingSubtitle: "El problema del speaking",
    sectionSpeakingBody:
      "Duolingo es principalmente lectura y escucha. Lees una frase y eliges la respuesta correcta. Escuchas un audio y escribes lo que oíste. Ocasionalmente repites una frase.\n\nEl trabajo real de un developer requiere producir inglés bajo presión. Standups. Reuniones. 1-on-1s con tu manager. Entrevistas técnicas. Necesitas hablar y escribir en tiempo real, no reconocer la respuesta correcta en un test de opción múltiple.\n\nDuolingo entrena el reconocimiento. Tu trabajo requiere producción. Son habilidades distintas, y Duolingo entrena la que no te sirve.",
    speakingScenarios: [
      {
        scenario: "Daily standup",
        example: "Necesitas decir: \"Yesterday I worked on the auth service. Today I am fixing the bug from the ticket. I am blocked waiting for design feedback.\"",
        note: "Esto requiere producir inglés, no reconocerlo.",
      },
      {
        scenario: "Code review comment",
        example: "Necesitas escribir: \"This approach works but it might cause a performance issue with large datasets. Consider using pagination here.\"",
        note: "Esto requiere habilidad real de escritura, no opción múltiple.",
      },
      {
        scenario: "Entrevista técnica",
        example: "Necesitas explicar: \"I chose a microservices architecture because each service can scale independently. The main tradeoff is operational complexity.\"",
        note: "Esto es inglés de producción bajo presión. Duolingo no te prepara para esto.",
      },
    ],
    speakingLinksTitle: "Practica el speaking para las situaciones que realmente enfrentas:",
    speakingLinks: [
      { href: "/standup-phrases", label: "50 frases para tu daily standup" },
      { href: "/one-on-one-en-ingles", label: "Cómo hablar con tu manager en las 1-on-1" },
    ],

    sectionContextTitle: "The context problem",
    sectionContextSubtitle: "El problema del contexto",
    sectionContextBody:
      "Duolingo enseña inglés en contextos de turismo: pedir comida, preguntar por direcciones, ir de compras, hablar de la familia. Estas situaciones casi nunca aparecen en el día a día de un developer.\n\nEl contexto de un developer es diferente:",
    contextItems: [
      "Escribir una descripción de pull request que explique qué cambió y por qué",
      "Explicar un bug en un ticket de Jira con pasos para reproducirlo",
      "Pedir ayuda en Slack sin sonar vago",
      "Participar en una retrospectiva de sprint y sugerir mejoras",
      "Unirse a una discusión técnica sobre decisiones de arquitectura",
      "Escribir un email profesional a un cliente sobre un retraso",
    ],
    contextAfter:
      "Estas situaciones requieren vocabulario y registro completamente distintos. \"Registro\" significa el nivel de formalidad y el tipo de lenguaje apropiado para el contexto. Escribir un mensaje de Slack a un compañero es diferente a escribir un email a un cliente. Explicar un bug a un product manager es diferente a explicárselo a un senior engineer.\n\nDuolingo no enseña nada de esto.",
    contextLinksTitle: "Practica contextos reales de developer:",
    contextLinks: [
      { href: "/como-explicar-un-bug", label: "Cómo explicar un bug en inglés" },
      { href: "/emails-in-english", label: "Emails profesionales para developers" },
      { href: "/scrum", label: "Vocabulario de Scrum en inglés" },
    ],

    sectionLevelTitle: "The level problem",
    sectionLevelSubtitle: "El problema del nivel",
    sectionLevelBody:
      "Duolingo está optimizado para principiantes. Su algoritmo está diseñado para mantener a los principiantes enganchados, porque ese es su público más numeroso.\n\nLa mayoría de los developers que han usado Duolingo durante un año ya están en A2 o B1. Pero Duolingo los mantiene en el bucle de principiante. Los ejercicios siguen siendo fáciles. El vocabulario sigue siendo simple. El algoritmo de retención premia las rachas, no el progreso.\n\nPara trabajar cómodamente en una empresa tecnológica internacional, necesitas B2. Con B2, puedes entender la mayoría de las reuniones, expresar tus ideas con claridad y escribir emails profesionales sin ayuda constante. Duolingo no te llevará de B1 a B2, porque B2 requiere practicar las situaciones específicas de tu trabajo, no el inglés general de su currículo.",
    levelComparison: [
      {
        level: "A2",
        duolingo: "Duolingo puede ayudarte aquí",
        developer: "No estás listo para trabajar en inglés",
        color: "red" as const,
      },
      {
        level: "B1",
        duolingo: "Duolingo te mantiene aquí",
        developer: "Entiendes reuniones básicas, pero te cuesta las discusiones complejas",
        color: "yellow" as const,
      },
      {
        level: "B2",
        duolingo: "Duolingo no te llevará aquí",
        developer: "Trabajas cómodamente en una empresa tecnológica internacional",
        color: "green" as const,
      },
    ],
    levelLinksTitle: "Descubre tu nivel real y qué hacer a continuación:",
    levelLinks: [
      { href: "/cefr", label: "Los niveles CEFR explicados" },
      { href: "/cefr-for-developers", label: "Niveles CEFR para developers: qué significa cada nivel en el trabajo" },
    ],

    sectionAlternativesTitle: "What actually works instead",
    sectionAlternativesSubtitle: "Qué funciona en cambio",
    sectionAlternativesBody:
      "La clave es dedicar la mayor parte de tu tiempo de práctica al inglés que realmente necesitas, no al inglés que Duolingo decide enseñarte.",
    alternatives: [
      {
        title: "Usa el inglés en el trabajo, no solo en una app",
        description: "Escribe tus commit messages en inglés. Comenta tu código en inglés. Cambia tu IDE y tus herramientas al inglés. Cada pequeña acción construye un hábito real.",
        icon: "code",
      },
      {
        title: "Practica las situaciones exactas que enfrentas",
        description: "Standups, code reviews, emails técnicos, ceremonias de sprint. Practica esos escenarios específicos, no conversaciones genéricas sobre comida y viajes.",
        icon: "practice",
      },
      {
        title: "Aprende vocabulario de developer, no vocabulario general",
        description: "Céntrate en los términos que escuchas cada semana: pull request, merge conflict, regression, dependency, standup, retrospective. Ese vocabulario te da un ROI real.",
        icon: "vocab",
      },
      {
        title: "Sabe dónde estás realmente",
        description: "Haz un test de nivel CEFR construido para developers. Conocer tu nivel real te ayuda a centrarte en los ejercicios correctos en lugar de adivinar.",
        icon: "level",
      },
      {
        title: "Usa Lingua-e para práctica específica de developer",
        description: "Lingua-e está construida específicamente para developers. Ejercicios sobre standups, code reviews, reportes de bugs, emails y el vocabulario que realmente usas en el trabajo.",
        icon: "linguae",
      },
    ],
    alternativesLinksTitle: "Empieza a practicar con ejercicios construidos para developers:",
    alternativesLinks: [
      { href: "/english-for-developers-level-test", label: "Haz el test de nivel de inglés para developers" },
      { href: "/ingles-para-programadores", label: "Inglés para programadores: la guía completa" },
      { href: "/a1/daily-standup", label: "Ejercicios de daily standup (A1)" },
      { href: "/practice/developer-vocabulary", label: "Práctica de vocabulario de developer" },
    ],

    sectionUselessTitle: "Is Duolingo useless?",
    sectionUselessSubtitle: "¿Es Duolingo inútil?",
    sectionUselessBody:
      "Respuesta corta: no.\n\nDuolingo es un buen hábito de calentamiento. Diez minutos de Duolingo más treinta minutos de práctica real de developer es mejor que cuarenta minutos de Duolingo.\n\nEl problema es cuando Duolingo se convierte en tu herramienta principal de aprendizaje de inglés. Cuando pasas 40 minutos al día en Duolingo y lo llamas práctica de inglés, estás dedicando la mayor parte de tu tiempo a las cosas equivocadas.\n\nUsa Duolingo para lo que se le da bien: mantener un hábito diario y repasar básicos. Pero asegúrate de que la mayor parte de tu tiempo de práctica sea el inglés que importa para tu trabajo específico.",
    uselessBox: {
      heading: "La regla 80/20 para el inglés de developer",
      body: "Dedica el 80% de tu tiempo de práctica al inglés específico de developer: standups, code reviews, emails técnicos, vocabulario que usas en el trabajo. Usa Duolingo u otras apps para el 20% restante como hábito de calentamiento.",
    },

    sectionPracticeTitle: "Keep practicing with developer-specific exercises",
    sectionPracticeSubtitle: "Sigue practicando con ejercicios para developers",
    practiceLinks: [
      { href: "/a1/daily-standup", label: "Ejercicios de daily standup (A1)" },
      { href: "/a1/talking-about-code", label: "Ejercicios de hablar sobre código (A1)" },
      { href: "/practice/developer-vocabulary", label: "Práctica de vocabulario de developer" },
      { href: "/ingles-para-programadores", label: "Inglés para programadores: la guía completa" },
    ],

    relatedTitle: "Artículos relacionados",
    relatedLinks: [
      { href: "/ingles-para-programadores", label: "Inglés para programadores: la guía completa" },
      { href: "/cefr-for-developers", label: "Niveles CEFR para developers: qué significa cada nivel en el trabajo" },
      { href: "/standup-phrases", label: "50 frases para tu daily standup" },
      { href: "/coding-acronyms", label: "Acrónimos y abreviaciones de developers" },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Duolingo construye un hábito diario y es útil de A0 a A1, pero fue diseñado para turistas, no para developers.",
      "La brecha de vocabulario es el problema central: términos como pull request, regression y merge conflict no aparecen en Duolingo.",
      "Duolingo entrena el reconocimiento (elegir la respuesta correcta); tu trabajo requiere producción (hablar y escribir bajo presión).",
      "La mayoría de los developers se estancan en A2-B1 porque Duolingo los mantiene en el bucle de principiante. Llegar a B2 requiere practicar situaciones específicas de developer.",
      "Usa Duolingo para el 20% de tu práctica como hábito de calentamiento. Dedica el 80% a frases de standup, comentarios de code review y vocabulario técnico.",
    ],
  },
};

type LevelColor = "red" | "yellow" | "green";

const levelColorMap: Record<LevelColor, { border: string; dot: string; bg: string; text: string }> = {
  red: { border: "border-red-200", dot: "bg-red-500", bg: "bg-red-50", text: "text-red-700" },
  yellow: { border: "border-yellow-200", dot: "bg-yellow-400", bg: "bg-yellow-50", text: "text-yellow-800" },
  green: { border: "border-green-200", dot: "bg-green-500", bg: "bg-green-50", text: "text-green-800" },
};

const iconMap: Record<string, React.ReactNode> = {
  code: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
      <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    </svg>
  ),
  practice: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
    </svg>
  ),
  vocab: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
      <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z" />
    </svg>
  ),
  level: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
    </svg>
  ),
  linguae: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93V18c0-.55-.45-1-1-1s-1 .45-1 1v1.93C7.06 19.48 4.52 16.94 4.07 14H6c.55 0 1-.45 1-1s-.45-1-1-1H4.07C4.52 8.06 7.06 5.52 11 5.07V7c0 .55.45 1 1 1s1-.45 1-1V5.07C16.94 5.52 19.48 8.06 19.93 11H18c-.55 0-1 .45-1 1s.45 1 1 1h1.93c-.45 2.94-2.99 5.48-5.93 5.93z" />
    </svg>
  ),
};

export default function DuolingoInglesTecnicoContent() {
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
          <p className="text-xl text-gray-500 leading-relaxed mb-10">{C.subtitle}</p>

          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-16">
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

          {/* Section 1: What Duolingo is good at */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionGoodTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionGoodSubtitle}</p>
            {C.sectionGoodBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {C.goodPoints.map((item, i) => (
                <div key={i} className="border border-green-100 rounded-2xl p-5 bg-green-50">
                  <p className="font-semibold text-green-800 mb-1">{item.point}</p>
                  <p className="text-sm text-green-700">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Vocabulary problem */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionVocabTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionVocabSubtitle}</p>
            {C.sectionVocabBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs">
                      {C.vocabTableDuolingo}
                    </th>
                    <th className="text-left py-3 px-4 text-[rgb(255,55,1)] font-semibold uppercase tracking-wide text-xs">
                      {C.vocabTableDeveloper}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.vocabTable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-mono text-gray-500 align-top text-xs">
                        &quot;{row.duolingo}&quot;
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-gray-800 align-top text-xs">
                        &quot;{row.developer}&quot;
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {C.vocabAfterTable.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.vocabLinksTitle}</p>
              <ul className="space-y-2">
                {C.vocabLinks.map((link) => (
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

          {/* Section 3: Speaking problem */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionSpeakingTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionSpeakingSubtitle}</p>
            {C.sectionSpeakingBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-4 mt-6">
              {C.speakingScenarios.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-5">
                  <p className="text-sm font-semibold text-gray-700 mb-2">{item.scenario}</p>
                  <p className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-3 text-gray-700 mb-3">
                    {item.example}
                  </p>
                  <p className="text-sm text-gray-500 italic">{item.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.speakingLinksTitle}</p>
              <ul className="space-y-2">
                {C.speakingLinks.map((link) => (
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

          {/* Section 4: Context problem */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionContextTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionContextSubtitle}</p>
            {C.sectionContextBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <ul className="mt-4 space-y-3 mb-6">
              {C.contextItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            {C.contextAfter.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.contextLinksTitle}</p>
              <ul className="space-y-2">
                {C.contextLinks.map((link) => (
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

          {/* Section 5: Level problem */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionLevelTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionLevelSubtitle}</p>
            {C.sectionLevelBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="space-y-4 mt-6">
              {C.levelComparison.map((item, i) => {
                const c = levelColorMap[item.color];
                return (
                  <div key={i} className={`border ${c.border} rounded-2xl p-5`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${c.dot}`} />
                      <span className={`font-bold text-lg ${c.text}`}>{item.level}</span>
                    </div>
                    <p className={`text-sm font-mono ${c.bg} rounded-lg px-4 py-2 ${c.text} mb-2`}>
                      {item.duolingo}
                    </p>
                    <p className="text-sm text-gray-600 italic">{item.developer}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.levelLinksTitle}</p>
              <ul className="space-y-2">
                {C.levelLinks.map((link) => (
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

          {/* Section 6: Alternatives */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionAlternativesTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionAlternativesSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionAlternativesBody}</p>
            <div className="space-y-4">
              {C.alternatives.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-5 flex gap-4 items-start">
                  <div className="mt-0.5 shrink-0">
                    {iconMap[item.icon]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">{item.title}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 rounded-2xl border border-[rgb(255,55,1)] bg-orange-50">
              <p className="text-sm font-semibold text-[rgb(255,55,1)] mb-3">{C.alternativesLinksTitle}</p>
              <ul className="space-y-2">
                {C.alternativesLinks.map((link) => (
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

          {/* Section 7: Is Duolingo useless? */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionUselessTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionUselessSubtitle}</p>
            {C.sectionUselessBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6 border border-blue-200 rounded-2xl p-6 bg-blue-50">
              <p className="font-semibold text-blue-900 mb-2">{C.uselessBox.heading}</p>
              <p className="text-blue-800 text-sm leading-relaxed">{C.uselessBox.body}</p>
            </div>
          </section>

          {/* Section 8: Keep practicing */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.sectionPracticeTitle}</h2>
            <p className="text-sm text-gray-400 mb-6 italic">{C.sectionPracticeSubtitle}</p>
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

          {/* Related articles */}
          <section className="mt-16 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{C.relatedTitle}</h2>
            <ul className="space-y-3">
              {C.relatedLinks.map((link) => (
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

          <div className="mt-8">
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
