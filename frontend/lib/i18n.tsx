"use client";

import { createContext, useContext, useState } from "react";

export type Lang = "en" | "es";

const en = {
  nav: {
    learn: "Learn",
    progress: "Progress",
    leaderboard: "Leaderboard",
    account: "Account",
    logOut: "Log out",
    logIn: "Log in",
    signUpFree: "Sign up free",
    howItWorks: "How it works",
    topics: "Topics",
    pricing: "Pricing",
  },
  hero: {
    badge: "English for Software Developers",
    headline1: { before: "You know how to ", highlight: "code," },
    headline2: { before: "now learn to ", highlight: "explain it in English" },
    body: "Other learning apps teach you to order lunch. We teach you the English that gets you hired by a US company, doubles your rate, and means you never freeze mid-sentence in the interview that could have changed everything.",
    startFree: "Start for free",
    seeHow: "See how it works",
    disclaimer: "No credit card required · Available in Spanish",
    stats: [
      { key: "exercises", value: "10,000+", label: "interactive exercises" },
      { key: "topics", value: "13+ topics", label: "covering real work scenarios" },
      { key: "time", value: "5 min/day", label: "is all it takes" },
    ],
  },
  features: {
    heading: "Everything you need. Nothing you don't.",
    subheading:
      "Lingua-e is focused. It does one thing: gets you speaking and writing English at work with confidence.",
    items: [
      {
        title: "Built around your actual job",
        description:
          "Every lesson is rooted in real developer scenarios — not small talk about the weather. You practice the language of pull requests, incident reports, and technical proposals.",
      },
      {
        title: "Topic-based paths, not a rigid tree",
        description:
          "Choose what matters to you right now. Need to improve in code reviews this week? Go there directly. Lingua-e adapts to your priorities, not a fixed linear curriculum.",
      },
      {
        title: "Six exercise types that actually work",
        description:
          "Fill-the-gap, multiple choice, listening, reordering, reading comprehension, and odd-one-out — all designed to build muscle memory for the phrases you'll use tomorrow.",
      },
      {
        title: "Made for Spanish speakers",
        description:
          "Hints and explanations are available in your native language. We know exactly where Spanish speakers get tripped up in English — and we fix it.",
      },
      {
        title: "Streak-based motivation",
        description:
          "Consistency beats intensity. Five minutes a day builds more fluency than two hours on the weekend. Track your streak and watch your confidence compound.",
      },
      {
        title: "Track your CEFR level",
        description:
          "Start at your current level — A1 to C2 — and see yourself move up. Know exactly where you stand and what to work on next.",
      },
    ],
  },
  howItWorks: {
    heading: "How it works",
    subheading: "No fluff. Just a simple loop that builds real fluency, fast.",
    steps: [
      {
        title: "Pick a topic that matters to you",
        description:
          "Choose from paths like Daily Standup, Code Reviews, Technical Writing, Incident Response, and more. Your learning follows your actual work — not someone else's curriculum.",
      },
      {
        title: "Practice with real exercises",
        description:
          "Complete short, focused exercises built around authentic developer language. Listen, read, type, and think in English — all in under 10 minutes a day.",
      },
      {
        title: "Get instant, clear feedback",
        description:
          "Every answer is graded instantly. When you're wrong, you see the correct form and why — with explanations in your native language if you need them.",
      },
      {
        title: "Watch your level and streak grow",
        description:
          "Your CEFR level updates as you progress. Your streak keeps you accountable. In weeks, you'll notice the difference in real conversations.",
      },
    ],
  },
  testimonials: {
    heading: "What developers are saying",
    items: [
      {
        quote:
          "I was terrified of standups. After three weeks of Lingua-e, I'm the one leading the report. The technical phrases are exactly what we use on Jira.",
        author: "Elena R.",
        role: "Senior Fullstack Engineer",
      },
      {
        quote:
          "The feedback in Spanish is the killer feature. Understanding why a preposition is wrong makes it stick forever. Best career investment this year.",
        author: "Marco T.",
        role: "DevOps Specialist",
      },
      {
        quote:
          "My PR comments used to sound aggressive by accident. This taught me how to give professional, kind feedback that actually gets my points across.",
        author: "David G.",
        role: "Frontend Developer",
      },
    ],
  },
  topicsSection: {
    heading: "Learning paths built for your work",
    subheading:
      "Every topic covers the real scenarios you face every week. No textbook English. No generic phrases.",
    exercises: (n: number) => `${n} exercises`,
    items: [
      {
        title: "Daily Standup",
        description:
          "Report progress, flag blockers, and sound fluent doing it.",
      },
      {
        title: "Code Reviews",
        description:
          "Give and receive feedback clearly, professionally, and kindly.",
      },
      {
        title: "Technical Writing",
        description:
          "Write documentation, PRs, and Slack messages people actually read.",
      },
      {
        title: "Incident Response",
        description:
          "Communicate calmly and clearly when everything is on fire.",
      },
      {
        title: "Job Interviews",
        description:
          "Answer technical and behavioural questions with confidence.",
      },
      {
        title: "Presenting to Stakeholders",
        description: "Explain technical decisions to non-technical audiences.",
      },
    ],
  },
  cta: {
    heading: "Ready to join the developers leading in English?",
    subheading:
      "Join 2,500+ Spanish-speaking developers already using Lingua-e to advance their careers.",
    startFree: "Start free trial",
    seePricing: "See pricing",
  },
  footer: {
    tagline:
      "English for software developers who are ready to be heard.",
    product: "Product",
    company: "Company",
    howItWorks: "How it works",
    topics: "Topics",
    pricing: "Pricing",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    allRights: "All rights reserved.",
    madeWith: "Made with ❤️ by",
  },
  auth: {
    loginTitle: "Welcome back",
    loginSubtitle: "Log in to continue learning",
    signupTitle: "Create your account",
    signupSubtitle: "Start learning English for Developers for free",
    continueGoogle: "Continue with Google",
    continueMicrosoft: "Continue with Microsoft",
    or: "or",
    email: "Email",
    password: "Password",
    name: "Name",
    confirmPassword: "Confirm password",
    loggingIn: "Logging in…",
    logIn: "Log in",
    creatingAccount: "Creating account…",
    createAccount: "Create account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    signUpFree: "Sign up free",
    errorInvalid: "Invalid email or password. Please try again.",
    errorPasswordMatch: "Passwords do not match.",
    errorEmailExists: "An account with this email already exists.",
    errorGeneric: "Something went wrong. Please try again.",
    errorSignInFailed: "Account created but sign-in failed. Please log in.",
    placeholderName: "Your name",
    placeholderEmail: "you@example.com",
  },
  welcome: {
    title: "Welcome!",
    body: "You are ready to start learning English. We will show you translations in Spanish to help you along the way.",
    getStarted: "Get started",
    saving: "Saving…",
  },
  onboarding: {
    welcomeUser: (name: string) => `Welcome, ${name}!`,
    letsSetUp: "Let's set you up. What best describes you?",
    startScratch: "Start from scratch",
    startScratchDesc: "I'm a beginner — set me up at A1 and let's go!",
    knowEnglish: "I already know some English",
    knowEnglishDesc: "Choose your level and jump in from where you are.",
    back: "← Back",
    whatsYourLevel: "What's your level?",
    pickLevel: "Pick the one that best describes your English right now.",
    comingSoon: "Coming soon",
    comingSoonNotice:
      "C1 and C2 levels are not available yet. We'll email you as soon as they launch!",
    saving: "Saving…",
    confirmLevel: "Confirm my level",
    error: "Something went wrong. Please try again.",
    levelDescriptions: {
      A1: "Basic greetings and simple phrases",
      A2: "Everyday expressions, familiar topics",
      B1: "Most work situations, clear standard speech",
      B2: "Complex topics, fluent interaction",
      C1: "Demanding professional & technical texts",
      C2: "Virtually everything with ease",
    },
    cefrLabels: {
      A1: "Beginner",
      A2: "Elementary",
      B1: "Intermediate",
      B2: "Upper Intermediate",
      C1: "Advanced",
      C2: "Proficient",
    },
  },
  learn: {
    levelProgress: (level: string) => `${level} Progress`,
    heading: "Learning paths",
    subheading:
      "Choose a topic and start practising the English you use every day at work.",
    comingUpNext: "Coming up next",
    comingUpNextDesc:
      "Keep practising to unlock these topics at the next level.",
    start: "Start",
    completed: "Completed",
    lessons: (n: number) => `${n} lesson${n !== 1 ? "s" : ""}`,
  },
  topic: {
    back: "← Back",
    noLessons: "No lessons yet — check back soon.",
    done: "Done",
    notStarted: "Not started",
    difficultyLabels: [
      "Beginner",
      "Elementary",
      "Intermediate",
      "Upper-intermediate",
      "Advanced",
    ] as string[],
  },
  lesson: {
    exerciseOf: (n: number, m: number) => `Exercise ${n} of ${m}`,
    noExercises: "No exercises for your level",
    noExercisesDesc:
      "This lesson has no exercises yet. Continue with another lesson or go back to the topic.",
    updateLevel: "Update my level",
    backToTopic: "Back to topic",
    backToTopicLink: "← Back to topic",
    lessonComplete: "Lesson complete!",
    notQuite: "Not quite there yet",
    passedResult: (correct: number, total: number) =>
      `You got ${correct} out of ${total} correct. Great job!`,
    failedResult: (correct: number, total: number, threshold: number) =>
      `You got ${correct} out of ${total} correct. You need at least ${threshold} to pass — give it another try!`,
    continueLearning: "Continue learning",
    tryAgain: "Try again",
    backToLessons: "Back to lessons",
  },
  progress: {
    title: "Progress",
    skills: "Skills",
    skillLabels: {
      grammar: "Grammar",
      listening: "Listening",
      speaking: "Speaking",
      reading: "Reading",
      writing: "Writing",
    } as Record<string, string>,
    noExercisesYet: "No exercises yet",
    accuracy: (n: number) => `${n}% accuracy`,
    completionPct: (n: number) => `${n}% completion`,
    streak: "Streak",
    dayStreak: "day streak",
    practiceToday: " — practice today!",
    thisWeek: "This week",
    startStreak: "Start your streak today!",
    streakMsg: (n: number, practiced: boolean) =>
      `${n} day${n !== 1 ? "s" : ""} streak${practiced ? "!" : " — practice today!"}`,
    leaderboard: "Leaderboard",
    allTime: "All Time",
    thisWeekTab: "This Week",
    couldNotLoad: "Could not load progress. Try again later.",
  },
  leaderboard: {
    title: "Leaderboard",
    allTime: "All Time",
    thisWeek: "This Week",
    noScores: "No scores yet — start practicing!",
    rank: "Rank",
    user: "User",
    level: "Level",
    fluencyScore: "Fluency Score",
    you: "You",
  },
  account: {
    title: "Account",
    subtitle: "Manage your profile and preferences.",
    couldNotLoad: "Could not load your profile. Please try again.",
    profile: "Profile",
    nameLabel: "Name",
    noName: "No name set",
    edit: "Edit",
    addName: "Add name",
    save: "Save",
    saving: "Saving…",
    cancel: "Cancel",
    emailLabel: "Email",
    planLabel: "Plan",
    premium: "Premium",
    free: "Free",
    englishLevel: "English level",
    englishLevelDescPaid: "Update your level as your English improves.",
    englishLevelDescFree:
      "Upgrade to Premium to change your level at any time.",
    levelUpdated: "Level updated!",
    couldNotUpdateLevel: "Could not update your level.",
    notifications: "Notifications",
    notificationsDesc:
      "Receive emails about your progress, streaks, and new content.",
    emailNotifications: "Email notifications",
    couldNotUpdateNotif: "Could not update notification settings.",
    deleteAccount: "Delete account",
    deleteAccountDesc:
      "Permanently delete your account and all your data. This cannot be undone.",
    deleteMyAccount: "Delete my account",
    confirmDeleteMsg:
      "Are you sure? This will permanently erase all your progress and data.",
    yesDelete: "Yes, delete everything",
    deleting: "Deleting…",
    couldNotDelete: "Could not delete your account. Please try again.",
    couldNotUpdateName: "Could not update your name.",
  },
};

type Translations = typeof en;

const es: Translations = {
  nav: {
    learn: "Aprender",
    progress: "Progreso",
    leaderboard: "Clasificación",
    account: "Cuenta",
    logOut: "Cerrar sesión",
    logIn: "Iniciar sesión",
    signUpFree: "Registrarse gratis",
    howItWorks: "Cómo funciona",
    topics: "Temas",
    pricing: "Precios",
  },
  hero: {
    badge: "Inglés para Desarrolladores de Software",
    headline1: { before: "Sabes cómo ", highlight: "programar" },
    headline2: { before: "ahora aprende a ", highlight: "explicarlo en inglés" },
    body: "Otras apps te enseñan a pedir el almuerzo. Nosotros te enseñamos el inglés que te consigue trabajo en una empresa de EEUU, duplica tu tarifa, y hace que nunca te quedes en blanco en la entrevista que podría haberlo cambiado todo.",
    startFree: "Empezar gratis",
    seeHow: "Ver cómo funciona",
    disclaimer: "Sin tarjeta de crédito · Disponible en español",
    stats: [
      { key: "exercises", value: "10.000+", label: "ejercicios interactivos" },
      { key: "topics", value: "13+ temas", label: "que cubren escenarios reales de trabajo" },
      { key: "time", value: "5 min/día", label: "es todo lo que se necesita" },
    ],
  },
  features: {
    heading: "Todo lo que necesitas. Nada más.",
    subheading:
      "Lingua-e es enfocada. Hace una sola cosa: lograr que hables y escribas inglés en el trabajo con confianza.",
    items: [
      {
        title: "Diseñado para tu trabajo real",
        description:
          "Cada lección está basada en escenarios reales de desarrolladores — no en charlas sobre el tiempo. Practicas el lenguaje de pull requests, informes de incidentes y propuestas técnicas.",
      },
      {
        title: "Rutas por tema, no un árbol rígido",
        description:
          "Elige lo que te importa ahora mismo. ¿Necesitas mejorar en code reviews esta semana? Ve directamente allí. Lingua-e se adapta a tus prioridades, no a un currículo lineal fijo.",
      },
      {
        title: "Seis tipos de ejercicios que funcionan",
        description:
          "Rellenar huecos, opción múltiple, escucha, reordenamiento, comprensión lectora y el intruso — todos diseñados para crear memoria muscular de las frases que usarás mañana.",
      },
      {
        title: "Hecho para hispanohablantes",
        description:
          "Las pistas y explicaciones están disponibles en tu idioma. Sabemos exactamente dónde los hispanohablantes se tropiezan con el inglés — y lo solucionamos.",
      },
      {
        title: "Motivación basada en rachas",
        description:
          "La constancia supera a la intensidad. Cinco minutos al día construyen más fluidez que dos horas el fin de semana. Sigue tu racha y ve cómo crece tu confianza.",
      },
      {
        title: "Sigue tu nivel CEFR",
        description:
          "Empieza en tu nivel actual — de A1 a C2 — y ve cómo subes. Sabe exactamente dónde estás y en qué trabajar a continuación.",
      },
    ],
  },
  howItWorks: {
    heading: "Cómo funciona",
    subheading:
      "Sin relleno. Solo un ciclo simple que construye fluidez real, rápido.",
    steps: [
      {
        title: "Elige un tema que te importe",
        description:
          "Elige entre rutas como Daily Standup, Code Reviews, Technical Writing, Respuesta a Incidentes y más. Tu aprendizaje sigue tu trabajo real — no el currículo de otra persona.",
      },
      {
        title: "Practica con ejercicios reales",
        description:
          "Completa ejercicios cortos y enfocados basados en lenguaje auténtico de desarrolladores. Escucha, lee, escribe y piensa en inglés — todo en menos de 10 minutos al día.",
      },
      {
        title: "Recibe feedback instantáneo y claro",
        description:
          "Cada respuesta se evalúa al instante. Cuando te equivocas, ves la forma correcta y el porqué — con explicaciones en tu idioma si las necesitas.",
      },
      {
        title: "Ve crecer tu nivel y tu racha",
        description:
          "Tu nivel CEFR se actualiza a medida que progresas. Tu racha te mantiene responsable. En semanas, notarás la diferencia en conversaciones reales.",
      },
    ],
  },
  testimonials: {
    heading: "Lo que dicen los desarrolladores",
    items: [
      {
        quote:
          "Me aterraban los standups. Después de tres semanas con Lingua-e, soy yo quien lidera el reporte. Las frases técnicas son exactamente las que usamos en Jira.",
        author: "Elena R.",
        role: "Senior Fullstack Engineer",
      },
      {
        quote:
          "El feedback en español es la característica estrella. Entender por qué una preposición está mal hace que se quede para siempre. La mejor inversión en mi carrera este año.",
        author: "Marco T.",
        role: "DevOps Specialist",
      },
      {
        quote:
          "Mis comentarios en PRs sonaban agresivos sin querer. Esto me enseñó a dar feedback profesional y amable que realmente transmite mis puntos.",
        author: "David G.",
        role: "Frontend Developer",
      },
    ],
  },
  topicsSection: {
    heading: "Rutas de aprendizaje diseñadas para tu trabajo",
    subheading:
      "Cada tema cubre los escenarios reales que enfrentas cada semana. Sin inglés de libro de texto. Sin frases genéricas.",
    exercises: (n: number) => `${n} ejercicios`,
    items: [
      {
        title: "Daily Standup",
        description:
          "Reporta el progreso, señala bloqueos y suena fluido haciéndolo.",
      },
      {
        title: "Code Reviews",
        description:
          "Da y recibe feedback de forma clara, profesional y amable.",
      },
      {
        title: "Technical Writing",
        description:
          "Escribe documentación, PRs y mensajes de Slack que la gente realmente lea.",
      },
      {
        title: "Incident Response",
        description:
          "Comunícate con calma y claridad cuando todo está en llamas.",
      },
      {
        title: "Job Interviews",
        description:
          "Responde preguntas técnicas y conductuales con confianza.",
      },
      {
        title: "Presenting to Stakeholders",
        description: "Explica decisiones técnicas a audiencias no técnicas.",
      },
    ],
  },
  cta: {
    heading: "¿Listo para unirte a los desarrolladores que lideran en inglés?",
    subheading:
      "Únete a más de 2.500 desarrolladores hispanohablantes que ya usan Lingua-e para avanzar en sus carreras.",
    startFree: "Empezar prueba gratuita",
    seePricing: "Ver precios",
  },
  footer: {
    tagline:
      "Inglés para desarrolladores de software listos para ser escuchados.",
    product: "Producto",
    company: "Empresa",
    howItWorks: "Cómo funciona",
    topics: "Temas",
    pricing: "Precios",
    about: "Acerca de",
    privacy: "Privacidad",
    terms: "Términos",
    allRights: "Todos los derechos reservados.",
    madeWith: "Hecho con ❤️ por",
  },
  auth: {
    loginTitle: "Bienvenido de vuelta",
    loginSubtitle: "Inicia sesión para continuar aprendiendo",
    signupTitle: "Crea tu cuenta",
    signupSubtitle: "Empieza a aprender inglés para Developers gratis",
    continueGoogle: "Continuar con Google",
    continueMicrosoft: "Continuar con Microsoft",
    or: "o",
    email: "Correo electrónico",
    password: "Contraseña",
    name: "Nombre",
    confirmPassword: "Confirmar contraseña",
    loggingIn: "Iniciando sesión…",
    logIn: "Iniciar sesión",
    creatingAccount: "Creando cuenta…",
    createAccount: "Crear cuenta",
    noAccount: "¿No tienes cuenta?",
    haveAccount: "¿Ya tienes cuenta?",
    signUpFree: "Regístrate gratis",
    errorInvalid:
      "Correo o contraseña incorrectos. Por favor, inténtalo de nuevo.",
    errorPasswordMatch: "Las contraseñas no coinciden.",
    errorEmailExists: "Ya existe una cuenta con este correo electrónico.",
    errorGeneric: "Algo salió mal. Por favor, inténtalo de nuevo.",
    errorSignInFailed:
      "Cuenta creada pero el inicio de sesión falló. Por favor, inicia sesión.",
    placeholderName: "Tu nombre",
    placeholderEmail: "tu@ejemplo.com",
  },
  welcome: {
    title: "¡Bienvenido!",
    body: "Estás listo para empezar a aprender inglés. Te mostraremos traducciones en español para ayudarte en el camino.",
    getStarted: "Comenzar",
    saving: "Guardando…",
  },
  onboarding: {
    welcomeUser: (name: string) => `¡Bienvenido, ${name}!`,
    letsSetUp: "Vamos a configurarte. ¿Qué te describe mejor?",
    startScratch: "Empezar desde cero",
    startScratchDesc: "Soy principiante — ponme en A1 y ¡vamos!",
    knowEnglish: "Ya sé algo de inglés",
    knowEnglishDesc: "Elige tu nivel y empieza desde donde estás.",
    back: "← Atrás",
    whatsYourLevel: "¿Cuál es tu nivel?",
    pickLevel: "Elige el que mejor describe tu inglés en este momento.",
    comingSoon: "Próximamente",
    comingSoonNotice:
      "Los niveles C1 y C2 aún no están disponibles. ¡Te avisaremos por correo cuando se lancen!",
    saving: "Guardando…",
    confirmLevel: "Confirmar mi nivel",
    error: "Algo salió mal. Por favor, inténtalo de nuevo.",
    levelDescriptions: {
      A1: "Saludos básicos y frases simples",
      A2: "Expresiones cotidianas, temas familiares",
      B1: "La mayoría de situaciones laborales, habla estándar clara",
      B2: "Temas complejos, interacción fluida",
      C1: "Textos profesionales y técnicos exigentes",
      C2: "Prácticamente todo con facilidad",
    },
    cefrLabels: {
      A1: "Principiante",
      A2: "Elemental",
      B1: "Intermedio",
      B2: "Intermedio alto",
      C1: "Avanzado",
      C2: "Competente",
    },
  },
  learn: {
    levelProgress: (level: string) => `Progreso en ${level}`,
    heading: "Rutas de aprendizaje",
    subheading:
      "Elige un tema y empieza a practicar el inglés que usas cada día en el trabajo.",
    comingUpNext: "Próximamente",
    comingUpNextDesc:
      "Sigue practicando para desbloquear estos temas en el siguiente nivel.",
    start: "Comenzar",
    completed: "Completado",
    lessons: (n: number) => `${n} lección${n !== 1 ? "es" : ""}`,
  },
  topic: {
    back: "← Atrás",
    noLessons: "Sin lecciones aún — vuelve pronto.",
    done: "Hecho",
    notStarted: "Sin empezar",
    difficultyLabels: [
      "Principiante",
      "Elemental",
      "Intermedio",
      "Intermedio alto",
      "Avanzado",
    ] as string[],
  },
  lesson: {
    exerciseOf: (n: number, m: number) => `Ejercicio ${n} de ${m}`,
    noExercises: "Sin ejercicios para tu nivel",
    noExercisesDesc:
      "Esta lección aún no tiene ejercicios. Continúa con otra lección o vuelve al tema.",
    updateLevel: "Actualizar mi nivel",
    backToTopic: "Volver al tema",
    backToTopicLink: "← Volver al tema",
    lessonComplete: "¡Lección completada!",
    notQuite: "Aún no lo consigues",
    passedResult: (correct: number, total: number) =>
      `Respondiste ${correct} de ${total} correctamente. ¡Muy bien!`,
    failedResult: (correct: number, total: number, threshold: number) =>
      `Respondiste ${correct} de ${total} correctamente. Necesitas al menos ${threshold} para pasar — ¡inténtalo de nuevo!`,
    continueLearning: "Continuar aprendiendo",
    tryAgain: "Intentar de nuevo",
    backToLessons: "Volver a las lecciones",
  },
  progress: {
    title: "Progreso",
    skills: "Habilidades",
    skillLabels: {
      grammar: "Gramática",
      listening: "Comprensión auditiva",
      speaking: "Expresión oral",
      reading: "Comprensión lectora",
      writing: "Expresión escrita",
    } as Record<string, string>,
    noExercisesYet: "Sin ejercicios aún",
    accuracy: (n: number) => `${n}% precisión`,
    completionPct: (n: number) => `${n}% completado`,
    streak: "Racha",
    dayStreak: "días de racha",
    practiceToday: " — ¡practica hoy!",
    thisWeek: "Esta semana",
    startStreak: "¡Empieza tu racha hoy!",
    streakMsg: (n: number, practiced: boolean) =>
      `Racha de ${n} día${n !== 1 ? "s" : ""}${practiced ? "!" : " — ¡practica hoy!"}`,
    leaderboard: "Clasificación",
    allTime: "Todo el tiempo",
    thisWeekTab: "Esta semana",
    couldNotLoad: "No se pudo cargar el progreso. Inténtalo más tarde.",
  },
  leaderboard: {
    title: "Clasificación",
    allTime: "Todo el tiempo",
    thisWeek: "Esta semana",
    noScores: "Sin puntuaciones aún — ¡empieza a practicar!",
    rank: "Posición",
    user: "Usuario",
    level: "Nivel",
    fluencyScore: "Puntuación de fluidez",
    you: "Tú",
  },
  account: {
    title: "Cuenta",
    subtitle: "Gestiona tu perfil y preferencias.",
    couldNotLoad: "No se pudo cargar tu perfil. Por favor, inténtalo de nuevo.",
    profile: "Perfil",
    nameLabel: "Nombre",
    noName: "Sin nombre",
    edit: "Editar",
    addName: "Añadir nombre",
    save: "Guardar",
    saving: "Guardando…",
    cancel: "Cancelar",
    emailLabel: "Correo electrónico",
    planLabel: "Plan",
    premium: "Premium",
    free: "Gratis",
    englishLevel: "Nivel de inglés",
    englishLevelDescPaid: "Actualiza tu nivel a medida que tu inglés mejora.",
    englishLevelDescFree:
      "Actualiza a Premium para cambiar tu nivel en cualquier momento.",
    levelUpdated: "¡Nivel actualizado!",
    couldNotUpdateLevel: "No se pudo actualizar tu nivel.",
    notifications: "Notificaciones",
    notificationsDesc:
      "Recibe correos sobre tu progreso, rachas y nuevo contenido.",
    emailNotifications: "Notificaciones por correo",
    couldNotUpdateNotif: "No se pudieron actualizar las notificaciones.",
    deleteAccount: "Eliminar cuenta",
    deleteAccountDesc:
      "Elimina permanentemente tu cuenta y todos tus datos. Esta acción no se puede deshacer.",
    deleteMyAccount: "Eliminar mi cuenta",
    confirmDeleteMsg:
      "¿Estás seguro? Esto eliminará permanentemente todo tu progreso y datos.",
    yesDelete: "Sí, eliminar todo",
    deleting: "Eliminando…",
    couldNotDelete:
      "No se pudo eliminar tu cuenta. Por favor, inténtalo de nuevo.",
    couldNotUpdateName: "No se pudo actualizar tu nombre.",
  },
};

const translations = { en, es };

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "en", setLang: () => {} });

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const stored = localStorage.getItem("ui-lang");
    return stored === "es" || stored === "en" ? stored : "en";
  });

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("ui-lang", l);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

export function useT() {
  const { lang } = useLang();
  return translations[lang];
}
