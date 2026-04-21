export type Exercise = {
  id: string;
  sentence: string;
  options: readonly [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
};

export type TenseGroup = {
  id: string;
  exercises: Exercise[];
};

export const TENSE_ORDER = [
  "present-simple",
  "present-continuous",
  "present-perfect",
  "past-simple",
  "past-continuous",
  "past-perfect",
  "future-simple",
  "future-continuous",
  "future-perfect",
] as const;

export type TenseId = (typeof TENSE_ORDER)[number];

// Sentences are always in English — they are the content being practiced.
export const TENSE_GROUPS: TenseGroup[] = [
  {
    id: "present-simple",
    exercises: [
      { id: "ps-1", sentence: "Every morning, the team ___ a standup meeting.", options: ["has", "have", "is having", "had"], correct: 0 },
      { id: "ps-2", sentence: "She ___ code reviews before merging any PR.", options: ["always does", "always do", "is always doing", "always did"], correct: 0 },
      { id: "ps-3", sentence: "The API ___ a JSON object on success.", options: ["returns", "return", "is returning", "returned"], correct: 0 },
    ],
  },
  {
    id: "present-continuous",
    exercises: [
      { id: "pc-1", sentence: "We ___ the authentication module this week.", options: ["are refactoring", "refactor", "refactored", "have refactored"], correct: 0 },
      { id: "pc-2", sentence: "I ___ on the bug you reported — I should have a fix soon.", options: ["am working", "work", "worked", "have worked"], correct: 0 },
      { id: "pc-3", sentence: "The CI pipeline ___ the tests right now.", options: ["is running", "runs", "ran", "has run"], correct: 0 },
    ],
  },
  {
    id: "present-perfect",
    exercises: [
      { id: "pp-1", sentence: "I ___ the ticket to the backlog.", options: ["have added", "added", "am adding", "add"], correct: 0 },
      { id: "pp-2", sentence: "We ___ three PRs today and there are two more to review.", options: ["have merged", "merged", "are merging", "merge"], correct: 0 },
      { id: "pp-3", sentence: "She ___ this framework before, so onboarding will be quick.", options: ["has used", "used", "is using", "uses"], correct: 0 },
    ],
  },
  {
    id: "past-simple",
    exercises: [
      { id: "past-1", sentence: "The team ___ the feature last sprint.", options: ["shipped", "ships", "is shipping", "has shipped"], correct: 0 },
      { id: "past-2", sentence: "She ___ a pull request two hours ago.", options: ["opened", "opens", "is opening", "has opened"], correct: 0 },
      { id: "past-3", sentence: "We ___ the outage before any users noticed.", options: ["fixed", "fix", "are fixing", "have fixed"], correct: 0 },
    ],
  },
  {
    id: "past-continuous",
    exercises: [
      { id: "pcont-1", sentence: "I ___ the authentication module when the production alert fired.", options: ["was refactoring", "refactored", "am refactoring", "have refactored"], correct: 0 },
      { id: "pcont-2", sentence: "The server ___ correctly when we noticed the memory leak.", options: ["was not responding", "did not respond", "is not responding", "has not responded"], correct: 0 },
      { id: "pcont-3", sentence: "While she ___ the code review, the CI pipeline failed.", options: ["was doing", "did", "is doing", "has done"], correct: 0 },
    ],
  },
  {
    id: "past-perfect",
    exercises: [
      { id: "pperf-1", sentence: "She ___ the PR before the code review was even scheduled.", options: ["had already merged", "already merged", "has already merged", "was already merging"], correct: 0 },
      { id: "pperf-2", sentence: "The server ___ twice before we identified the root cause.", options: ["had crashed", "crashed", "has crashed", "was crashing"], correct: 0 },
      { id: "pperf-3", sentence: "I ___ the fix to staging before the standup started.", options: ["had pushed", "pushed", "have pushed", "was pushing"], correct: 0 },
    ],
  },
  {
    id: "future-simple",
    exercises: [
      { id: "fs-1", sentence: "Don't worry, I ___ fix that bug for you.", options: ["will", "am going to", "would", "should"], correct: 0 },
      { id: "fs-2", sentence: "I think this approach ___ cause performance issues later.", options: ["will", "is going to", "would", "shall"], correct: 0 },
      { id: "fs-3", sentence: "If you share your screen, I ___ help you debug it.", options: ["will", "am going to", "would", "should"], correct: 0 },
    ],
  },
  {
    id: "future-continuous",
    exercises: [
      { id: "fc-1", sentence: "This time next week, we ___ the new release.", options: ["will be deploying", "will deploy", "are deploying", "deploy"], correct: 0 },
      { id: "fc-2", sentence: "At the standup tomorrow, I ___ the new architecture.", options: ["will be presenting", "will present", "am presenting", "present"], correct: 0 },
      { id: "fc-3", sentence: "By 3pm, the pipeline ___ the full regression suite.", options: ["will be running", "will run", "is running", "runs"], correct: 0 },
    ],
  },
  {
    id: "future-perfect",
    exercises: [
      { id: "fp-1", sentence: "By Friday, we ___ all the features in the milestone.", options: ["will have shipped", "will ship", "are shipping", "have shipped"], correct: 0 },
      { id: "fp-2", sentence: "By the time you review this PR, I ___ all the comments.", options: ["will have addressed", "will address", "am addressing", "have addressed"], correct: 0 },
      { id: "fp-3", sentence: "We ___ to the new database before the quarter ends.", options: ["will have migrated", "will migrate", "are migrating", "have migrated"], correct: 0 },
    ],
  },
];

export const TENSE_CONTENT = {
  en: {
    tenseNames: {
      "present-simple": "Present Simple",
      "present-continuous": "Present Continuous",
      "present-perfect": "Present Perfect",
      "past-simple": "Past Simple",
      "past-continuous": "Past Continuous",
      "past-perfect": "Past Perfect",
      "future-simple": "Future Simple",
      "future-continuous": "Future Continuous",
      "future-perfect": "Future Perfect",
    },
    tenseDescriptions: {
      "present-simple": "Habits, routines, and facts",
      "present-continuous": "Actions happening right now",
      "present-perfect": "Recent actions and experience",
      "past-simple": "Completed actions in the past",
      "past-continuous": "Actions in progress in the past",
      "past-perfect": "Actions before another past event",
      "future-simple": "Promises, predictions, and decisions",
      "future-continuous": "Actions in progress in the future",
      "future-perfect": "Actions completed by a future time",
    },
  },
  es: {
    tenseNames: {
      "present-simple": "Presente Simple",
      "present-continuous": "Presente Continuo",
      "present-perfect": "Presente Perfecto",
      "past-simple": "Pasado Simple",
      "past-continuous": "Pasado Continuo",
      "past-perfect": "Pasado Perfecto",
      "future-simple": "Futuro Simple",
      "future-continuous": "Futuro Continuo",
      "future-perfect": "Futuro Perfecto",
    },
    tenseDescriptions: {
      "present-simple": "Hábitos, rutinas y hechos",
      "present-continuous": "Acciones que ocurren ahora",
      "present-perfect": "Acciones recientes y experiencia",
      "past-simple": "Acciones completadas en el pasado",
      "past-continuous": "Acciones en progreso en el pasado",
      "past-perfect": "Acciones anteriores a otro evento pasado",
      "future-simple": "Promesas, predicciones y decisiones",
      "future-continuous": "Acciones en progreso en el futuro",
      "future-perfect": "Acciones completadas antes de un tiempo futuro",
    },
  },
} as const;
