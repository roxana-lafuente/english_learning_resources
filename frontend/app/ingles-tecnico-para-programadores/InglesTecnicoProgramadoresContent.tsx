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
    eyebrow: "Technical English vocabulary for developers",
    title: "Technical English for Programmers: Error Messages, API Docs, Code Comments, and Jargon",
    subtitle:
      "A practical vocabulary guide for Spanish-speaking developers who read error messages, API documentation, and code comments every day in English.",

    introTitle: "The English you read every day as a developer",
    introSubtitle: "El inglés que lees todos los días como developer",
    introBody:
      "You are not reading a novel. You are reading a stack trace, a GitHub README, a JSDoc comment, or a Stripe API reference. This kind of English has its own patterns, its own vocabulary, and its own conventions.\n\nThis guide covers the technical English that lives inside your tools: how to read and search error messages, what words like `deprecated`, `nullable`, and `throws` mean in API docs, what `TODO`, `FIXME`, and `HACK` signal in code comments, why naming conventions in English matter for open-source work, and a glossary of 16 high-frequency jargon terms you will encounter in every team that works in English.\n\nThis is not a general English guide. It complements the workflow guide at /ingles-para-programadores, which covers standups, meetings, pull requests, and interviews. This one is about the vocabulary inside the code.",

    tocTitle: "What is in this guide",
    toc: [
      { href: "#error-messages", label: "Error messages: how to read and search them" },
      { href: "#api-docs", label: "API documentation vocabulary: deprecated, returns, throws, nullable" },
      { href: "#code-comments", label: "Code comment conventions: TODO, FIXME, HACK, NOTE" },
      { href: "#naming", label: "Naming conventions in English: why they matter in open-source" },
      { href: "#glossary", label: "Technical jargon glossary: 16 terms every developer needs" },
    ],

    errorMessagesTitle: "Error Messages: How to Read and Search Them",
    errorMessagesSubtitle: "Mensajes de error: cómo leerlos y buscarlos",
    errorMessagesBody:
      "Error messages follow a pattern. Once you recognize the pattern, you can extract the information you need in seconds, even if you do not understand every word.\n\nA typical error message has three parts: the error type, a human-readable description, and a location (file, line number, column). Here is a Node.js example:",
    errorMessagesExample: `TypeError: Cannot read properties of undefined (reading 'map')
    at UserList (/app/components/UserList.jsx:12:22)
    at renderWithHooks (/app/node_modules/react-dom/cjs/react-dom.development.js:14985:18)`,
    errorMessagesBreakdown: [
      {
        part: "TypeError",
        explanation: "The error type. In JavaScript: TypeError, ReferenceError, SyntaxError, RangeError. Each type tells you the category of problem.",
      },
      {
        part: "Cannot read properties of undefined (reading 'map')",
        explanation: "The human-readable description. This is what you paste into Google. Always copy the description, not the full stack trace.",
      },
      {
        part: "at UserList (/app/components/UserList.jsx:12:22)",
        explanation: "The location. File path, line 12, column 22. This is where your code is.",
      },
    ],
    errorMessagesTip:
      "When you search for an error, paste only the message, not the file paths. File paths are specific to your project and will return no results. The message is what other developers have seen before.",
    pythonErrorExample: `Traceback (most recent call last):
  File "main.py", line 8, in <module>
    result = divide(10, 0)
  File "main.py", line 4, in divide
    return a / b
ZeroDivisionError: division by zero`,
    pythonErrorNote:
      "Python shows a traceback, which is the call stack in reverse order. Read from the bottom up: the last line is the error, and the lines above it show you how the code got there.",
    errorMessagesSearchTips: [
      "Remove the parts specific to your project (file names, variable names).",
      'Add the language or framework: "Python ZeroDivisionError", "React TypeError cannot read properties".',
      "Add the library version if the error is in a dependency.",
      'If Google returns nothing, try Stack Overflow directly with the exact error message in quotes.',
    ],

    apiDocsTitle: "API Documentation Vocabulary",
    apiDocsSubtitle: "Vocabulario de documentación de APIs",
    apiDocsBody:
      "API documentation follows conventions. Once you know the vocabulary, you can read any API reference, whether it is Stripe, GitHub, AWS, or a library you have never used before.",
    apiDocsTerms: [
      {
        term: "deprecated",
        meaning: "This feature still works but will be removed in a future version. Do not use it in new code.",
        example: "@deprecated Use `getUserById` instead. This method will be removed in v4.0.",
      },
      {
        term: "returns",
        meaning: "What the function gives back. Always followed by the type and a description.",
        example: "@returns {Promise<User>} The user object, or null if not found.",
      },
      {
        term: "throws",
        meaning: "What error the function raises if something goes wrong. Important for error handling.",
        example: "@throws {AuthError} If the token is expired or invalid.",
      },
      {
        term: "nullable",
        meaning: "The value can be null. You must check for null before using it.",
        example: "user.avatarUrl: string | null: nullable. Check before rendering.",
      },
      {
        term: "optional",
        meaning: "The parameter does not have to be provided. Has a default value or can be undefined.",
        example: "function createUser(name: string, role?: string): role is optional.",
      },
      {
        term: "idempotent",
        meaning: "Calling this endpoint multiple times with the same input has the same effect as calling it once. Safe to retry.",
        example: "DELETE /users/:id is idempotent: deleting a user twice leaves the user deleted.",
      },
      {
        term: "paginated",
        meaning: "The response returns a subset of results. Use cursor or page parameters to get the rest.",
        example: "GET /orders returns 20 results by default. Use ?page=2 to get the next 20.",
      },
      {
        term: "rate limited",
        meaning: "The API limits how many requests you can make in a time window. Exceeding it returns a 429 error.",
        example: "This endpoint is rate limited to 100 requests per minute per API key.",
      },
    ],
    apiDocsJSDocNote:
      "JSDoc is the most common format for JavaScript/TypeScript API documentation. You will also see OpenAPI (for REST APIs), rustdoc (Rust), and godoc (Go). The vocabulary above applies to all of them.",

    codeCommentsTitle: "Code Comment Conventions: TODO, FIXME, HACK, NOTE",
    codeCommentsSubtitle: "Convenciones de comentarios en código: TODO, FIXME, HACK, NOTE",
    codeCommentsBody:
      "These tags are not official syntax, they are conventions that every developer on every team uses. Your editor highlights them. GitHub search can find them. They communicate intent and urgency.",
    codeCommentTags: [
      {
        tag: "TODO",
        meaning: "Something that needs to be done but is not done yet. Not a bug. Often left during a sprint when you know you will come back to it.",
        example: "// TODO: add pagination once the dataset grows beyond 1000 records",
        urgency: "low to medium",
      },
      {
        tag: "FIXME",
        meaning: "There is a known bug here. The code works for now but will break under certain conditions. Higher urgency than TODO.",
        example: "// FIXME: this breaks if the user has no address: null check needed",
        urgency: "medium to high",
      },
      {
        tag: "HACK",
        meaning: "This works but the implementation is ugly, brittle, or relies on something it should not. A technical debt marker.",
        example: "// HACK: the API returns dates as strings in 'DD/MM/YYYY' format: parse manually until we migrate to ISO 8601",
        urgency: "varies",
      },
      {
        tag: "NOTE",
        meaning: "Important context for anyone reading this code. Not a bug, not a task, just something you need to know.",
        example: "// NOTE: this endpoint is called by the mobile app: do not change the response shape without coordinating with the mobile team",
        urgency: "informational",
      },
      {
        tag: "XXX",
        meaning: "Stronger warning than FIXME. Dangerous, broken, or likely to cause bugs. Fix before shipping.",
        example: "// XXX: race condition here: two requests can create duplicate users",
        urgency: "high",
      },
    ],
    codeCommentsTip:
      "When you leave a TODO or FIXME, add your name and the date if your team does not use a ticket tracker: `// TODO(alex, 2024-03): move this to a background job`. This helps future developers understand whether the comment is still relevant.",

    namingTitle: "Naming Conventions in English",
    namingSubtitle: "Convenciones de nomenclatura en inglés",
    namingBody:
      "In open-source and international teams, English naming conventions are not optional. A function named `obtenerUsuario` in a Python project that the whole world contributes to will not get merged. Here is what you need to know.",
    namingConventions: [
      {
        name: "camelCase",
        used: "JavaScript/TypeScript: variables, functions, methods",
        example: "getUserById, isAuthenticated, maxRetries",
        note: "Starts with a lowercase letter. Each new word starts with uppercase.",
      },
      {
        name: "PascalCase",
        used: "JavaScript/TypeScript: classes, React components, types, interfaces",
        example: "UserService, AuthProvider, HttpError",
        note: "Starts with uppercase. Each new word starts with uppercase.",
      },
      {
        name: "snake_case",
        used: "Python: variables, functions, module names. Also: SQL columns, environment variables.",
        example: "get_user_by_id, is_authenticated, max_retries",
        note: "All lowercase. Words separated by underscores.",
      },
      {
        name: "SCREAMING_SNAKE_CASE",
        used: "Constants in most languages, environment variables",
        example: "MAX_RETRY_COUNT, DATABASE_URL, API_KEY",
        note: "All uppercase. Words separated by underscores.",
      },
      {
        name: "kebab-case",
        used: "URLs, CSS class names, file names (in many projects)",
        example: "user-profile, login-button, get-started.tsx",
        note: "All lowercase. Words separated by hyphens.",
      },
    ],
    namingPrinciples: [
      "Name things in English, even in private projects. You will thank yourself when you share the code.",
      "Use full words, not abbreviations: `getUserById` not `getUsrById`. `response` not `res` (unless it is a well-known abbreviation in the framework).",
      "Boolean variables and functions should read like a question: `isLoggedIn`, `hasPermission`, `canDelete`.",
      "Functions that return values should start with a verb: `getUser`, `fetchOrders`, `calculateTotal`.",
      "Avoid generic names: `data`, `info`, `thing`, `stuff`. Be specific: `userProfile`, `orderItems`, `errorMessage`.",
    ],

    glossaryTitle: "Technical Jargon Glossary",
    glossarySubtitle: "Glosario de jerga técnica",
    glossaryBody:
      "These are the terms you will hear in code reviews, architecture discussions, and Slack threads. They are not in standard English dictionaries. Spanish-speaking developers often encounter them without context.",
    glossaryTerms: [
      {
        term: "legacy",
        es: "código heredado / antiguo",
        example: "We cannot refactor that module: it is legacy code that three other services depend on.",
        note: "Often used to mean old code that is hard to change, not necessarily bad.",
      },
      {
        term: "edge case",
        es: "caso borde / caso extremo",
        example: "What happens if the user has no email address? That is an edge case we need to handle.",
        note: "An input or condition at the boundary of what the system is designed to handle.",
      },
      {
        term: "race condition",
        es: "condición de carrera",
        example: "If two requests hit this endpoint at the same time, you get a race condition and duplicate records.",
        note: "A bug that only occurs when two operations run in parallel and their order matters.",
      },
      {
        term: "footgun",
        es: "trampa / arma contra uno mismo",
        example: "Mutable default arguments in Python are a classic footgun.",
        note: "A feature of a language or tool that makes it easy to accidentally shoot yourself in the foot (cause a bug).",
      },
      {
        term: "idempotent",
        es: "idempotente",
        example: "Make sure the migration script is idempotent so we can run it multiple times without side effects.",
        note: "An operation you can perform multiple times and get the same result as doing it once.",
      },
      {
        term: "backfill",
        es: "rellenar / retroalimentar datos",
        example: "We need to backfill the `created_at` column for existing users.",
        note: "To fill in missing historical data, usually in a database migration or analytics pipeline.",
      },
      {
        term: "shim",
        es: "adaptador / capa de compatibilidad",
        example: "We added a shim so the old API clients still work after the endpoint change.",
        note: "A thin layer of code that makes one interface compatible with another.",
      },
      {
        term: "bikeshedding",
        es: "debatir trivialidades / perder el tiempo en lo irrelevante",
        example: "We spent an hour bikeshedding over the button color instead of reviewing the architecture.",
        note: "Spending disproportionate time on trivial decisions while ignoring important ones. From Parkinson's Law of Triviality.",
      },
      {
        term: "yak shaving",
        es: "hacer tareas previas interminables para llegar al objetivo real",
        example: "I started by adding a feature, ended up yak shaving: upgrading Node, fixing the build, updating types.",
        note: "A chain of prerequisite tasks you have to complete before you can do the original task.",
      },
      {
        term: "rubber duck debugging",
        es: "depurar explicando el problema en voz alta",
        example: "I explained the bug to a rubber duck and realized the problem myself before asking for help.",
        note: "The technique of explaining your code out loud to an inanimate object (traditionally a rubber duck) to find the bug.",
      },
      {
        term: "DRY",
        es: "No te repitas (Do Not Repeat Yourself)",
        example: "Extract that logic into a helper function. DRY principle.",
        note: "Every piece of knowledge should have a single, unambiguous representation in the system.",
      },
      {
        term: "YAGNI",
        es: "No lo vas a necesitar (You Are Not Gonna Need It)",
        example: "Do not build that abstraction yet. YAGNI: we will add it when we actually need it.",
        note: "Do not add functionality until it is necessary. Prevents over-engineering.",
      },
      {
        term: "KISS",
        es: "Mantenlo simple, estúpido (Keep It Simple, Stupid)",
        example: "This could be a simple if-else. KISS. Do not over-engineer it.",
        note: "Prefer the simplest solution that works. Complexity is a liability.",
      },
      {
        term: "tech debt",
        es: "deuda técnica",
        example: "We shipped fast but we took on tech debt. We need a sprint to pay it down.",
        note: "The implied cost of future rework caused by choosing a fast, easy solution now instead of a better approach that would take longer.",
      },
      {
        term: "greenfield",
        es: "proyecto nuevo / desde cero",
        example: "This is a greenfield project. We chose the stack ourselves with no legacy constraints.",
        note: "A project built from scratch with no existing codebase to work around.",
      },
      {
        term: "brownfield",
        es: "proyecto con código heredado / existente",
        example: "It is a brownfield project. Every change has to be backward compatible.",
        note: "A project built on top of existing code, with the constraints that come with it.",
      },
    ],

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Error messages have three parts: type, description, and location. Copy only the description when searching.",
      "API doc vocabulary (deprecated, nullable, throws, idempotent) is the same across all languages and frameworks.",
      "TODO means a task. FIXME means a known bug. HACK means ugly-but-working. NOTE means important context.",
      "English naming conventions (camelCase, snake_case, PascalCase) are mandatory in open-source projects.",
      "Technical jargon like 'yak shaving', 'footgun', and 'bikeshedding' is everywhere in developer communication.",
    ],

    seeAlsoTitle: "Related Articles",
    seeAlsoLinks: [
      { href: "/ingles-para-programadores", label: "English for Programmers: The Complete Guide to Working at International Companies" },
      { href: "/coding-acronyms", label: "Coding Acronyms: LGTM, WIP, AFK, PR, TBD and More" },
      { href: "/phrasal-verbs", label: "Phrasal Verbs for Developers" },
      { href: "/talking-about-code", label: "How to Talk About Code in English" },
      { href: "/expresiones-tecnicas-programacion-en-ingles", label: "20 Technical Expressions Developers Hear Every Day in English" },
      { href: "/code-review-comments", label: "Code Review Comments in English" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Vocabulario de inglés técnico para developers",
    title: "Inglés Técnico para Programadores: Mensajes de Error, Docs de APIs, Comentarios y Jerga",
    subtitle:
      "Una guía práctica de vocabulario para developers hispanohablantes que leen mensajes de error, documentación de APIs y comentarios de código en inglés todos los días.",

    introTitle: "El inglés que lees todos los días como developer",
    introSubtitle: "The English you read every day as a developer",
    introBody:
      "No estás leyendo una novela. Estás leyendo un stack trace, un README de GitHub, un comentario JSDoc o una referencia de la API de Stripe. Este tipo de inglés tiene sus propios patrones, su propio vocabulario y sus propias convenciones.\n\nEsta guía cubre el inglés técnico que vive dentro de tus herramientas: cómo leer y buscar mensajes de error, qué significan palabras como `deprecated`, `nullable` y `throws` en la documentación de APIs, qué señalan `TODO`, `FIXME` y `HACK` en los comentarios de código, por qué las convenciones de nombres en inglés importan para el trabajo en open source, y un glosario de 16 términos de jerga que encontrarás en cualquier equipo que trabaje en inglés.\n\nEsta no es una guía general de inglés. Complementa la guía de flujo de trabajo en /ingles-para-programadores, que cubre standups, reuniones, pull requests y entrevistas. Esta guía se enfoca en el vocabulario dentro del código.",

    tocTitle: "Qué hay en esta guía",
    toc: [
      { href: "#error-messages", label: "Mensajes de error: cómo leerlos y buscarlos" },
      { href: "#api-docs", label: "Vocabulario de documentación de APIs: deprecated, returns, throws, nullable" },
      { href: "#code-comments", label: "Convenciones de comentarios: TODO, FIXME, HACK, NOTE" },
      { href: "#naming", label: "Convenciones de nombres en inglés: por qué importan en open source" },
      { href: "#glossary", label: "Glosario de jerga técnica: 16 términos que todo developer necesita" },
    ],

    errorMessagesTitle: "Mensajes de Error: Cómo Leerlos y Buscarlos",
    errorMessagesSubtitle: "Error messages: how to read and search them",
    errorMessagesBody:
      "Los mensajes de error siguen un patrón. Una vez que reconoces el patrón, puedes extraer la información que necesitas en segundos, aunque no entiendas cada palabra.\n\nUn mensaje de error típico tiene tres partes: el tipo de error, una descripción legible y una ubicación (archivo, número de línea, columna). Aquí hay un ejemplo de Node.js:",
    errorMessagesExample: `TypeError: Cannot read properties of undefined (reading 'map')
    at UserList (/app/components/UserList.jsx:12:22)
    at renderWithHooks (/app/node_modules/react-dom/cjs/react-dom.development.js:14985:18)`,
    errorMessagesBreakdown: [
      {
        part: "TypeError",
        explanation: "El tipo de error. En JavaScript: TypeError, ReferenceError, SyntaxError, RangeError. Cada tipo te dice la categoría del problema.",
      },
      {
        part: "Cannot read properties of undefined (reading 'map')",
        explanation: "La descripción legible. Esto es lo que pegas en Google. Siempre copia la descripción, no el stack trace completo.",
      },
      {
        part: "at UserList (/app/components/UserList.jsx:12:22)",
        explanation: "La ubicación. Ruta del archivo, línea 12, columna 22. Aquí está tu código.",
      },
    ],
    errorMessagesTip:
      "Cuando buscas un error, pega solo el mensaje, no las rutas de archivos. Las rutas son específicas de tu proyecto y no devolverán resultados. El mensaje es lo que otros developers han visto antes.",
    pythonErrorExample: `Traceback (most recent call last):
  File "main.py", line 8, in <module>
    result = divide(10, 0)
  File "main.py", line 4, in divide
    return a / b
ZeroDivisionError: division by zero`,
    pythonErrorNote:
      "Python muestra un traceback, que es el call stack en orden inverso. Lee de abajo hacia arriba: la última línea es el error, y las líneas anteriores te muestran cómo llegó el código hasta allí.",
    errorMessagesSearchTips: [
      "Elimina las partes específicas de tu proyecto (nombres de archivos, nombres de variables).",
      'Agrega el lenguaje o framework: "Python ZeroDivisionError", "React TypeError cannot read properties".',
      "Agrega la versión de la librería si el error está en una dependencia.",
      'Si Google no devuelve nada, prueba Stack Overflow directamente con el mensaje de error exacto entre comillas.',
    ],

    apiDocsTitle: "Vocabulario de Documentación de APIs",
    apiDocsSubtitle: "API documentation vocabulary",
    apiDocsBody:
      "La documentación de APIs sigue convenciones. Una vez que conoces el vocabulario, puedes leer cualquier referencia de API, ya sea Stripe, GitHub, AWS o una librería que nunca hayas usado.",
    apiDocsTerms: [
      {
        term: "deprecated",
        meaning: "Esta funcionalidad todavía funciona pero se eliminará en una versión futura. No la uses en código nuevo.",
        example: "@deprecated Use `getUserById` instead. This method will be removed in v4.0.",
      },
      {
        term: "returns",
        meaning: "Lo que devuelve la función. Siempre seguido del tipo y una descripción.",
        example: "@returns {Promise<User>} The user object, or null if not found.",
      },
      {
        term: "throws",
        meaning: "Qué error lanza la función si algo sale mal. Importante para el manejo de errores.",
        example: "@throws {AuthError} If the token is expired or invalid.",
      },
      {
        term: "nullable",
        meaning: "El valor puede ser null. Debes verificar si es null antes de usarlo.",
        example: "user.avatarUrl: string | null: nullable. Check before rendering.",
      },
      {
        term: "optional",
        meaning: "El parámetro no tiene que ser proporcionado. Tiene un valor por defecto o puede ser undefined.",
        example: "function createUser(name: string, role?: string): role is optional.",
      },
      {
        term: "idempotent",
        meaning: "Llamar a este endpoint varias veces con el mismo input tiene el mismo efecto que llamarlo una vez. Seguro para reintentar.",
        example: "DELETE /users/:id is idempotent: deleting a user twice leaves the user deleted.",
      },
      {
        term: "paginated",
        meaning: "La respuesta devuelve un subconjunto de resultados. Usa cursor o parámetros de página para obtener el resto.",
        example: "GET /orders returns 20 results by default. Use ?page=2 to get the next 20.",
      },
      {
        term: "rate limited",
        meaning: "La API limita cuántas peticiones puedes hacer en una ventana de tiempo. Excederla devuelve un error 429.",
        example: "This endpoint is rate limited to 100 requests per minute per API key.",
      },
    ],
    apiDocsJSDocNote:
      "JSDoc es el formato más común para documentación de APIs en JavaScript/TypeScript. También verás OpenAPI (para APIs REST), rustdoc (Rust) y godoc (Go). El vocabulario anterior aplica a todos.",

    codeCommentsTitle: "Convenciones de Comentarios: TODO, FIXME, HACK, NOTE",
    codeCommentsSubtitle: "Code comment conventions: TODO, FIXME, HACK, NOTE",
    codeCommentsBody:
      "Estas etiquetas no son sintaxis oficial, son convenciones que usan todos los developers en todos los equipos. Tu editor las resalta. La búsqueda de GitHub puede encontrarlas. Comunican intención y urgencia.",
    codeCommentTags: [
      {
        tag: "TODO",
        meaning: "Algo que hay que hacer pero que no está hecho todavía. No es un bug. A menudo se deja durante un sprint cuando sabes que vas a volver.",
        example: "// TODO: add pagination once the dataset grows beyond 1000 records",
        urgency: "baja a media",
      },
      {
        tag: "FIXME",
        meaning: "Hay un bug conocido aquí. El código funciona por ahora pero fallará bajo ciertas condiciones. Mayor urgencia que TODO.",
        example: "// FIXME: this breaks if the user has no address: null check needed",
        urgency: "media a alta",
      },
      {
        tag: "HACK",
        meaning: "Funciona pero la implementación es fea, frágil o depende de algo que no debería. Un marcador de deuda técnica.",
        example: "// HACK: the API returns dates as strings in 'DD/MM/YYYY' format: parse manually until we migrate to ISO 8601",
        urgency: "variable",
      },
      {
        tag: "NOTE",
        meaning: "Contexto importante para quien lea este código. No es un bug, no es una tarea, solo algo que necesitas saber.",
        example: "// NOTE: this endpoint is called by the mobile app: do not change the response shape without coordinating with the mobile team",
        urgency: "informativo",
      },
      {
        tag: "XXX",
        meaning: "Advertencia más fuerte que FIXME. Peligroso, roto, o con probabilidad alta de causar bugs. Arréglalo antes de hacer deploy.",
        example: "// XXX: race condition here: two requests can create duplicate users",
        urgency: "alta",
      },
    ],
    codeCommentsTip:
      "Cuando dejas un TODO o FIXME, agrega tu nombre y la fecha si tu equipo no usa un tracker de tickets: `// TODO(alex, 2024-03): move this to a background job`. Esto ayuda a los developers futuros a entender si el comentario sigue siendo relevante.",

    namingTitle: "Convenciones de Nombres en Inglés",
    namingSubtitle: "Naming conventions in English",
    namingBody:
      "En open source y equipos internacionales, las convenciones de nombres en inglés no son opcionales. Una función llamada `obtenerUsuario` en un proyecto Python al que contribuye todo el mundo no va a ser aceptada. Esto es lo que necesitas saber.",
    namingConventions: [
      {
        name: "camelCase",
        used: "JavaScript/TypeScript: variables, funciones, métodos",
        example: "getUserById, isAuthenticated, maxRetries",
        note: "Empieza con minúscula. Cada nueva palabra empieza con mayúscula.",
      },
      {
        name: "PascalCase",
        used: "JavaScript/TypeScript: clases, componentes React, tipos, interfaces",
        example: "UserService, AuthProvider, HttpError",
        note: "Empieza con mayúscula. Cada nueva palabra empieza con mayúscula.",
      },
      {
        name: "snake_case",
        used: "Python: variables, funciones, nombres de módulos. También: columnas SQL, variables de entorno.",
        example: "get_user_by_id, is_authenticated, max_retries",
        note: "Todo en minúsculas. Palabras separadas por guiones bajos.",
      },
      {
        name: "SCREAMING_SNAKE_CASE",
        used: "Constantes en la mayoría de lenguajes, variables de entorno",
        example: "MAX_RETRY_COUNT, DATABASE_URL, API_KEY",
        note: "Todo en mayúsculas. Palabras separadas por guiones bajos.",
      },
      {
        name: "kebab-case",
        used: "URLs, nombres de clases CSS, nombres de archivos (en muchos proyectos)",
        example: "user-profile, login-button, get-started.tsx",
        note: "Todo en minúsculas. Palabras separadas por guiones.",
      },
    ],
    namingPrinciples: [
      "Nombra las cosas en inglés, incluso en proyectos privados. Te lo agradecerás cuando compartas el código.",
      "Usa palabras completas, no abreviaciones: `getUserById` no `getUsrById`. `response` no `res` (a menos que sea una abreviación bien conocida en el framework).",
      "Las variables y funciones booleanas deben leerse como una pregunta: `isLoggedIn`, `hasPermission`, `canDelete`.",
      "Las funciones que devuelven valores deben empezar con un verbo: `getUser`, `fetchOrders`, `calculateTotal`.",
      "Evita nombres genéricos: `data`, `info`, `thing`, `stuff`. Sé específico: `userProfile`, `orderItems`, `errorMessage`.",
    ],

    glossaryTitle: "Glosario de Jerga Técnica",
    glossarySubtitle: "Technical jargon glossary",
    glossaryBody:
      "Estos son los términos que escucharás en code reviews, discusiones de arquitectura y threads de Slack. No están en los diccionarios de inglés estándar. Los developers hispanohablantes a menudo los encuentran sin contexto.",
    glossaryTerms: [
      {
        term: "legacy",
        es: "código heredado / antiguo",
        example: "We cannot refactor that module: it is legacy code that three other services depend on.",
        note: "A menudo se usa para referirse a código antiguo que es difícil de cambiar, no necesariamente malo.",
      },
      {
        term: "edge case",
        es: "caso borde / caso extremo",
        example: "What happens if the user has no email address? That is an edge case we need to handle.",
        note: "Una entrada o condición en el límite de lo que el sistema está diseñado para manejar.",
      },
      {
        term: "race condition",
        es: "condición de carrera",
        example: "If two requests hit this endpoint at the same time, you get a race condition and duplicate records.",
        note: "Un bug que solo ocurre cuando dos operaciones se ejecutan en paralelo y su orden importa.",
      },
      {
        term: "footgun",
        es: "trampa / arma contra uno mismo",
        example: "Mutable default arguments in Python are a classic footgun.",
        note: "Una característica de un lenguaje o herramienta que facilita accidentalmente causarse problemas a uno mismo.",
      },
      {
        term: "idempotent",
        es: "idempotente",
        example: "Make sure the migration script is idempotent so we can run it multiple times without side effects.",
        note: "Una operación que puedes realizar múltiples veces y obtener el mismo resultado que si la hicieras una sola vez.",
      },
      {
        term: "backfill",
        es: "rellenar / retroalimentar datos",
        example: "We need to backfill the `created_at` column for existing users.",
        note: "Llenar datos históricos faltantes, generalmente en una migración de base de datos o pipeline de análisis.",
      },
      {
        term: "shim",
        es: "adaptador / capa de compatibilidad",
        example: "We added a shim so the old API clients still work after the endpoint change.",
        note: "Una capa delgada de código que hace que una interfaz sea compatible con otra.",
      },
      {
        term: "bikeshedding",
        es: "debatir trivialidades / perder el tiempo en lo irrelevante",
        example: "We spent an hour bikeshedding over the button color instead of reviewing the architecture.",
        note: "Dedicar tiempo desproporcionado a decisiones triviales mientras se ignoran las importantes. De la Ley de Trivialidad de Parkinson.",
      },
      {
        term: "yak shaving",
        es: "hacer tareas previas interminables para llegar al objetivo real",
        example: "I started by adding a feature, ended up yak shaving: upgrading Node, fixing the build, updating types.",
        note: "Una cadena de tareas previas que tienes que completar antes de poder hacer la tarea original.",
      },
      {
        term: "rubber duck debugging",
        es: "depurar explicando el problema en voz alta",
        example: "I explained the bug to a rubber duck and realized the problem myself before asking for help.",
        note: "La técnica de explicar tu código en voz alta a un objeto inanimado (tradicionalmente un pato de goma) para encontrar el bug.",
      },
      {
        term: "DRY",
        es: "No te repitas (Do Not Repeat Yourself)",
        example: "Extract that logic into a helper function. DRY principle.",
        note: "Cada pieza de conocimiento debe tener una representación única y sin ambigüedades en el sistema.",
      },
      {
        term: "YAGNI",
        es: "No lo vas a necesitar (You Are Not Gonna Need It)",
        example: "Do not build that abstraction yet. YAGNI: we will add it when we actually need it.",
        note: "No agregues funcionalidad hasta que sea necesaria. Previene el sobreingeniería.",
      },
      {
        term: "KISS",
        es: "Mantenlo simple, estúpido (Keep It Simple, Stupid)",
        example: "This could be a simple if-else. KISS. Do not over-engineer it.",
        note: "Prefiere la solución más simple que funcione. La complejidad es una responsabilidad.",
      },
      {
        term: "tech debt",
        es: "deuda técnica",
        example: "We shipped fast but we took on tech debt. We need a sprint to pay it down.",
        note: "El costo implícito del retrabajo futuro causado por elegir una solución rápida ahora en lugar de un enfoque mejor que tomaría más tiempo.",
      },
      {
        term: "greenfield",
        es: "proyecto nuevo / desde cero",
        example: "This is a greenfield project. We chose the stack ourselves with no legacy constraints.",
        note: "Un proyecto construido desde cero sin una base de código existente.",
      },
      {
        term: "brownfield",
        es: "proyecto con código heredado / existente",
        example: "It is a brownfield project. Every change has to be backward compatible.",
        note: "Un proyecto construido sobre código existente, con las restricciones que eso conlleva.",
      },
    ],

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Los mensajes de error tienen tres partes: tipo, descripción y ubicación. Copia solo la descripción cuando busques.",
      "El vocabulario de documentación de APIs (deprecated, nullable, throws, idempotent) es el mismo en todos los lenguajes y frameworks.",
      "TODO significa una tarea. FIXME significa un bug conocido. HACK significa feo-pero-funciona. NOTE significa contexto importante.",
      "Las convenciones de nombres en inglés (camelCase, snake_case, PascalCase) son obligatorias en proyectos open source.",
      "La jerga técnica como 'yak shaving', 'footgun' y 'bikeshedding' está en todas partes en la comunicación de developers.",
    ],

    seeAlsoTitle: "Artículos relacionados",
    seeAlsoLinks: [
      { href: "/ingles-para-programadores", label: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales" },
      { href: "/coding-acronyms", label: "Acrónimos de programación: LGTM, WIP, AFK, PR, TBD y más" },
      { href: "/phrasal-verbs", label: "Phrasal Verbs para Developers" },
      { href: "/talking-about-code", label: "Cómo hablar sobre código en inglés" },
      { href: "/expresiones-tecnicas-programacion-en-ingles", label: "20 Expresiones Técnicas en Inglés que los Programadores Escuchan Todos los Días" },
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés" },
    ],
  },
};

export default function InglesTecnicoProgramadoresContent() {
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

          {/* Error Messages */}
          <section id="error-messages" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.errorMessagesTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.errorMessagesSubtitle}</p>
            {C.errorMessagesBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}

            <pre className="font-mono text-sm bg-gray-950 text-green-400 rounded-xl px-5 py-4 overflow-x-auto mb-6 leading-relaxed">
              {C.errorMessagesExample}
            </pre>

            <div className="space-y-4 mb-8">
              {C.errorMessagesBreakdown.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-5">
                  <code className="text-sm font-mono font-semibold text-[rgb(255,55,1)] block mb-2">{item.part}</code>
                  <p className="text-gray-600 text-sm">{item.explanation}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-8">
              <p className="text-sm text-blue-800">{C.errorMessagesTip}</p>
            </div>

            <pre className="font-mono text-sm bg-gray-950 text-green-400 rounded-xl px-5 py-4 overflow-x-auto mb-4 leading-relaxed">
              {C.pythonErrorExample}
            </pre>
            <p className="text-gray-600 text-base mb-6">{C.pythonErrorNote}</p>

            <div className="border border-gray-100 rounded-2xl p-6">
              <h3 className="text-base font-semibold text-gray-800 mb-3">
                {lang === "en" ? "Tips for searching error messages" : "Consejos para buscar mensajes de error"}
              </h3>
              <ul className="space-y-3">
                {C.errorMessagesSearchTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 text-[rgb(255,55,1)] font-bold text-sm shrink-0">{i + 1}.</span>
                    <span className="text-gray-600 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* API Docs */}
          <section id="api-docs" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.apiDocsTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.apiDocsSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.apiDocsBody}</p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Term" : "Término"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "What it means" : "Qué significa"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Example from docs" : "Ejemplo de documentación"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.apiDocsTerms.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="px-4 py-3 font-mono font-semibold text-[rgb(255,55,1)] border border-gray-100 whitespace-nowrap">
                        {row.term}
                      </td>
                      <td className="px-4 py-3 text-gray-600 border border-gray-100">{row.meaning}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-700 border border-gray-100 whitespace-pre-wrap">
                        {row.example}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <p className="text-sm text-blue-800">{C.apiDocsJSDocNote}</p>
            </div>
          </section>

          {/* Code Comments */}
          <section id="code-comments" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.codeCommentsTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.codeCommentsSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.codeCommentsBody}</p>

            <div className="space-y-6 mb-8">
              {C.codeCommentTags.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <code className="font-mono font-bold text-[rgb(255,55,1)] text-base bg-orange-50 px-2 py-0.5 rounded">
                      {item.tag}
                    </code>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">
                      {lang === "en" ? "urgency:" : "urgencia:"} {item.urgency}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{item.meaning}</p>
                  <pre className="font-mono text-sm bg-gray-950 text-green-400 rounded-lg px-4 py-3 overflow-x-auto">
                    {item.example}
                  </pre>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <p className="text-sm text-blue-800">{C.codeCommentsTip}</p>
            </div>
          </section>

          {/* Naming Conventions */}
          <section id="naming" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.namingTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.namingSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.namingBody}</p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Convention" : "Convención"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Used in" : "Se usa en"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Examples" : "Ejemplos"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Note" : "Nota"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.namingConventions.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="px-4 py-3 font-mono font-semibold text-[rgb(255,55,1)] border border-gray-100 whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600 border border-gray-100 text-xs">{row.used}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-700 border border-gray-100">{row.example}</td>
                      <td className="px-4 py-3 text-gray-500 border border-gray-100 text-xs">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border border-gray-100 rounded-2xl p-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">
                {lang === "en" ? "Naming principles" : "Principios de nomenclatura"}
              </h3>
              <ul className="space-y-3">
                {C.namingPrinciples.map((principle, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                    <span className="text-gray-600 text-sm">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Glossary */}
          <section id="glossary" className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.glossaryTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.glossarySubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.glossaryBody}</p>

            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Term" : "Término"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Spanish" : "Español"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Example sentence" : "Oración de ejemplo"}
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                      {lang === "en" ? "Note" : "Nota"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {C.glossaryTerms.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="px-4 py-3 font-mono font-semibold text-[rgb(255,55,1)] border border-gray-100 whitespace-nowrap align-top">
                        {row.term}
                      </td>
                      <td className="px-4 py-3 text-gray-600 border border-gray-100 text-xs italic align-top">
                        {row.es}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-700 border border-gray-100 align-top">
                        {row.example}
                      </td>
                      <td className="px-4 py-3 text-gray-500 border border-gray-100 text-xs align-top">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
