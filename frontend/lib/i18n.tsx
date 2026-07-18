"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export type Lang = "en" | "es";

const en = {
  nav: {
    learn: "Learn",
    progress: "Progress",
    leaderboard: "Leaderboard",
    account: "Account",
    logOut: "Log out",
    home: "Home",
    logIn: "Log in",
    signUpFree: "Sign up",
    howItWorks: "How it works",
    topics: "Topics",
    about: "About",
    pricing: "Pricing",
    freeLessons: "Try it",
  },
  hero: {
    badge: "English for Software Developers",
    headline1: { before: "You know how to ", highlight: "code" },
    headline2: { before: "but you ", highlight1: "freeze", middle: " when you have to explain it in ", highlight2: "English" },
    body: "Lingua-e fixes that with real developer scenarios: daily stand ups, code reviews, technical interviews, and the conversations that actually get you hired.",
    startFree: "Start for FREE",
    seeHow: "See how it works",
    tryFree: "Try a free A1 lesson, no sign-up needed",
    disclaimer: "7 days free · No credit card required · Available in Spanish",
    stats: [
      { key: "exercises", value: "10,000+", label: "interactive exercises" },
      { key: "topics", value: "13+ topics", label: "covering real work scenarios" },
      { key: "time", value: "5 min/day", label: "is all it takes" },
    ],
  },
  features: {
    heading: { brand: "Developers", middle: " need very ", highlight: "specific English" },
    subheading:
      "Knowing how to order coffee won't get you hired by a US company. Lingua-e teaches you the English you actually use: standups, code reviews, offer negotiations, and more.",
    items: [
      {
        title: "Workday Scenarios",
        description:
          "You don't need to talk about the weather. You need to explain why the deploy failed, push back on an unrealistic deadline, and describe your architecture to someone who's never met you. Every lesson is built around those moments.",
      },
      {
        title: "Your priorities, your path",
        description:
          "Struggling with code reviews this week? Go there. Preparing for an interview next month? Start there. No fixed curriculum, no mandatory units, you move through what matters to you right now.",
      },
      {
        title: "18 exercise types to reach fluency",
        description:
          "Exercises designed to train real-world English: understand fast conversations, respond without freezing, speak naturally without translating, and read technical content with confidence, so you can use English in real time, without thinking.",
      },
    ],
  },
  whoItsFor: {
    heading: { before: "This is for ", highlight: "developers", after: " who" },
    intro: "",
    items: [
      "Already understand some English",
      "Learn on their own",
      "Are tired of \"knowing\" English but not using it",
      "Want to feel confident in real conversations",
    ],
    notFor1: "This is not for beginners.",
    notFor2: "This is not a grammar course.",
  },
  howItWorks: {
    heading: "How it works",
    subheading: "No fluff. Just a simple loop that builds real fluency, fast.",
    steps: [
      {
        title: "Pick a topic that matters to you",
        description:
          "Choose from paths like Daily Standup, Talking about Code, Sprint Review, Retrospective, and more. Your learning follows your actual work and English level.",
      },
      {
        title: "Practice with real exercises",
        description:
          "Complete short, focused exercises built around authentic developer language. Listen, read, type, and think in English, all in under 5 minutes a day.",
      },
      {
        title: "Get instant, clear feedback",
        description:
          "Every answer is graded instantly. When you're wrong, you see the correct form and why, with explanations in your native language if you need them.",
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
    heading: { before: "Learning paths built for your ", highlight: "development work" },
    subheading:
      "Every topic covers the real scenarios you face every week. No textbook English. No generic phrases.",
    exercises: (n: number) => `${n} exercises`,
    moreTopics: { before: "And more topics waiting for you once you ", link: "sign up", after: "." },
    items: [
      {
        title: "Daily Standup",
        description:
          "Report progress, flag blockers, and sound fluent doing it.",
      },
      {
        title: "Talking about Code",
        description:
          "Describe what your code does, explain your decisions, and walk teammates through your work.",
      },
      {
        title: "Sprint Review",
        description:
          "Present completed work to your team and stakeholders with confidence.",
      },
      {
        title: "Sprint Planning",
        description:
          "Discuss tasks, estimate effort, and commit to sprint goals clearly.",
      },
      {
        title: "Sprint Retrospective",
        description:
          "Share what went well, what did not, and how to improve as a team.",
      },
      {
        title: "Feedback",
        description:
          "Give and receive constructive feedback clearly and professionally.",
      },
    ],
  },
  cta: {
    heading: "Ready to join the developers leading in English?",
    subheading:
      "Join Spanish-speaking developers already using Lingua-e to advance their careers.",
    startFree: "Start for FREE",
    seePricing: "See pricing",
  },
  exerciseCarousel: {
    badge: "Try it now",
    heading: "This is what learning looks like",
    subheading: "This is the English your job actually requires. Practice the situations that used to make you freeze.",
    cta: "Start learning for free",
    noCard: "No credit card required",
  },
  footer: {
    tagline: "Say what your code does. Clearly. In English.",
    product: "Product",
    company: "Company",
    resources: "Resources",
    freeResources: "Free resources",
    howItWorks: "How it works",
    topics: "Topics",
    pricing: "Pricing",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    sendFeedback: "Send feedback",
    blog: "Blog",
    glossary: "Tech Glossary",
    codingErrors: "Coding Errors",
    udemyCourse: "Udemy course",
    cefrLevels: "CEFR levels",
    scrumGuide: "Scrum meetings",
    englishPractice: "English Practice",
    levelTest: "English level test",
    listeningChallenge: "Free listening challenge",
    standupGuide: "Free standup guide",
    freeExercises: "Free Exercises",
    exercisesA1: "A1 Exercises",
    exercisesA2: "A2 Exercises",
    allRights: "All rights reserved.",
    madeWith: "Made with ❤️ by",
  },
  blog: {
    heading: "English for Developers Blog",
    subheading: "Guides and tips to help you communicate confidently in English at work.",
    cefrDescription:
      "Understand the language scale from A1 to C2 and see exactly which grammar, vocabulary, and developer topics each level covers in Lingua-e.",
    scrumDescription:
      "A practical guide to every Scrum ceremony: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Phrases and vocabulary for developers.",
    tagGuide: "Guide",
    tagVocabulary: "Vocabulary",
    tagGrammar: "Grammar",
    verbTensesTitle: "English Verb Tenses for Developers",
    verbTensesDescription:
      "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
    codingAcronymsTitle: "Coding Acronyms Every Developer Should Know",
    codingAcronymsDescription:
      "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings and usage examples.",
    phrasalVerbsTitle: "Phrasal Verbs for Developers",
    phrasalVerbsDescription:
      "The most common phrasal verbs in tech work: set up, roll back, hand off, kick off, and more. Real examples from standups, code reviews, and project conversations.",
    idiomsTitle: "English Idioms Used in Tech Teams",
    idiomsDescription:
      "Boil the ocean, low hanging fruit, wear many hats, move the needle: the most common idioms in software teams explained with real developer examples.",
    aiVocabularyTitle: "AI Vocabulary Every Developer Should Know",
    aiVocabularyDescription:
      "A practical glossary of AI terms used in software teams: LLM, token, context window, RAG, hallucination, fine-tuning, and more. Clear definitions with real developer examples.",
    talkingAboutCodeTitle: "How to Talk About Code in English",
    talkingAboutCodeDescription:
      "The verbs, sentence patterns, and phrases you need to explain code clearly in English: code reviews, walkthroughs, pair programming, and technical discussions.",
    codingInterviewsTitle: "Coding Interview Questions Every Developer Should Know",
    codingInterviewsDescription:
      "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit.",
    systemDesignVocabularyTitle: "System Design Vocabulary Every Developer Should Know",
    systemDesignVocabularyDescription:
      "The key concepts, terms, and tradeoffs that come up in every system design interview: load balancers, caching, CAP theorem, consistency, latency, and more.",
    jobAdVocabularyTitle: "Job Ad Vocabulary Every Developer Should Know",
    jobAdVocabularyDescription:
      "The words you keep running into on LinkedIn and tech job boards: greenfield, IC, OTE, RSUs, vesting cliff, hands-on, and more. What they mean and how recruiters use them.",
    englishForDevelopersTitle: "English for Developers: How to Practice the English You Use at Work",
    englishForDevelopersDescription:
      "Why generic English courses fail developers, and how to practice the 5 situations that matter most: standups, code reviews, 1:1s, incidents, and technical docs.",
    codigosEnInglesTitle: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
    codigosEnInglesDescription:
      "The most common dev terms in English explained for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
    cefrForDevelopersTitle: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
    cefrForDevelopersDescription:
      "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
    codeReviewCommentsTitle: "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge",
    codeReviewCommentsDescription:
      "How to write pull request comments that are clear and professional: the difference between orders and suggestions, blocking vs nice-to-have, and when to ask for a separate PR.",
    emailsInEnglishTitle: "Writing Professional Emails in English: A Guide for Software Developers",
    emailsInEnglishDescription:
      "How to write work emails in English that are clear, polite, and professional: access requests, follow-ups, bug reports to stakeholders, escalations, and what to avoid.",
    standupPhrasesTitle: "50 English Phrases for Your Daily Standup",
    standupPhrasesDescription:
      "A ready-to-use phrase bank for software developers: what you did yesterday, what you are doing today, what is coming up, and how to communicate blockers in English.",
    solidPrinciplesTitle: "SOLID Principles Explained in English: A Guide for Developers",
    solidPrinciplesDescription:
      "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
    inglesProgramadoresTitle: "English for Programmers: The Complete Guide to Working at International Companies",
    inglesProgramadoresDescription:
      "Everything you need to use English confidently as a developer: daily standups, pull requests, emails, technical interviews, and the vocabulary that actually comes up at work.",
    comoExplicarUnBugTitle: "How to Explain a Bug in English",
    comoExplicarUnBugDescription:
      "The vocabulary and phrases you need to explain bugs clearly in standups, Jira tickets, Slack, and to non-technical people. With a full ticket template and a vocabulary table.",
    oneOnOneEnInglesTitle: "How to Talk to Your Manager in English in 1-on-1s",
    oneOnOneEnInglesDescription:
      "Phrases and strategies for developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
    duolingoInglesTecnicoTitle: "Why Duolingo Is Not Improving Your Technical English",
    duolingoInglesTecnicoDescription:
      "Duolingo is good for beginners, but it does not teach the English you need as a developer. Learn why and what to do instead to actually improve your technical English.",
    negotiatingDeadlinesTitle:
      "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
    negotiatingDeadlinesDescription:
      "Learn how to push back on unrealistic deadlines, flag risks early, ask for more time, and negotiate scope in professional English. Exact phrases for developers.",
    behavioralInterviewQuestionsTitle:
      "The 10 Most Frequently Asked Behavioral Interview Questions (and How to Answer Them in English)",
    behavioralInterviewQuestionsDescription:
      "The 10 most common behavioral interview questions with example answers in English, key phrases to remember, and common mistakes to avoid. For Spanish-speaking developers.",
    technicalInterviewQuestionsTitle:
      "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
    technicalInterviewQuestionsDescription:
      "10 common technical interview questions with example answers in English and key vocabulary. Learn what interviewers are really looking for. For Spanish-speaking developers.",
    inglesParaElStandupTitle:
      "How to Survive Your Daily Standup in English: A Practical Guide for Developers",
    inglesParaElStandupDescription:
      "A survival guide for Spanish-speaking developers who need to speak in English standups every day. What to say, common mistakes, and how to handle moments when you do not understand.",
    emailsDeTrabajoTitle:
      "Work Emails Every Developer Needs to Write in English",
    emailsDeTrabajoDescription:
      "Access requests, deployment notifications, incident reports, code review requests, blocked task escalations, sprint updates. Real developer email examples you can adapt today.",
    expresionesTecnicasTitle:
      "20 Technical Expressions Developers Hear Every Day in English",
    expresionesTecnicasDescription:
      "Rabbit holes, yak shaving, bike-shedding, spikes, ship it. The idiomatic expressions and informal tech jargon that confuse non-native English speakers in meetings and Slack, with examples and Spanish translations.",
    entrevistasTecnicasTitle:
      "How to Ace a Technical Interview in English: Scripts for Every Stage",
    entrevistasTecnicasDescription:
      "Exact phrases for introducing yourself, thinking out loud while coding, asking for clarification, handling questions you do not know, and negotiating salary. For Spanish-speaking developers.",
    inglesTecnicoProgramadoresTitle:
      "Technical English for Programmers: Error Messages, API Docs, Code Comments, and Jargon",
    inglesTecnicoProgramadoresDescription:
      "A practical vocabulary guide for Spanish-speaking developers who read error messages, API documentation, and code comments in English every day. Includes a 16-term jargon glossary.",
    ctaHeading: "Ready to practice your English at work?",
    ctaBody:
      "Lingua-e has interactive exercises built around real developer conversations: standups, code reviews, retrospectives, and more. Practice until it comes naturally.",
    ctaButton: "Try Lingua-e for free",
    practiceTitle: "Practice this in exercises",
    practiceSubtitle: "Try these free exercises to practise what you just read:",
    authorWrittenBy: "Written by",
    authorTitle: "Lingua-e's founder",
    authorBio:
      "Roxana Lafuente is a software engineer with 8+ years of experience. At the beginning of her career, even though she had already passed the First Certificate in English, she still froze every time she had to speak up in the daily standup. That was a gap nobody was fixing. After 2,000+ standups, she figured out what actually builds fluency: practice that looks like your real work. She built Lingua-e so other developers wouldn't have to take the long road to feel confident working in an international development environment.",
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
    errorPasswordTooShort: "Password must be at least 8 characters.",
    errorPasswordTooWeak: "Password must contain at least one letter.",
    errorInvalidEmail: "Please enter a valid email address.",
    planBannerMonthly: "You're signing up for: Pro Plan - $25/month",
    planBannerYearly:
      "You're signing up for: Pro Plan - $10/month, billed at $120/year",
    forgotPasswordLink: "Forgot your password?",
    forgotPasswordTitle: "Reset your password",
    forgotPasswordSubtitle: "Enter your email and we will send you a reset link.",
    forgotPasswordSubmit: "Send reset link",
    forgotPasswordSent: "Check your inbox. If your email is registered, you will receive a reset link shortly.",
    resetPasswordTitle: "Set a new password",
    resetPasswordSubtitle: "Enter your new password below.",
    resetPasswordSubmit: "Set new password",
    resetPasswordSuccess: "Password updated. You can now log in with your new password.",
    resetPasswordInvalidToken: "Invalid reset link.",
    resetPasswordExpiredToken: "Reset link has expired.",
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
    startScratchDesc: "I'm a beginner, set me up at A1 and let's go!",
    knowEnglish: "I already know some English",
    knowEnglishDesc: "Take a short placement test to find your level.",
    back: "← Back",
    whatsYourLevel: "What's your level?",
    pickLevel: "Pick the one that best describes your English right now.",
    comingSoon: "Coming soon",
    comingSoonNotice:
      "C1 and C2 levels are not available yet. We'll email you as soon as they launch!",
    premiumOnly: "Premium",
    premiumOnlyNotice:
      "A2 and above require a Premium plan. Upgrade to unlock all levels.",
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
    comingUpNext: "When you advance to the next level",
    comingUpNextDesc:
      "Keep practising to learn about these topics on the next level.",
    premiumTopics: "Unlock with Premium",
    premiumTopicsDesc:
      "Upgrade to access these topics and continue growing your work English.",
    start: "Start",
    completed: "Completed",
    lessons: (n: number) => `${n} lesson${n !== 1 ? "s" : ""}`,
  },
  topic: {
    back: "← Back",
    backToTopics: "Back to topics",
    backToTopicsLink: "← Back to topics",
    allTopics: "All topics",
    noLessons: "No lessons yet, check back soon.",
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
      `You got ${correct} out of ${total} correct. You need at least ${threshold} to pass. Give it another try!`,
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
    daysStreak: "day streak",
    practiceToday: " Practice today!",
    practiceTodaySuffix: ", practice today!",
    thisWeek: "This week",
    startStreak: "Start your streak today!",
    streakMsg: (n: number, practiced: boolean) =>
      `${n} day${n !== 1 ? "s" : ""} streak${practiced ? "!" : ". Practice today!"}`,
    leaderboard: "Leaderboard",
    allTime: "All Time",
    thisWeekTab: "This Week",
    couldNotLoad: "Could not load progress. Try again later.",
    yourRank: "Your rank",
    allTimeLeaderboard: "all-time leaderboard",
    weekDayLetters: ["M", "T", "W", "T", "F", "S", "S"],
    weekDayShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    ordinal: (n: number) => {
      const s = ["th", "st", "nd", "rd"];
      const v = n % 100;
      return `${n}${s[(v - 20) % 10] ?? s[v] ?? s[0]}`;
    },
  },
  leaderboard: {
    title: "Leaderboard",
    allTime: "All Time",
    thisWeek: "This Week",
    noScores: "No scores yet. Start practicing!",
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
    upgradeToPro: "Upgrade to Pro",
    cancelSubscription: "Cancel subscription",
    nextBillingLabel: "Next billing date:",
    accessUntilPrefix: "Your subscription is cancelled. You have access until",
    cancelConfirmMsg:
      "Cancel your subscription? You will lose access to Pro features at the end of the current billing period.",
    cancelling: "Cancelling…",
    yesCancel: "Yes, cancel",
    keepSubscription: "Keep subscription",
    couldNotCancel: "Could not cancel your subscription. Please try again.",
    comingSoon: "Coming soon",
    currentLevel: "Your current level",
    noContentAtLevel:
      "We do not yet offer content at this level. Hang tight, we are working on it.",
    preferences: "Preferences",
    skipListening: "Skip listening and speaking exercises",
    skipListeningDesc:
      "Hide exercises that require a microphone or audio playback.",
  },
  cefr: {
    A1: "Beginner",
    A2: "Elementary",
    B1: "Intermediate",
    B2: "Upper Intermediate",
    C1: "Advanced",
    C2: "Proficient",
    "C1+": "Advanced and beyond",
  },
  about: {
    heroBadge: "About Lingua-e",
    heroHeadline: "I had a B2 level in English. And I still couldn't work confidently as a developer.",
    opening: [
      "I had studied English since I was 6.",
      "I had visited the US.",
      "I had passed the First Certificate in English.",
      "On paper, I was \"good at English.\"",
    ],
    butInRealLife: "But in real life, back in 2015?",
    froze: [
      "I froze in meetings.",
      "I froze in standups.",
      "I froze when I had to explain my code.",
    ],
    couldntSay: "I knew what I wanted to say. I just couldn't say it clearly.",
    realizationHeading: "That's when I realized the real problem",
    realizationP1: "The English you learn in courses is not the English developers use every day.",
    realizationP2Before: "As a developer, you read English constantly: Stack Overflow, documentation, error messages. You see words like ",
    realizationP2After: "…",
    realizationP3: "And most English teachers can't really explain them, because they're too specific to coding.",
    gapHeading: "This is the gap nobody is fixing",
    gapP1: "Most English apps teach generic English. Travel phrases. Random vocabulary. Gamified exercises.",
    gapP2: "But you don't need to ask: \"Where is the train station?\"",
    gapNeed: "You need to:",
    gapItems: [
      "Explain your code",
      "Talk about bugs and decisions",
      "Answer interview questions clearly",
      "Speak in standups, PR reviews, Slack messages",
    ],
    gapNote: "And no one is training that.",
    whyHeading: "I built Lingua-e because I saw this everywhere",
    whyIntro: "Developers who:",
    whyItems: [
      "Can code at a high level",
      "Read English every day",
      "But freeze when speaking",
    ],
    whyP1: "People who get rejected in interviews, not because of their skills, but because they couldn't express them clearly.",
    whyP2: "People who spent money on courses and still couldn't speak.",
    whyP3Before: "People who feel like: ",
    whyP3Quote: "\"I know English… until I have to use it.\"",
    personalHeading: "I was one of them",
    personalP1: "After more than 2,000 standups in English, something changed. Not because I learned more grammar. But because I started using English in real situations.",
    personalP2: "I also started helping developer friends do the same, giving them simple ways to feel more confident when speaking. Lingua-e comes from that experience.",
    perfectionHeading: "This is not about perfection",
    perfectionP1: "You don't need perfect grammar. You don't need a perfect accent.",
    perfectionNeed: "You need to:",
    perfectionItems: [
      "Respond without freezing",
      "Be clear and assertive",
      "Say what you actually mean",
    ],
    perfectionP2: "That's what gets you hired. That's what gets you promoted.",
    unlocksHeading: "What this unlocks",
    unlocksItems: ["Better opportunities.", "Remote jobs.", "Higher salaries."],
    unlocksNote: "Because English isn't just a skill. It's the key to better opportunities.",
    reallyAboutHeading: "What Lingua-e is really about",
    reallyAboutIntro: "Closing the gap between:",
    reallyAboutQuote1: "\"I understand English\"",
    reallyAboutQuote2: "\"I can use it when it matters\"",
    finalP1: "You don't need more lessons. You need practice that looks like your real life.",
    finalP2: "That's what Lingua-e is built for.",
    ctaStart: "Start for free",
    ctaTopics: "See the topics",
  },
  checkout: {
    heading: "Complete your order",
    subheading: "You're one step away from full access.",
    orderSummary: "Order summary",
    billingMonthly: "Monthly billing",
    billingYearly: "Yearly billing",
    perMonth: "/ month",
    perMonthYearly: "/ mo",
    billedYearly: "Billed as $120 / year",
    payWith: "Pay with",
    secureNote: "Secure payment. Cancel anytime from your account settings.",
    successHeading: "You're all set!",
    successBody: "Your Pro plan is now active. Enjoy full access to all topics and exercises.",
    successCta: "Start learning",
    failureHeading: "Payment failed",
    failureBody: "Something went wrong with your payment. Please try again.",
    failureCta: "Try again",
    pendingHeading: "Payment pending",
    pendingBody: "Your payment is being processed. We'll activate your plan as soon as it's confirmed.",
    pendingCta: "Go to dashboard",
  },
  referral: {
    sectionTitle: "Invite a friend",
    sectionBody: "Invite another developer and get +7 days when they start learning. They get +7 days too. Help another developer practice real English.",
    yourLink: "Your referral link",
    copyLink: "Copy link",
    copied: "Copied!",
    stats: "Invitations sent",
    converted: "converted to trial",
  },
  feedback: {
    title: "Share your feedback",
    subtitle: "Your opinion helps us improve Lingua-e.",
    ratingLabel: "How would you rate Lingua-e?",
    ratingLabels: ["Poor", "Below average", "Average", "Good", "Excellent"] as string[],
    missingLabel: "What were you expecting but didn't get?",
    missingPlaceholder: "e.g. more exercises for C1, offline mode...",
    didntWorkLabel: "What didn't work for you?",
    didntWorkPlaceholder: "e.g. audio exercises didn't load...",
    submit: "Send feedback",
    submitting: "Sending...",
    skip: "Skip",
    successTitle: "Thank you!",
    successBody: "Your feedback helps us build a better product.",
    errorGeneric: "Could not send feedback. Please try again.",
    floatingButton: "Feedback",
    footerLink: "Give feedback",
  },
  testimonial: {
    bannerTitle: "Are you enjoying the app?",
    bannerBody: "",
    bannerCta: "Share my experience",
    bannerDismiss: "Maybe later",
    step1Title: "How would you rate your experience?",
    lowRatingTitle: "Thank you for your honesty",
    lowRatingBody: "We'll use this to improve. We appreciate your time.",
    step2Title: "What changed for you after using Lingua-e?",
    step2Placeholder: "e.g. I stopped freezing in standups, my PR reviews became clearer...",
    consentLabel: "Can we use this as a testimonial on our website?",
    submitCta: "Submit",
    submitting: "Submitting...",
    successTitle: "Thank you!",
    successBody: "We've added 1 free month to your account as a token of appreciation.",
    successBodyPaid: "We've added 1 free month to your subscription as a token of appreciation.",
    errorGeneric: "Something went wrong. Please try again.",
    errorAlready: "You've already submitted a testimonial.",
  },
  pricing: {
    heading: "English for Developers",
    subheading: "One skill. Better opportunities. Higher-paying roles for less than what you spend on food delivery.",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save 52%",
    freeName: "Free",
    freePrice: "Free",
    freeDesc: "Try Lingua-e with a selection of A1 exercises. No credit card required.",
    freeCta: "Start for free",
    freeCtaNote: "No credit card required.",
    proName: "Pro",
    proDesc: "Full access to every topic and exercise.",
    proCta: "Get Pro",
    proPeriodMonthly: "month",
    proPeriodYearly: "mo, billed yearly",
    proBilledYearly: "Billed as $120 / year",
    freeFeatures: [
      { text: "Access to A1 level", included: true },
      { text: "Limited exercises", included: true },
      { text: "Instant feedback", included: true },
      { text: "Leaderboard", included: true },
      { text: "Access to A1-A2 levels", included: false },
      { text: "Unlimited exercises", included: false },
      { text: "Progress tracking", included: false },
    ],
    proFeatures: [
      "Access to A1-A2 levels",
      "Unlimited exercises",
      "Instant feedback",
      "Leaderboard",
      "Progress tracking",
    ],
    faqHeading: "Good to know",
    faq: [
      {
        q: "Can I cancel anytime?",
        a: "Yes. Cancel from your account settings at any time. Your access continues until the end of your current billing period. We do not offer refunds.",
      },
      {
        q: "Can I switch plans?",
        a: "Absolutely. Upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.",
      },
      {
        q: "Is there a free trial for Pro?",
        a: "The Free plan lets you explore the app with no time limit. When you are ready for more, upgrading to Pro unlocks everything instantly.",
      },
      {
        q: "What if I don't speak any English?",
        a: "Lingua-e is designed for developers who already understand some English, for example, you can read documentation or follow basic conversations. If you're starting from zero, you can still use Lingua-e, but you'll get the best results by combining it with a beginner course or basic study. Think of Lingua-e as the place where you practice real communication, not where you learn English from scratch.",
      },
      {
        q: "What if I already understand English but struggle to speak?",
        a: "That's exactly who Lingua-e is for. If you can read documentation or understand videos, but freeze when speaking, this is your gap. Lingua-e focuses on recall under pressure, speaking in real situations, and building sentences naturally. So you can go from understanding to actually using English.",
      },
      {
        q: "How does improving my English actually impact my career as a developer?",
        a: "It's not just about language, it's about access. The highest-paying opportunities in tech: remote roles for US/European companies, international teams, relocation opportunities. All require you to communicate clearly in English. It's often not your coding skills holding you back, it's how confidently you can explain them. Better English increases your chances of passing interviews, getting hired internationally, and earning a higher salary.",
      },
      {
        q: "How is Lingua-e different from apps like Duolingo?",
        a: "Most apps teach generic English. Travel phrases. Random vocabulary. Gamified exercises. But as a developer, you don't need that. You need to explain your code, talk about bugs, answer interview questions, and speak in meetings. Lingua-e is built around those exact situations: standups, PR reviews, technical discussions, and job interviews. So instead of \"learning English,\" you're practicing how to use it at work.",
      },
    ],
  },
  a1: {
    signupBannerTitle: "Sign up free to track your progress and unlock A2",
    signupBannerCta: "Create free account",
    goToLessons: "Go to your lessons",
    finishedTitle: "Session complete!",
    finishedSubtitle: "Sign up to save your progress and keep going.",
    finishedCta: "Create free account",
    finishedChooseTopic: "Choose another topic",
    loadingError: "Could not load exercises. Please try again.",
    indexBadge: "Free A1 exercises",
    indexHeadline: { before: "English for developers, ", highlight: "no account needed" },
    indexBody:
      "Try A1-level exercises organised by topic. Pick what matters to you and start practising right now.",
    indexCta: "Sign up free to unlock more exercises",
    indexStart: "Start exercises",
    indexEmpty: "No topics available yet.",
    levelUpPrompt: "Too easy?",
    levelUpCta: "Try free A2 exercises",
  },
  a2: {
    signupBannerTitle:
      "Sign up free to track your progress and unlock more levels",
    signupBannerCta: "Create free account",
    goToLessons: "Go to your lessons",
    finishedTitle: "Session complete!",
    finishedSubtitle: "Sign up to save your progress and keep going.",
    finishedCta: "Create free account",
    finishedChooseTopic: "Choose another topic",
    loadingError: "Could not load exercises. Please try again.",
    indexBadge: "Free A2 exercises",
    indexHeadline: {
      before: "A2 English for developers, ",
      highlight: "no account needed",
    },
    indexBody:
      "Try A2-level exercises organised by topic. Pick what matters to you and start practising right now.",
    indexCta: "Sign up free to unlock more exercises",
    indexStart: "Start exercises",
    indexEmpty: "No topics available yet.",
  },
  cookies: {
    dialogLabel: "Cookie preferences",
    title: "We use cookies",
    body: "We use essential cookies to keep you logged in, and optional analytics cookies (Google Analytics, Microsoft Clarity) to understand how the app is used and improve it. You can accept all, reject optional cookies, or choose individually.",
    privacyPolicy: "Privacy Policy",
    acceptAll: "Accept all",
    rejectOptional: "Reject optional",
    customize: "Customize",
    detailsTitle: "Cookie preferences",
    backLabel: "Back",
    essentialTitle: "Essential cookies",
    essentialBadge: "Always on",
    essentialBody:
      "Required to keep you logged in and navigate the app securely. Set by NextAuth. Cannot be disabled.",
    analyticsTitle: "Analytics cookies",
    analyticsBody:
      "Google Analytics and Microsoft Clarity collect anonymous usage data (pageviews, session recordings, heatmaps) to help us improve the app. No data is sold to third parties.",
    savePreferences: "Save preferences",
  },
};

type Translations = typeof en;

const es: Translations = {
  nav: {
    learn: "Aprender",
    progress: "Progreso",
    leaderboard: "Clasificación",
    account: "Cuenta",
    home: "Inicio",
    logOut: "Cerrar sesión",
    logIn: "Iniciar sesión",
    signUpFree: "Registrarse",
    howItWorks: "Cómo funciona",
    topics: "Temas",
    about: "Sobre nosotros",
    pricing: "Precios",
    freeLessons: "Probar gratis",
  },
  hero: {
    badge: "Inglés para Desarrolladores de Software",
    headline1: { before: "Sabes cómo ", highlight: "programar" },
    headline2: { before: "pero te ", highlight1: "bloqueas", middle: " cuando tienes que explicarlo en ", highlight2: "inglés" },
    body: "Lingua-e lo soluciona con situaciones reales de developers: daily stand ups, code reviews, entrevistas técnicas y las conversaciones que te consiguen el trabajo.",
    startFree: "Empezar GRATIS",
    seeHow: "Ver cómo funciona",
    tryFree: "Prueba una lección A1 gratis, sin registrarte",
    disclaimer: "7 días gratis · Sin tarjeta de crédito · Disponible en español",
    stats: [
      { key: "exercises", value: "10.000+", label: "ejercicios interactivos" },
      { key: "topics", value: "13+ temas", label: "que cubren escenarios reales de trabajo" },
      { key: "time", value: "5 min/día", label: "es todo lo que se necesita" },
    ],
  },
  features: {
    heading: { brand: "Los developers", middle: " necesitan un ", highlight: "inglés muy específico" },
    subheading:
      "Saber pedir un café no te va a conseguir trabajo en una empresa de EEUU. Lingua-e te enseña el inglés que realmente usas: standups, code reviews, negociaciones de oferta y mucho más.",
    items: [
      {
        title: "Situaciones del día a día",
        description:
          "No necesitas hablar del tiempo. Necesitas explicar por qué falló el deploy, rechazar un deadline imposible y describir tu arquitectura a alguien que nunca te ha conocido. Cada lección está construida alrededor de esos momentos.",
      },
      {
        title: "Tus prioridades, tu camino",
        description:
          "¿Tienes dificultades con los code reviews esta semana? Ve allí. ¿Preparando una entrevista el mes que viene? Empieza por ahí. Sin currículo fijo, sin unidades obligatorias, avanzas por lo que te importa ahora mismo.",
      },
      {
        title: "18 tipos de ejercicios para alcanzar la fluidez",
        description:
          "Ejercicios diseñados para entrenar el inglés del mundo real: entiende conversaciones rápidas, responde sin bloquearte, habla con naturalidad sin traducir, y lee contenido técnico con confianza, para que puedas usar el inglés en tiempo real, sin pensar.",
      },
    ],
  },
  whoItsFor: {
    heading: { before: "Esto es para ", highlight: "developers", after: " que" },
    intro: "",
    items: [
      "Ya entienden algo de inglés",
      "Aprenden por su cuenta",
      "Están hartos de \"saber\" inglés pero no usarlo",
      "Quieren sentirse seguros en conversaciones reales",
    ],
    notFor1: "Esto no es para principiantes.",
    notFor2: "Esto no es un curso de gramática.",
  },
  howItWorks: {
    heading: "Cómo funciona",
    subheading:
      "Sin relleno. Solo un ciclo simple que construye fluidez real, rápido.",
    steps: [
      {
        title: "Elige un tema que te importe",
        description:
          "Elige entre rutas como Daily Standup, Talking about Code, Sprint Review, Retrospectiva y más. Tu aprendizaje sigue tu trabajo real, no el currículo de otra persona.",
      },
      {
        title: "Practica con ejercicios reales",
        description:
          "Completa ejercicios cortos y enfocados basados en lenguaje auténtico de desarrolladores. Escucha, lee, escribe y piensa en inglés, todo en menos de 10 minutos al día.",
      },
      {
        title: "Recibe feedback instantáneo y claro",
        description:
          "Cada respuesta se evalúa al instante. Cuando te equivocas, ves la forma correcta y el porqué, con explicaciones en tu idioma si las necesitas.",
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
    heading: { before: "Rutas de aprendizaje para tu ", highlight: "trabajo de desarrollo" },
    subheading:
      "Cada tema cubre los escenarios reales que enfrentas cada semana. Sin inglés de libro de texto. Sin frases genéricas.",
    exercises: (n: number) => `${n} ejercicios`,
    moreTopics: { before: "Y más temas te esperan cuando ", link: "te registres", after: "." },
    items: [
      {
        title: "Daily Standup",
        description:
          "Reporta el progreso, señala bloqueos y suena fluido haciéndolo.",
      },
      {
        title: "Talking about Code",
        description:
          "Describe lo que hace tu código, explica tus decisiones y guía a tus compañeros por tu trabajo.",
      },
      {
        title: "Sprint Review",
        description:
          "Presenta el trabajo completado a tu equipo y stakeholders con confianza.",
      },
      {
        title: "Sprint Planning",
        description:
          "Discute tareas, estima esfuerzo y compromete los objetivos del sprint con claridad.",
      },
      {
        title: "Sprint Retrospective",
        description:
          "Comparte qué salió bien, qué no y cómo mejorar como equipo.",
      },
      {
        title: "Feedback",
        description:
          "Da y recibe feedback constructivo de forma clara y profesional.",
      },
    ],
  },
  cta: {
    heading: "¿Listo para unirte a los desarrolladores que lideran en inglés?",
    subheading:
      "Únete a los desarrolladores hispanohablantes que ya usan Lingua-e para avanzar en sus carreras.",
    startFree: "Empezar GRATIS",
    seePricing: "Ver precios",
  },
  exerciseCarousel: {
    badge: "Pruébalo ahora",
    heading: "Así es como se aprende",
    subheading: "Este es el inglés que tu trabajo realmente requiere. Practica las situaciones que antes te bloqueaban.",
    cta: "Empieza a aprender gratis",
    noCard: "Sin tarjeta de crédito",
  },
  footer: {
    tagline: "Di lo que hace tu código. Con claridad. En inglés.",
    product: "Producto",
    company: "Empresa",
    resources: "Recursos",
    freeResources: "Recursos gratuitos",
    howItWorks: "Cómo funciona",
    topics: "Temas",
    pricing: "Precios",
    about: "Acerca de",
    privacy: "Privacidad",
    terms: "Términos",
    sendFeedback: "Enviar feedback",
    blog: "Blog",
    glossary: "Glosario técnico",
    codingErrors: "Errores de código",
    udemyCourse: "Curso en Udemy",
    cefrLevels: "Niveles CEFR",
    scrumGuide: "Reuniones Scrum",
    englishPractice: "Práctica de inglés",
    levelTest: "Test de nivel de inglés",
    listeningChallenge: "Challenge de listening gratis",
    standupGuide: "Guia standup gratis",
    freeExercises: "Ejercicios Gratuitos",
    exercisesA1: "Ejercicios A1",
    exercisesA2: "Ejercicios A2",
    allRights: "Todos los derechos reservados.",
    madeWith: "Hecho con ❤️ por",
  },
  blog: {
    heading: "Blog de inglés para desarrolladores",
    subheading: "Guías y consejos para que te comuniques con confianza en inglés en el trabajo.",
    cefrDescription:
      "Entiende la escala de idiomas de A1 a C2 y descubre qué gramática, vocabulario y temas de desarrollo cubre cada nivel en Lingua-e.",
    scrumDescription:
      "Una guía práctica de cada ceremonia Scrum: standup diario, planificación de sprint, revisión de sprint, retrospectiva y refinamiento del backlog. Frases y vocabulario para developers.",
    tagGuide: "Guía",
    tagVocabulary: "Vocabulario",
    tagGrammar: "Gramática",
    verbTensesTitle: "Los tiempos verbales en inglés para developers",
    verbTensesDescription:
      "Los siete tiempos verbales más importantes del inglés explicados con ejemplos reales de developers: standups, code reviews, retrospectivas y más.",
    codingAcronymsTitle: "Siglas de programación que todo developer debería conocer",
    codingAcronymsDescription:
      "Una referencia práctica de las siglas más usadas en equipos de software: WIP, LGTM, AFK, ASAP, TBD y muchas más. Significados y ejemplos de uso.",
    phrasalVerbsTitle: "Phrasal verbs para developers",
    phrasalVerbsDescription:
      "Los phrasal verbs más comunes en el trabajo técnico: set up, roll back, hand off, kick off y más. Ejemplos reales de standups, code reviews y conversaciones de proyecto.",
    idiomsTitle: "Expresiones idiomáticas en equipos de tech",
    idiomsDescription:
      "Boil the ocean, low hanging fruit, wear many hats, move the needle: los idioms más comunes en equipos de software explicados con ejemplos reales de developers.",
    aiVocabularyTitle: "Vocabulario de IA que todo developer debería conocer",
    aiVocabularyDescription:
      "Un glosario práctico de términos de IA usados en equipos de software: LLM, token, context window, RAG, hallucination, fine-tuning y más. Definiciones claras con ejemplos reales.",
    talkingAboutCodeTitle: "Cómo hablar sobre código en inglés",
    talkingAboutCodeDescription:
      "Los verbos, patrones de frases y expresiones que necesitas para explicar código con claridad en inglés: code reviews, walkthroughs, pair programming y discusiones técnicas.",
    codingInterviewsTitle: "Preguntas de entrevistas técnicas que todo developer debería conocer",
    codingInterviewsDescription:
      "Una guía práctica de las preguntas más comunes en cada tipo de entrevista: llamada con el recruiter, coding challenge, diseño de sistemas y cultural fit.",
    systemDesignVocabularyTitle: "Vocabulario de diseño de sistemas que todo developer debería conocer",
    systemDesignVocabularyDescription:
      "Los conceptos clave, términos y tradeoffs que aparecen en todas las entrevistas de diseño de sistemas: balanceadores de carga, caché, teorema CAP, consistencia, latencia y más.",
    jobAdVocabularyTitle: "Vocabulario de ofertas de empleo que todo developer debería conocer",
    jobAdVocabularyDescription:
      "Las palabras que te encuentras una y otra vez en LinkedIn y portales de empleo: greenfield, IC, OTE, RSUs, vesting cliff, hands-on y más. Qué significan y cómo las usan los recruiters.",
    englishForDevelopersTitle: "Inglés para developers: cómo practicar el inglés que usas en el trabajo",
    englishForDevelopersDescription:
      "Por qué los cursos de inglés genéricos no funcionan para developers y cómo practicar las 5 situaciones que más importan: standups, code reviews, 1:1s, incidentes y docs técnicos.",
    codigosEnInglesTitle: "Códigos en inglés: glosario técnico para developers hispanohablantes",
    codigosEnInglesDescription:
      "Los términos de desarrollo más comunes en inglés explicados para developers hispanohablantes: PR, WIP, LGTM, deploy, staging, standup, sprint y 15 más con ejemplos de uso.",
    cefrForDevelopersTitle: "CEFR para developers: qué nivel de inglés necesitas para tu carrera en tech",
    cefrForDevelopersDescription:
      "¿Qué nivel CEFR necesitas para un trabajo remoto, un equipo internacional o una empresa tipo FAANG? Guía práctica para developers con un plan de mejora.",
    codeReviewCommentsTitle: "Comentarios en code reviews en inglés: órdenes, sugerencias y qué bloquea un merge",
    codeReviewCommentsDescription:
      "Cómo escribir comentarios en pull requests que sean claros y profesionales: la diferencia entre órdenes y sugerencias, blocking vs nice-to-have, y cuándo pedir un PR separado.",
    emailsInEnglishTitle: "Cómo escribir emails profesionales en inglés: guía para developers",
    emailsInEnglishDescription:
      "Cómo escribir emails de trabajo en inglés que sean claros, educados y profesionales: solicitudes de acceso, seguimientos, bugs para stakeholders, escalaciones y qué evitar.",
    standupPhrasesTitle: "50 frases en inglés para tu daily standup",
    standupPhrasesDescription:
      "Un banco de frases listas para usar para developers: lo que hiciste ayer, lo que harás hoy, lo que viene después y cómo comunicar blockers en inglés.",
    solidPrinciplesTitle: "Principios SOLID explicados en inglés: guía para developers",
    solidPrinciplesDescription:
      "Qué significa cada letra de SOLID, cómo explicarlo en inglés sencillo y ejemplos de código Python que muestran la diferencia entre código SOLID y no SOLID.",
    inglesProgramadoresTitle: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
    inglesProgramadoresDescription:
      "Todo lo que necesitas para usar el inglés con confianza como developer: standups, pull requests, emails, entrevistas técnicas y el vocabulario que realmente aparece en el trabajo.",
    comoExplicarUnBugTitle: "Cómo Explicar un Bug en Inglés",
    comoExplicarUnBugDescription:
      "El vocabulario y las frases que necesitas para explicar bugs con claridad en standups, tickets de Jira, Slack y a personas no técnicas. Con plantilla de ticket completa y tabla de vocabulario.",
    oneOnOneEnInglesTitle: "Cómo Hablar con tu Manager en Inglés en las 1-1",
    oneOnOneEnInglesDescription:
      "Frases y estrategias para developers hispanohablantes: cómo dar un update, pedir feedback, hablar de bloqueos y pedir una promoción en inglés.",
    duolingoInglesTecnicoTitle: "Por Qué Duolingo No Está Mejorando Tu Inglés Técnico",
    duolingoInglesTecnicoDescription:
      "Duolingo es bueno para principiantes, pero no enseña el inglés que necesitas como developer. Descubre por qué y qué hacer en cambio para mejorar tu inglés técnico de verdad.",
    negotiatingDeadlinesTitle:
      "Cómo Negociar Plazos en Inglés: Frases y Estrategias para Developers",
    negotiatingDeadlinesDescription:
      "Aprende a rechazar plazos poco realistas, avisar riesgos a tiempo, pedir más tiempo y negociar el alcance en inglés profesional. Frases exactas para developers.",
    behavioralInterviewQuestionsTitle:
      "Las 10 Preguntas Más Frecuentes en Entrevistas de Comportamiento (y Cómo Responderlas en Inglés)",
    behavioralInterviewQuestionsDescription:
      "Las 10 preguntas más comunes en entrevistas de comportamiento con respuestas de ejemplo en inglés, frases clave y errores frecuentes que evitar. Para developers hispanohablantes.",
    technicalInterviewQuestionsTitle:
      "10 Preguntas de Entrevistas Técnicas que Todo Developer Debe Saber Responder en Inglés",
    technicalInterviewQuestionsDescription:
      "10 preguntas técnicas de entrevistas con respuestas de ejemplo en inglés y vocabulario clave. Aprende qué buscan realmente los entrevistadores. Para developers hispanohablantes.",
    inglesParaElStandupTitle:
      "Inglés para el Standup: Guía de Supervivencia para Developers Hispanohablantes",
    inglesParaElStandupDescription:
      "Guía práctica para developers hispanohablantes que necesitan hablar en inglés en el standup diario. Qué decir, errores comunes y cómo salir del paso cuando no entiendes algo.",
    emailsDeTrabajoTitle:
      "Emails de Trabajo en Inglés para Programadores: Los 6 Tipos que Escribes Todos los Días",
    emailsDeTrabajoDescription:
      "Solicitudes de acceso, notificaciones de despliegue, reportes de incidentes, peticiones de code review, escalación de bloqueos y actualizaciones de sprint. Ejemplos reales de emails en inglés que puedes adaptar hoy.",
    expresionesTecnicasTitle:
      "20 Expresiones Técnicas en Inglés que los Programadores Escuchan Todos los Días",
    expresionesTecnicasDescription:
      "Rabbit holes, yak shaving, bike-shedding, spikes, ship it. Las expresiones idiomáticas y la jerga técnica informal en inglés que confunden a los hablantes no nativos en reuniones y en Slack, con ejemplos y traducción al español.",
    entrevistasTecnicasTitle:
      "Cómo superar una entrevista técnica en inglés: guiones para cada etapa",
    entrevistasTecnicasDescription:
      "Frases exactas para presentarte, pensar en voz alta mientras programas, pedir aclaraciones, manejar preguntas que no sabes responder y negociar el salario. Para developers hispanohablantes.",
    inglesTecnicoProgramadoresTitle:
      "Inglés Técnico para Programadores: Mensajes de Error, Docs de APIs, Comentarios y Jerga",
    inglesTecnicoProgramadoresDescription:
      "Guía práctica de vocabulario para developers hispanohablantes que leen mensajes de error, documentación de APIs y comentarios de código en inglés todos los días. Incluye un glosario de 16 términos de jerga.",
    ctaHeading: "¿Listo para practicar tu inglés en el trabajo?",
    ctaBody:
      "Lingua-e tiene ejercicios interactivos basados en conversaciones reales de developers: standups, code reviews, retrospectivas y más. Practica hasta que salga solo.",
    ctaButton: "Prueba Lingua-e gratis",
    practiceTitle: "Practica esto en ejercicios",
    practiceSubtitle: "Prueba estos ejercicios gratuitos para practicar lo que acabas de leer:",
    authorWrittenBy: "Escrito por",
    authorTitle: "Fundadora de Lingua-e",
    authorBio:
      "Roxana Lafuente es ingeniera de software con más de 8 años de experiencia. Al comienzo de su carrera, aunque ya había aprobado el First Certificate in English, se bloqueaba cada vez que tenía que hablar en el standup diario. Era un problema que nadie estaba resolviendo. Después de más de 2.000 standups, descubrió qué es lo que realmente construye la fluidez: practicar situaciones que se parecen a tu trabajo real. Creó Lingua-e para que otros developers no tuvieran que tomar el camino largo para sentirse seguros trabajando en un entorno de desarrollo internacional.",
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
    errorPasswordTooShort: "La contraseña debe tener al menos 8 caracteres.",
    errorPasswordTooWeak: "La contraseña debe contener al menos una letra.",
    errorInvalidEmail: "Por favor, ingresa un correo electrónico válido.",
    planBannerMonthly: "Te estás registrando para: Plan Pro - $25/mes",
    planBannerYearly:
      "Te estás registrando para: Plan Pro - $10/mes, facturado a $120/año",
    forgotPasswordLink: "¿Olvidaste tu contraseña?",
    forgotPasswordTitle: "Restablecer contraseña",
    forgotPasswordSubtitle: "Introduce tu correo y te enviaremos un enlace para restablecer tu contraseña.",
    forgotPasswordSubmit: "Enviar enlace",
    forgotPasswordSent: "Revisa tu bandeja de entrada. Si tu correo está registrado, recibirás un enlace de restablecimiento en breve.",
    resetPasswordTitle: "Nueva contraseña",
    resetPasswordSubtitle: "Introduce tu nueva contraseña a continuación.",
    resetPasswordSubmit: "Guardar contraseña",
    resetPasswordSuccess: "Contraseña actualizada. Ya puedes iniciar sesión con tu nueva contraseña.",
    resetPasswordInvalidToken: "Enlace de restablecimiento no válido.",
    resetPasswordExpiredToken: "El enlace de restablecimiento ha caducado.",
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
    startScratchDesc: "Soy principiante, ponme en A1 y ¡vamos!",
    knowEnglish: "Ya sé algo de inglés",
    knowEnglishDesc: "Haz un breve test para descubrir tu nivel.",
    back: "← Atrás",
    whatsYourLevel: "¿Cuál es tu nivel?",
    pickLevel: "Elige el que mejor describe tu inglés en este momento.",
    comingSoon: "Próximamente",
    comingSoonNotice:
      "Los niveles C1 y C2 aún no están disponibles. ¡Te avisaremos por correo cuando se lancen!",
    premiumOnly: "Premium",
    premiumOnlyNotice:
      "A2 y superiores requieren un plan Premium. Mejora tu plan para desbloquear todos los niveles.",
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
    comingUpNext: "Cuando avances al siguiente nivel",
    comingUpNextDesc:
      "Sigue practicando para aprender sobre estos temas en el siguiente nivel.",
    premiumTopics: "Desbloquea con Premium",
    premiumTopicsDesc:
      "Mejora tu plan para acceder a estos temas y seguir desarrollando tu inglés profesional.",
    start: "Comenzar",
    completed: "Completado",
    lessons: (n: number) => `${n} lección${n !== 1 ? "es" : ""}`,
  },
  topic: {
    back: "← Atrás",
    backToTopics: "Volver a los temas",
    backToTopicsLink: "← Volver a los temas",
    allTopics: "Todos los temas",
    noLessons: "Sin lecciones aún, vuelve pronto.",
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
      `Respondiste ${correct} de ${total} correctamente. Necesitas al menos ${threshold} para pasar. ¡Inténtalo de nuevo!`,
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
    dayStreak: "día de racha",
    daysStreak: "días de racha",
    practiceToday: " ¡Practica hoy!",
    practiceTodaySuffix: ", ¡practica hoy!",
    thisWeek: "Esta semana",
    startStreak: "¡Empieza tu racha hoy!",
    streakMsg: (n: number, practiced: boolean) =>
      `Racha de ${n} día${n !== 1 ? "s" : ""}${practiced ? "!" : ". ¡Practica hoy!"}`,
    leaderboard: "Clasificación",
    allTime: "Todo el tiempo",
    thisWeekTab: "Esta semana",
    couldNotLoad: "No se pudo cargar el progreso. Inténtalo más tarde.",
    yourRank: "Tu posición",
    allTimeLeaderboard: "clasificación general",
    weekDayLetters: ["L", "M", "X", "J", "V", "S", "D"],
    weekDayShort: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    ordinal: (n: number) => `${n}.º`,
  },
  leaderboard: {
    title: "Clasificación",
    allTime: "Todo el tiempo",
    thisWeek: "Esta semana",
    noScores: "Sin puntuaciones aún. ¡Empieza a practicar!",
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
    upgradeToPro: "Actualizar a Pro",
    cancelSubscription: "Cancelar suscripción",
    nextBillingLabel: "Próxima facturación:",
    accessUntilPrefix: "Tu suscripción está cancelada. Tienes acceso hasta",
    cancelConfirmMsg:
      "¿Cancelar tu suscripción? Perderás acceso a las funciones Pro al final del período de facturación actual.",
    cancelling: "Cancelando…",
    yesCancel: "Sí, cancelar",
    keepSubscription: "Mantener suscripción",
    couldNotCancel:
      "No se pudo cancelar tu suscripción. Por favor, inténtalo de nuevo.",
    comingSoon: "Próximamente",
    currentLevel: "Tu nivel actual",
    noContentAtLevel:
      "Aún no ofrecemos contenido en este nivel. Ten paciencia, estamos trabajando en ello.",
    preferences: "Preferencias",
    skipListening: "Saltar ejercicios de comprensión y expresión oral",
    skipListeningDesc:
      "Ocultar ejercicios que requieren micrófono o reproducción de audio.",
  },
  cefr: {
    A1: "Principiante",
    A2: "Elemental",
    B1: "Intermedio",
    B2: "Intermedio alto",
    C1: "Avanzado",
    C2: "Competente",
    "C1+": "Avanzado y más allá",
  },
  about: {
    heroBadge: "Sobre Lingua-e",
    heroHeadline: "Tenía un nivel B2 de inglés. Y aún así no podía trabajar con confianza como desarrollador.",
    opening: [
      "Había estudiado inglés desde los 6 años.",
      "Había visitado Estados Unidos.",
      "Había aprobado el First Certificate in English.",
      "Sobre el papel, era \"bueno en inglés\".",
    ],
    butInRealLife: "Pero en la vida real, allá por 2015,",
    froze: [
      "Me bloqueaba en las reuniones.",
      "Me bloqueaba en los standups.",
      "Me bloqueaba cuando tenía que explicar mi código.",
    ],
    couldntSay: "Sabía lo que quería decir. Simplemente no podía decirlo con claridad.",
    realizationHeading: "Fue entonces cuando me di cuenta del problema real",
    realizationP1: "El inglés que aprendes en los cursos no es el inglés que usan los desarrolladores cada día.",
    realizationP2Before: "Como desarrollador, lees inglés constantemente: Stack Overflow, documentación, mensajes de error. Ves palabras como ",
    realizationP2After: "…",
    realizationP3: "Y la mayoría de los profesores de inglés no pueden explicarlas bien, porque son demasiado específicas del mundo del código.",
    gapHeading: "Esta es la brecha que nadie está resolviendo",
    gapP1: "La mayoría de las apps de inglés enseñan inglés genérico. Frases de viaje. Vocabulario aleatorio. Ejercicios gamificados.",
    gapP2: "Pero tú no necesitas preguntar: \"¿Dónde está la estación de tren?\"",
    gapNeed: "Necesitas:",
    gapItems: [
      "Explicar tu código",
      "Hablar sobre bugs y decisiones técnicas",
      "Responder preguntas de entrevistas con claridad",
      "Hablar en standups, revisiones de PR, mensajes de Slack",
    ],
    gapNote: "Y nadie está entrenando eso.",
    whyHeading: "Construí Lingua-e porque lo vi en todas partes",
    whyIntro: "Desarrolladores que:",
    whyItems: [
      "Programan a un nivel alto",
      "Leen inglés cada día",
      "Pero se bloquean al hablar",
    ],
    whyP1: "Personas que son rechazadas en entrevistas, no por sus habilidades técnicas, sino porque no pudieron expresarlas con claridad.",
    whyP2: "Personas que gastaron dinero en cursos y aún así no podían hablar.",
    whyP3Before: "Personas que sienten: ",
    whyP3Quote: "\"Sé inglés… hasta que tengo que usarlo.\"",
    personalHeading: "Yo era uno de ellos",
    personalP1: "Después de más de 2.000 standups en inglés, algo cambió. No porque aprendiera más gramática. Sino porque empecé a usar el inglés en situaciones reales.",
    personalP2: "También empecé a ayudar a amigos desarrolladores a hacer lo mismo, dándoles formas sencillas de sentirse más seguros al hablar. Lingua-e nace de esa experiencia.",
    perfectionHeading: "Esto no va de perfección",
    perfectionP1: "No necesitas una gramática perfecta. No necesitas un acento perfecto.",
    perfectionNeed: "Necesitas:",
    perfectionItems: [
      "Responder sin bloquearte",
      "Ser claro y directo",
      "Decir exactamente lo que quieres decir",
    ],
    perfectionP2: "Eso es lo que te hace conseguir el trabajo. Eso es lo que te hace ascender.",
    unlocksHeading: "Lo que esto desbloquea",
    unlocksItems: ["Mejores oportunidades.", "Trabajos remotos.", "Salarios más altos."],
    unlocksNote: "Porque el inglés no es solo una habilidad. Es la llave a mejores oportunidades.",
    reallyAboutHeading: "De qué va realmente Lingua-e",
    reallyAboutIntro: "Cerrar la brecha entre:",
    reallyAboutQuote1: "\"Entiendo el inglés\"",
    reallyAboutQuote2: "\"Puedo usarlo cuando importa\"",
    finalP1: "No necesitas más clases. Necesitas práctica que se parezca a tu vida real.",
    finalP2: "Para eso está hecho Lingua-e.",
    ctaStart: "Empieza gratis",
    ctaTopics: "Ver los temas",
  },
  referral: {
    sectionTitle: "Invita a un amigo",
    sectionBody: "Invita a otro desarrollador y consigue +7 días cuando empiece a aprender. Él también consigue +7 días. Ayuda a otro desarrollador a practicar inglés real.",
    yourLink: "Tu enlace de invitación",
    copyLink: "Copiar enlace",
    copied: "Copiado",
    stats: "Invitaciones enviadas",
    converted: "convertidas en prueba",
  },
  feedback: {
    title: "Comparte tu opinión",
    subtitle: "Tu opinión nos ayuda a mejorar Lingua-e.",
    ratingLabel: "¿Cómo valorarías Lingua-e?",
    ratingLabels: ["Mala", "Por debajo de la media", "Media", "Buena", "Excelente"] as string[],
    missingLabel: "¿Qué esperabas y no encontraste?",
    missingPlaceholder: "p.ej. más ejercicios para C1, modo sin conexión...",
    didntWorkLabel: "¿Qué no funcionó para ti?",
    didntWorkPlaceholder: "p.ej. los ejercicios de audio no cargaban...",
    submit: "Enviar opinión",
    submitting: "Enviando...",
    skip: "Omitir",
    successTitle: "¡Gracias!",
    successBody: "Tu opinión nos ayuda a crear un producto mejor.",
    errorGeneric: "No se pudo enviar la opinión. Por favor, inténtalo de nuevo.",
    floatingButton: "Opinión",
    footerLink: "Dar opinión",
  },
  checkout: {
    heading: "Completa tu pedido",
    subheading: "Estás a un paso de tener acceso completo.",
    orderSummary: "Resumen del pedido",
    billingMonthly: "Facturación mensual",
    billingYearly: "Facturación anual",
    perMonth: "/ mes",
    perMonthYearly: "/ mes",
    billedYearly: "Facturado como $120 / año",
    payWith: "Pagar con",
    secureNote: "Pago seguro. Cancela cuando quieras desde los ajustes de tu cuenta.",
    successHeading: "¡Todo listo!",
    successBody: "Tu plan Pro ya está activo. Disfruta del acceso completo a todos los temas y ejercicios.",
    successCta: "Empezar a aprender",
    failureHeading: "Pago fallido",
    failureBody: "Algo salió mal con tu pago. Por favor, inténtalo de nuevo.",
    failureCta: "Reintentar",
    pendingHeading: "Pago pendiente",
    pendingBody: "Tu pago está siendo procesado. Activaremos tu plan en cuanto se confirme.",
    pendingCta: "Ir al inicio",
  },
  testimonial: {
    bannerTitle: "¿Estás disfrutando la app?",
    bannerBody: "",
    bannerCta: "Compartir mi experiencia",
    bannerDismiss: "Quizás más tarde",
    step1Title: "¿Cómo valorarías tu experiencia?",
    lowRatingTitle: "Gracias por tu honestidad",
    lowRatingBody: "Usaremos esto para mejorar. Te agradecemos tu tiempo.",
    step2Title: "¿Qué cambió para ti después de usar Lingua-e?",
    step2Placeholder: "ej. dejé de bloquearme en los standups, mis PR reviews mejoraron...",
    consentLabel: "¿Podemos usar esto como testimonio en nuestro sitio web?",
    submitCta: "Enviar",
    submitting: "Enviando...",
    successTitle: "¡Gracias!",
    successBody: "Hemos añadido 1 mes gratis a tu cuenta como agradecimiento.",
    successBodyPaid: "Hemos añadido 1 mes gratis a tu suscripción como agradecimiento.",
    errorGeneric: "Algo salió mal. Por favor, inténtalo de nuevo.",
    errorAlready: "Ya enviaste un testimonio.",
  },
  pricing: {
    heading: "Inglés para Desarrolladores",
    subheading: "Una habilidad. Mejores oportunidades. Trabajos mejor pagados por menos de lo que gastas en delivery.",
    monthly: "Mensual",
    yearly: "Anual",
    save: "Ahorra 52%",
    freeName: "Gratis",
    freePrice: "Gratis",
    freeDesc: "Prueba Lingua-e con una selección de ejercicios de nivel A1.",
    freeCta: "Empieza gratis",
    freeCtaNote: "Sin tarjeta de crédito.",
    proName: "Pro",
    proDesc: "Acceso completo a todos los temas y ejercicios.",
    proCta: "Obtener Pro",
    proPeriodMonthly: "mes",
    proPeriodYearly: "mes, facturado anualmente",
    proBilledYearly: "Facturado como $120 / año",
    freeFeatures: [
      { text: "Acceso al nivel A1", included: true },
      { text: "Ejercicios limitados", included: true },
      { text: "Feedback instantáneo", included: true },
      { text: "Clasificación", included: true },
      { text: "Acceso a niveles A1-A2", included: false },
      { text: "Ejercicios ilimitados", included: false },
      { text: "Seguimiento de progreso", included: false },
    ],
    proFeatures: [
      "Acceso a niveles A1-A2",
      "Ejercicios ilimitados",
      "Feedback instantáneo",
      "Clasificación",
      "Seguimiento de progreso",
    ],
    faqHeading: "Bueno saber",
    faq: [
      {
        q: "¿Puedo cancelar en cualquier momento?",
        a: "Sí. Cancela desde los ajustes de tu cuenta cuando quieras. Tu acceso continúa hasta el final del período de facturación actual. No ofrecemos reembolsos.",
      },
      {
        q: "¿Puedo cambiar de plan?",
        a: "Por supuesto. Sube o baja de plan en cualquier momento. Los cambios se aplican al inicio de tu próximo ciclo de facturación.",
      },
      {
        q: "¿Hay prueba gratuita del plan Pro?",
        a: "El plan gratuito te permite explorar la app sin límite de tiempo. Cuando estés listo para más, actualizarte a Pro desbloquea todo al instante.",
      },
      {
        q: "¿Y si no hablo nada de inglés?",
        a: "Lingua-e está diseñado para desarrolladores que ya entienden algo de inglés, por ejemplo, puedes leer documentación o seguir conversaciones básicas. Si empiezas desde cero, puedes usar Lingua-e igualmente, pero obtendrás mejores resultados combinándolo con un curso para principiantes. Piensa en Lingua-e como el lugar donde practicas comunicación real, no donde aprendes inglés desde cero.",
      },
      {
        q: "¿Y si entiendo inglés pero me cuesta hablarlo?",
        a: "Eso es exactamente para quien está hecho Lingua-e. Si puedes leer documentación o entender vídeos, pero te bloqueas al hablar, este es tu punto débil. Lingua-e se centra en la recuperación bajo presión, hablar en situaciones reales y construir frases de forma natural. Para que pases de entender el inglés a usarlo de verdad.",
      },
      {
        q: "¿Cómo impacta mejorar mi inglés en mi carrera como desarrollador?",
        a: "No se trata solo de idioma, se trata de acceso. Las oportunidades mejor pagadas en tecnología: roles remotos para empresas de EE.UU. o Europa, equipos internacionales, oportunidades de reubicación. Todas requieren comunicarse con claridad en inglés. A menudo no son tus habilidades técnicas las que te frenan, sino la confianza con la que las explicas. Mejorar tu inglés aumenta tus posibilidades de pasar entrevistas, conseguir trabajo a nivel internacional y ganar un salario más alto.",
      },
      {
        q: "¿En qué se diferencia Lingua-e de apps como Duolingo?",
        a: "La mayoría de las apps enseñan inglés genérico. Frases de viaje, vocabulario aleatorio, ejercicios gamificados. Pero como desarrollador, no necesitas eso. Necesitas explicar tu código, hablar sobre bugs, responder preguntas de entrevistas y hablar en reuniones. Lingua-e está construido alrededor de esas situaciones exactas: standups, revisiones de PR, discusiones técnicas y entrevistas de trabajo. En lugar de \"aprender inglés\", estás practicando cómo usarlo en el trabajo.",
      },
    ],
  },
  a1: {
    signupBannerTitle: "Regístrate gratis para seguir tu progreso y desbloquear A2",
    signupBannerCta: "Crear cuenta gratis",
    goToLessons: "Ir a tus lecciones",
    finishedTitle: "Sesión completada",
    finishedSubtitle: "Regístrate para guardar tu progreso y seguir adelante.",
    finishedCta: "Crear cuenta gratis",
    finishedChooseTopic: "Elegir otro tema",
    loadingError: "No se pudieron cargar los ejercicios. Por favor, inténtalo de nuevo.",
    indexBadge: "Ejercicios A1 gratuitos",
    indexHeadline: { before: "Inglés para developers, ", highlight: "sin cuenta" },
    indexBody:
      "Practica ejercicios de nivel A1 organizados por tema. Elige lo que más te interesa y empieza a practicar ahora.",
    indexCta: "Regístrate gratis para desbloquear más ejercicios",
    indexStart: "Empezar ejercicios",
    indexEmpty: "No hay temas disponibles todavía.",
    levelUpPrompt: "Muy fácil?",
    levelUpCta: "Prueba ejercicios A2 gratis",
  },
  a2: {
    signupBannerTitle:
      "Regístrate gratis para seguir tu progreso y desbloquear más niveles",
    signupBannerCta: "Crear cuenta gratis",
    goToLessons: "Ir a tus lecciones",
    finishedTitle: "Sesión completada",
    finishedSubtitle: "Regístrate para guardar tu progreso y seguir adelante.",
    finishedCta: "Crear cuenta gratis",
    finishedChooseTopic: "Elegir otro tema",
    loadingError: "No se pudieron cargar los ejercicios. Por favor, inténtalo de nuevo.",
    indexBadge: "Ejercicios A2 gratuitos",
    indexHeadline: { before: "Inglés A2 para developers, ", highlight: "sin cuenta" },
    indexBody:
      "Practica ejercicios de nivel A2 organizados por tema. Elige lo que más te interesa y empieza a practicar ahora.",
    indexCta: "Regístrate gratis para desbloquear más ejercicios",
    indexStart: "Empezar ejercicios",
    indexEmpty: "No hay temas disponibles todavía.",
  },
  cookies: {
    dialogLabel: "Preferencias de cookies",
    title: "Usamos cookies",
    body: "Usamos cookies esenciales para mantener tu sesión iniciada, y cookies analíticas opcionales (Google Analytics, Microsoft Clarity) para entender cómo se usa la app y mejorarla. Puedes aceptar todas, rechazar las opcionales o elegir individualmente.",
    privacyPolicy: "Política de privacidad",
    acceptAll: "Aceptar todas",
    rejectOptional: "Rechazar opcionales",
    customize: "Personalizar",
    detailsTitle: "Preferencias de cookies",
    backLabel: "Atrás",
    essentialTitle: "Cookies esenciales",
    essentialBadge: "Siempre activas",
    essentialBody:
      "Necesarias para mantener tu sesión iniciada y navegar por la app de forma segura. Las establece NextAuth. No se pueden desactivar.",
    analyticsTitle: "Cookies analíticas",
    analyticsBody:
      "Google Analytics y Microsoft Clarity recopilan datos de uso anónimos (vistas de página, grabaciones de sesión, mapas de calor) para ayudarnos a mejorar la app. No se venden datos a terceros.",
    savePreferences: "Guardar preferencias",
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
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const langFromPath = pathname.match(/^\/(en|es)(\/|$)/)?.[1] as Lang | undefined;
  const [lang, setLangState] = useState<Lang>(langFromPath ?? "en");

  /* eslint-disable react-hooks/set-state-in-effect --
     The fallback locale sources (cookie + localStorage) are only readable
     on the client, so we cannot derive them synchronously during render. */
  useEffect(() => {
    // Primary source: locale embedded in the URL by the middleware (e.g. /es/a1)
    if (langFromPath) {
      setLangState(langFromPath);
      return;
    }
    // Fallback: cookie set by middleware on a previous visit
    const cookieLocale = document.cookie
      .split("; ")
      .find((row) => row.startsWith("lingua-e-locale="))
      ?.split("=")[1];
    if (cookieLocale === "es" || cookieLocale === "en") {
      setLangState(cookieLocale);
      return;
    }
    // Last resort: legacy localStorage key
    const stored = localStorage.getItem("ui-lang");
    if (stored === "es" || stored === "en") setLangState(stored);
  }, [langFromPath]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("ui-lang", l);
    // Persist to backend so the native_language field stays in sync.
    if (status === "authenticated" && session?.accessToken) {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
      fetch(`${apiUrl}/api/v1/users/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${(session as { accessToken?: string }).accessToken ?? ""}`,
        },
        body: JSON.stringify({ native_language: l }),
      }).catch(() => {});
    }
    // Navigate to the same page with the new locale prefix, stripping any existing one.
    const stripped = pathname.replace(/^\/(en|es)/, "") || "/";
    router.push(`/${l}${stripped}`);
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

// ---------------------------------------------------------------------------
// Exercise instruction strings
// ---------------------------------------------------------------------------

const EXERCISE_STRINGS = {
  en: {
    // Type badges
    badgeListeningComprehension: "LISTENING COMPREHENSION",
    badgeFillTheGap: "FILL THE GAP",
    badgeReadingComprehension: "READING COMPREHENSION",
    badgeGrammar: "GRAMMAR",
    badgeVocabulary: "VOCABULARY",
    badgeSynonyms: "SYNONYMS",
    badgeAntonyms: "ANTONYMS",
    badgeSpeaking: "SPEAKING",
    badgeFindTheMistake: "FIND THE MISTAKE",
    badgeMultipleChoice: "MULTIPLE CHOICE",
    badgeReorderWords: "REORDER WORDS",
    badgeOddOneOut: "ODD ONE OUT",
    badgeMatching: "MATCHING",
    badgeListenAndRepeat: "LISTEN AND REPEAT",
    badgeListenAndFillGap: "LISTEN AND FILL THE GAP",
    badgeListenAndReorder: "LISTEN AND REORDER",
    badgeSentenceTransformation: "SENTENCE TRANSFORMATION",
    badgeDialog: "DIALOG",
    // Instructions
    instructionErrorCorrection: "Find the mistake in the sentence below and correct it.",
    instructionClickToListen: "Click to listen to the phrase",
    instructionPutWordsInOrder: "Put the words in order.",
    instructionTapToBuildSentence: "Tap words below to build the sentence\u2026",
    instructionListening: "Listening\u2026",
    instructionSpeakAgain: "Speak again",
    instructionTapToSpeak: "Tap to speak",
    instructionTypeAnswer: "Type your answer here...",
    instructionFillTheGap: "Complete the gap with the missing word.",
    instructionListenAndRepeat: "Listen and repeat what you hear.",
    instructionListenAndType: "Listen and type what you hear.",
    headingFillInTheGap: "Fill in the gap",
    headingListenAndRepeat: "Listen and repeat",
    headingListenAndFillGap: "Listen and fill the gap",
    headingPutWordsInOrder: "Put the words in order",
    headingOddOneOut: "Which one doesn't belong?",
    headingMatchPairs: "Match the pairs",
    headingFindAndFix: "Find and fix the mistake",
    subAntonymDesc: "An antonym is a word that means the opposite of another word.",
    subSynonymDesc: "A synonym is a word that means the same, or nearly the same, as another word.",
    subSelectAllThatApply: "Select all that apply",
    subTypeCorrectedWord: "Type the corrected word or the full corrected sentence",
    headingDialog: "Read the dialog and answer the question",
    headingReadAloud: "Read the sentence aloud",
  },
  es: {
    // Type badges
    badgeListeningComprehension: "COMPRENSIÓN AUDITIVA",
    badgeFillTheGap: "RELLENA EL HUECO",
    badgeReadingComprehension: "COMPRENSIÓN LECTORA",
    badgeGrammar: "GRAMÁTICA",
    badgeVocabulary: "VOCABULARIO",
    badgeSynonyms: "SINÓNIMOS",
    badgeAntonyms: "ANTÓNIMOS",
    badgeSpeaking: "HABLAR",
    badgeFindTheMistake: "ENCUENTRA EL ERROR",
    badgeMultipleChoice: "OPCIÓN MÚLTIPLE",
    badgeReorderWords: "ORDENA LAS PALABRAS",
    badgeOddOneOut: "EL INTRUSO",
    badgeMatching: "EMPAREJA",
    badgeListenAndRepeat: "ESCUCHA Y REPITE",
    badgeListenAndFillGap: "ESCUCHA Y RELLENA",
    badgeListenAndReorder: "ESCUCHA Y ORDENA",
    badgeSentenceTransformation: "TRANSFORMA LA ORACIÓN",
    badgeDialog: "DIÁLOGO",
    // Instructions
    instructionErrorCorrection: "Encuentra el error en la siguiente oración y corrígelo.",
    instructionClickToListen: "Haz clic para escuchar la frase",
    instructionPutWordsInOrder: "Ordena las palabras.",
    instructionTapToBuildSentence: "Toca las palabras para construir la oración\u2026",
    instructionListening: "Escuchando\u2026",
    instructionSpeakAgain: "Hablar de nuevo",
    instructionTapToSpeak: "Toca para hablar",
    instructionTypeAnswer: "Escribe tu respuesta aquí...",
    instructionFillTheGap: "Completa el hueco con la palabra que falta.",
    instructionListenAndRepeat: "Escucha y repite lo que oyes.",
    instructionListenAndType: "Escucha y escribe lo que oyes.",
    headingFillInTheGap: "Rellena el hueco",
    headingListenAndRepeat: "Escucha y repite",
    headingListenAndFillGap: "Escucha y rellena el hueco",
    headingPutWordsInOrder: "Ordena las palabras",
    headingOddOneOut: "¿Cuál no pertenece?",
    headingMatchPairs: "Empareja los pares",
    headingFindAndFix: "Encuentra y corrige el error",
    subAntonymDesc: "Un antónimo es una palabra que significa lo contrario de otra.",
    subSynonymDesc: "Un sinónimo es una palabra que significa lo mismo, o casi lo mismo, que otra.",
    subSelectAllThatApply: "Selecciona todas las que sean correctas",
    subTypeCorrectedWord: "Escribe la palabra corregida o la oración completa corregida",
    headingDialog: "Lee el diálogo y responde la pregunta",
    headingReadAloud: "Lee la oración en voz alta",
  },
} as const;

export { EXERCISE_STRINGS };

/**
 * Returns "es" when the user has chosen Spanish AND the topic level is A1 or A2.
 * Returns "en" in all other cases.
 * Single source of truth for exercise-level language logic.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function useExerciseLang(_topicLevel: string | null): "en" | "es" {
  const { lang } = useLang();
  return lang === "es" ? "es" : "en";
}

/** Returns the exercise instruction strings in the correct language. */
export function useExerciseT(topicLevel: string | null) {
  const exerciseLang = useExerciseLang(topicLevel);
  return EXERCISE_STRINGS[exerciseLang];
}

const SKIP_LISTENING_KEY = "linguae:skip_listening_speaking";

/** Persists the "skip listening/speaking exercises" preference in localStorage. */
export function useSkipListening(): [boolean, (value: boolean) => void] {
  const [skip, setSkip] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(SKIP_LISTENING_KEY) === "true";
  });

  function toggle(value: boolean) {
    localStorage.setItem(SKIP_LISTENING_KEY, String(value));
    setSkip(value);
  }

  return [skip, toggle];
}
