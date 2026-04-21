export interface VocabExercise {
  id: string;
  term: string;
  sentence: string;
  category: "Git" | "Agile" | "Architecture" | "General";
  definition: { en: string; es: string };
}

export const VOCAB_EXERCISES: VocabExercise[] = [
  {
    id: "pull-request",
    term: "Pull Request",
    sentence: "I opened a pull request for the new feature",
    category: "Git",
    definition: {
      en: "A request to merge code changes from one branch into another, usually reviewed by teammates before merging.",
      es: "Una solicitud para fusionar cambios de código de una rama a otra, generalmente revisada por compañeros antes de fusionar.",
    },
  },
  {
    id: "scrum",
    term: "Scrum",
    sentence: "Our team uses scrum to manage the project",
    category: "Agile",
    definition: {
      en: "An agile framework where teams work in short sprints with regular ceremonies like standups and retrospectives.",
      es: "Un framework ágil donde los equipos trabajan en sprints cortos con ceremonias regulares como standups y retrospectivas.",
    },
  },
  {
    id: "story-points",
    term: "Story Points",
    sentence: "We estimated the task at three story points",
    category: "Agile",
    definition: {
      en: "A unit used in agile to estimate the effort or complexity of a user story.",
      es: "Una unidad usada en ágil para estimar el esfuerzo o la complejidad de una historia de usuario.",
    },
  },
  {
    id: "stories",
    term: "Stories",
    sentence: "The backlog has ten user stories this sprint",
    category: "Agile",
    definition: {
      en: "Short descriptions of a feature told from the perspective of the end user, used to guide development.",
      es: "Descripciones cortas de una funcionalidad desde la perspectiva del usuario final, usadas para guiar el desarrollo.",
    },
  },
  {
    id: "task",
    term: "Task",
    sentence: "She assigned the task to a senior developer",
    category: "General",
    definition: {
      en: "A small, concrete unit of work that needs to be completed, usually part of a larger user story.",
      es: "Una unidad de trabajo pequeña y concreta que debe completarse, generalmente parte de una historia de usuario más grande.",
    },
  },
  {
    id: "epics",
    term: "Epics",
    sentence: "We broke the project into three large epics",
    category: "Agile",
    definition: {
      en: "Large bodies of work that span multiple sprints and are broken down into smaller user stories.",
      es: "Grandes bloques de trabajo que abarcan varios sprints y se dividen en historias de usuario más pequeñas.",
    },
  },
  {
    id: "commit",
    term: "Commit",
    sentence: "She wrote a clear message with every commit",
    category: "Git",
    definition: {
      en: "A saved snapshot of changes in a repository, accompanied by a message describing what was changed.",
      es: "Una instantánea guardada de cambios en un repositorio, acompañada de un mensaje que describe qué se cambió.",
    },
  },
  {
    id: "crud",
    term: "CRUD",
    sentence: "The API supports all four CRUD operations",
    category: "Architecture",
    definition: {
      en: "Create, Read, Update, Delete: the four basic operations for managing data in a database or API.",
      es: "Crear, Leer, Actualizar, Eliminar: las cuatro operaciones básicas para gestionar datos en una base de datos o API.",
    },
  },
  {
    id: "issue",
    term: "Issue",
    sentence: "He opened an issue for the login bug",
    category: "General",
    definition: {
      en: "A tracked item in a project management tool, used to report bugs, request features, or describe tasks.",
      es: "Un elemento rastreado en una herramienta de gestión de proyectos, usado para reportar bugs o describir tareas.",
    },
  },
  {
    id: "bugfix",
    term: "Bugfix",
    sentence: "We need to release a bugfix for the crash",
    category: "General",
    definition: {
      en: "A code change that corrects a defect or unexpected behavior in the software.",
      es: "Un cambio de código que corrige un defecto o comportamiento inesperado en el software.",
    },
  },
  {
    id: "branch",
    term: "Branch",
    sentence: "Create a new branch before you start coding",
    category: "Git",
    definition: {
      en: "An isolated line of development in a repository that allows changes without affecting the main codebase.",
      es: "Una línea de desarrollo aislada en un repositorio que permite hacer cambios sin afectar el código principal.",
    },
  },
  {
    id: "feature",
    term: "Feature",
    sentence: "We shipped the new feature in the last sprint",
    category: "General",
    definition: {
      en: "A new piece of functionality added to a product.",
      es: "Una nueva funcionalidad añadida a un producto.",
    },
  },
  {
    id: "kanban",
    term: "Kanban",
    sentence: "The team switched from scrum to kanban",
    category: "Agile",
    definition: {
      en: "A visual workflow management method where tasks move through columns representing stages of work.",
      es: "Un método de gestión visual del flujo de trabajo donde las tareas avanzan por columnas que representan etapas.",
    },
  },
  {
    id: "agile",
    term: "Agile",
    sentence: "Agile helps teams deliver software in short sprints",
    category: "Agile",
    definition: {
      en: "A software development methodology focused on iterative delivery, collaboration, and adapting to change.",
      es: "Una metodología de desarrollo de software enfocada en la entrega iterativa, la colaboración y la adaptación al cambio.",
    },
  },
  {
    id: "waterfall",
    term: "Waterfall",
    sentence: "Waterfall works best when all requirements are fixed",
    category: "Agile",
    definition: {
      en: "A sequential development approach where each phase must be completed before the next one begins.",
      es: "Un enfoque de desarrollo secuencial donde cada fase debe completarse antes de que comience la siguiente.",
    },
  },
  {
    id: "singleton",
    term: "Singleton",
    sentence: "We use a singleton to manage the connection",
    category: "Architecture",
    definition: {
      en: "A design pattern that ensures a class has only one instance throughout the entire application.",
      es: "Un patrón de diseño que garantiza que una clase tenga solo una instancia en toda la aplicación.",
    },
  },
  {
    id: "factory",
    term: "Factory",
    sentence: "A factory creates objects without specifying their class",
    category: "Architecture",
    definition: {
      en: "A design pattern that provides an interface for creating objects without specifying their exact type.",
      es: "Un patrón de diseño que proporciona una interfaz para crear objetos sin especificar su tipo exacto.",
    },
  },
  {
    id: "modules",
    term: "Modules",
    sentence: "Split the code into smaller and reusable modules",
    category: "Architecture",
    definition: {
      en: "Self-contained units of code with a specific responsibility, designed to be reused across the application.",
      es: "Unidades de código independientes con una responsabilidad específica, diseñadas para reutilizarse en la aplicación.",
    },
  },
  {
    id: "workspace",
    term: "Workspace",
    sentence: "Set up your workspace before the onboarding call",
    category: "General",
    definition: {
      en: "A local development environment or project directory where a developer writes and runs code.",
      es: "Un entorno de desarrollo local o directorio de proyecto donde un desarrollador escribe y ejecuta código.",
    },
  },
  {
    id: "sprint",
    term: "Sprint",
    sentence: "The team delivers a new release every sprint",
    category: "Agile",
    definition: {
      en: "A fixed time period, usually one to four weeks, during which a team completes a set of planned tasks.",
      es: "Un período de tiempo fijo, generalmente de una a cuatro semanas, durante el cual un equipo completa tareas planificadas.",
    },
  },
  {
    id: "code-review",
    term: "Code Review",
    sentence: "She approved the pull request after the code review",
    category: "General",
    definition: {
      en: "The process of examining another developer's code to check for errors, style, and logic before merging.",
      es: "El proceso de examinar el código de otro desarrollador para verificar errores, estilo y lógica antes de fusionarlo.",
    },
  },
  {
    id: "retrospective",
    term: "Retrospective",
    sentence: "We share feedback and ideas during the retrospective",
    category: "Agile",
    definition: {
      en: "A ceremony at the end of a sprint where the team reflects on what went well and what to improve.",
      es: "Una ceremonia al final de un sprint donde el equipo reflexiona sobre qué salió bien y qué se puede mejorar.",
    },
  },
  {
    id: "spike",
    term: "Spike",
    sentence: "We added a spike to research the new API",
    category: "Agile",
    definition: {
      en: "A timeboxed task dedicated to research or exploration to reduce uncertainty before starting a feature.",
      es: "Una tarea con tiempo limitado dedicada a investigación para reducir la incertidumbre antes de comenzar una funcionalidad.",
    },
  },
  {
    id: "poc",
    term: "POC",
    sentence: "The team built a POC to test the idea",
    category: "General",
    definition: {
      en: "Proof of Concept: a small prototype built to validate whether an idea is technically feasible.",
      es: "Prueba de Concepto: un prototipo pequeño construido para validar si una idea es técnicamente viable.",
    },
  },
  {
    id: "wip",
    term: "WIP",
    sentence: "Limit your WIP to focus on finishing tasks",
    category: "Agile",
    definition: {
      en: "Work In Progress: tasks currently being worked on. Limiting WIP helps teams stay focused and deliver faster.",
      es: "Trabajo En Progreso: tareas que se están trabajando actualmente. Limitar el WIP ayuda a mantener el foco y entregar más rápido.",
    },
  },
  {
    id: "squash",
    term: "Squash",
    sentence: "Squash your commits before you merge to main",
    category: "Git",
    definition: {
      en: "Combining multiple commits into a single one to keep the repository history clean and readable.",
      es: "Combinar múltiples commits en uno solo para mantener el historial del repositorio limpio y legible.",
    },
  },
  {
    id: "feature-flag",
    term: "Feature Flag",
    sentence: "Turn on the feature flag to test the change",
    category: "General",
    definition: {
      en: "A configuration toggle that enables or disables a feature without deploying new code.",
      es: "Un interruptor de configuración que habilita o deshabilita una funcionalidad sin desplegar código nuevo.",
    },
  },
  {
    id: "fast-forward",
    term: "Fast Forward",
    sentence: "Git did a fast forward merge on the branch",
    category: "Git",
    definition: {
      en: "A type of merge where the branch pointer moves forward without creating a separate merge commit.",
      es: "Un tipo de merge donde el puntero de la rama avanza sin crear un commit de merge separado.",
    },
  },
  {
    id: "refactor",
    term: "Refactor",
    sentence: "We need to refactor the authentication module",
    category: "General",
    definition: {
      en: "Restructuring existing code without changing its external behavior, to improve readability or performance.",
      es: "Reestructurar el código existente sin cambiar su comportamiento externo, para mejorar la legibilidad o el rendimiento.",
    },
  },
  {
    id: "fix",
    term: "Fix",
    sentence: "She pushed a commit to fix the failing test",
    category: "Git",
    definition: {
      en: "A code change that resolves a bug, error, or failing test in the codebase.",
      es: "Un cambio de código que resuelve un bug, error o prueba fallida en el código.",
    },
  },
];

export const TOTAL = VOCAB_EXERCISES.length;
