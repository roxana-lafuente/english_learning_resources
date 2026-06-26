"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type VocabItem = {
  term: string;
  definition: string;
};

type QuestionSection = {
  question: string;
  lookingFor: string;
  exampleAnswer: string;
  vocab: VocabItem[];
};

type LangContent = {
  back: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  date: string;
  introBody: string[];
  sectionTitle: string;
  sectionSubtitle: string;
  labelLookingFor: string;
  labelExampleAnswer: string;
  labelVocab: string;
  labelTerm: string;
  labelDefinition: string;
  questions: QuestionSection[];
  sectionTipsTitle: string;
  sectionTipsSubtitle: string;
  tipsBody: string;
  tips: string[];
  relatedTitle: string;
  relatedLinks: { href: string; label: string; tag: string }[];
  keyTakeawaysTitle: string;
  keyTakeaways: string[];
};

export const content: { en: LangContent; es: LangContent } = {
  en: {
    back: "← Back",
    eyebrow: "Technical interview English",
    title:
      "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
    subtitle:
      "You know the concepts. The challenge is explaining them clearly, using the right vocabulary, and sounding confident while thinking out loud. This guide gives you the example answers and vocabulary you need.",
    date: "June 20, 2026",
    introBody: [
      "Technical interviews at international companies are conducted entirely in English. The challenge is not just knowing the answer. It is being able to explain it clearly, use the right vocabulary, and sound confident while thinking out loud.",
      "This article gives you 10 of the most common technical questions, with example answers and the vocabulary you need. For each question, you will see what the interviewer is really looking for, not just a definition.",
    ],
    sectionTitle: "10 Technical Interview Questions With Example Answers",
    sectionSubtitle: "10 preguntas de entrevistas técnicas con respuestas de ejemplo",
    labelLookingFor: "What they are really looking for",
    labelExampleAnswer: "Example answer",
    labelVocab: "Key vocabulary",
    labelTerm: "Term",
    labelDefinition: "Definition",
    questions: [
      {
        question: "What is a database index?",
        lookingFor:
          "They want to know you understand the tradeoff, not just the definition. Faster reads come at the cost of slower writes and more storage. Mention that.",
        exampleAnswer:
          "An index is a data structure that makes queries faster by letting the database jump directly to the relevant rows instead of scanning the whole table. The most common type is a B-tree index. The tradeoff is that indexes take up extra storage and slow down writes, because the index has to be updated every time a row changes. You want to index columns you frequently filter or join on, and avoid indexing every column. For high-cardinality columns used in WHERE clauses, a single-column index works well. When you filter on multiple columns together, a composite index can be more efficient.",
        vocab: [
          { term: "index", definition: "A data structure that speeds up lookups by avoiding a full table scan." },
          { term: "full table scan", definition: "When the database reads every row to find a match. Slow on large tables." },
          { term: "B-tree", definition: "The most common index structure. Keeps data sorted for fast range queries." },
          { term: "composite index", definition: "An index on two or more columns." },
          { term: "overhead", definition: "Extra cost in storage or performance caused by a feature." },
          { term: "tradeoff", definition: "A situation where gaining one thing costs something else." },
          { term: "query", definition: "A request for data from a database." },
          { term: "lookup", definition: "Finding a specific record in a dataset." },
        ],
      },
      {
        question: "You are building a new product. Would you choose a monolith or microservices?",
        lookingFor:
          "There is no universally correct answer. They want to see that you can reason about tradeoffs, not just recite buzzwords. Acknowledge context matters.",
        exampleAnswer:
          "It depends on where you are in the product lifecycle. For a new product with a small team, I would start with a monolith. It is simpler to deploy, easier to debug, and lets you move fast before you fully understand the domain. Premature decomposition into microservices adds operational complexity before you have the scale to justify it. That said, if the team is large and different parts of the system need to scale independently, microservices make sense. The key signals I would look for are: team size, deployment independence requirements, and whether different components have very different scaling needs. I have seen teams go microservices-first and spend most of their time managing infrastructure rather than building product.",
        vocab: [
          { term: "monolith", definition: "A single deployable unit containing all the application logic." },
          { term: "microservices", definition: "An architecture where the system is split into independent services that communicate over a network." },
          { term: "coupling", definition: "How dependent components are on each other. High coupling makes changes harder." },
          { term: "distributed system", definition: "A system where components run on different machines and communicate over a network." },
          { term: "operational complexity", definition: "The work needed to deploy, monitor, and maintain a system." },
          { term: "latency", definition: "The time it takes for a request to travel and get a response." },
          { term: "deployment", definition: "The process of releasing code to a running environment." },
          { term: "overhead", definition: "Extra cost introduced by a design decision or infrastructure layer." },
        ],
      },
      {
        question: "What can go wrong when caching?",
        lookingFor:
          "They want to hear that you have thought beyond 'caching equals faster.' Real-world caching has failure modes. Name at least three.",
        exampleAnswer:
          "A few things can go wrong. The most common is stale data: the cache holds an old value after the source has been updated, and users see incorrect information. Deciding when to invalidate the cache is notoriously hard because it depends on how frequently data changes and how much staleness you can tolerate. Another issue is a cache stampede, sometimes called a thundering herd: the cache expires and hundreds of requests hit the database simultaneously before it is repopulated. You can address this with locking or probabilistic early expiration. A third issue is cold start: when the cache is empty, for example after a restart, all requests fall through to the database until the cache warms up, which can spike your database load. Finally, there is consistency: in a distributed system with multiple cache nodes, keeping all of them in sync adds another layer of complexity.",
        vocab: [
          { term: "cache invalidation", definition: "The process of removing or updating a cached value when the source changes." },
          { term: "stale data", definition: "Data in the cache that no longer matches the source of truth." },
          { term: "cache stampede", definition: "When many requests hit the database at the same time because the cache expired. Also called thundering herd." },
          { term: "cold start", definition: "When the cache is empty and all requests must go to the database until it fills up." },
          { term: "TTL", definition: "Time to live. How long a cached value is kept before it expires." },
          { term: "eviction policy", definition: "The rule for deciding which cached items to remove when the cache is full." },
          { term: "cache miss", definition: "When a request cannot be served from the cache and must go to the source." },
          { term: "consistency", definition: "The property that all parts of a system see the same data at the same time." },
        ],
      },
      {
        question: "Two users click Buy at the same time. How do you handle it?",
        lookingFor:
          "They want to see you understand race conditions at the database level, not just in application code. Mention transactions and a locking strategy.",
        exampleAnswer:
          "This is a classic race condition. Both users read the available quantity as 1, both decide they can proceed, and both write a purchase, leaving the quantity at -1. There are two common solutions. The first is optimistic locking: you add a version field to the inventory row. When you update, you check that the version has not changed since you read it. If it has, the transaction fails and you retry. This works well when conflicts are rare. The second is pessimistic locking: you lock the row with SELECT FOR UPDATE when you read it, so no other transaction can read or write it until you commit. This is safer but blocks concurrent users. Both approaches wrap the operation in a database transaction to make it atomic. I would lean toward optimistic locking for most e-commerce use cases because conflicts are infrequent.",
        vocab: [
          { term: "race condition", definition: "A bug where two operations interfere because they happen at the same time." },
          { term: "concurrency", definition: "Multiple operations happening at the same time." },
          { term: "optimistic locking", definition: "A strategy that assumes conflicts are rare and checks for them only at commit time." },
          { term: "pessimistic locking", definition: "A strategy that prevents conflicts by locking a resource as soon as it is read." },
          { term: "transaction", definition: "A database operation that is treated as a single unit: all or nothing." },
          { term: "atomic operation", definition: "An operation that completes fully or not at all, with no partial state visible." },
          { term: "isolation level", definition: "A setting that controls how much transactions are isolated from each other." },
          { term: "idempotency", definition: "The property where performing an operation multiple times gives the same result as doing it once." },
        ],
      },
      {
        question: "A service handles 100 requests per day. Now it needs to handle 1 million. What changes?",
        lookingFor:
          "They want to see you think systematically about scaling. Horizontal vs vertical. Where the bottlenecks are. What you would tackle first.",
        exampleAnswer:
          "The first thing I would do is identify the bottleneck, because the right answer depends on where the pressure is. For the application tier, the first step is making it stateless so you can run multiple instances behind a load balancer. At 1 million requests per day, horizontal scaling with a few app servers should handle the compute. The bigger risk is usually the database. I would look at adding a caching layer in front of it to absorb read traffic, adding read replicas for read-heavy queries, and reviewing connection pooling settings. If there are long-running operations like email sending or report generation, I would move those to an async queue so they do not block the request-response cycle. At this scale you also want to review your indexes and make sure you are not doing full table scans. Vertical scaling, adding more CPU or RAM to a single server, is often a quick fix but hits a ceiling. Horizontal scaling is the more sustainable path.",
        vocab: [
          { term: "horizontal scaling", definition: "Adding more servers or instances to handle more load." },
          { term: "vertical scaling", definition: "Adding more resources (CPU, RAM) to a single server." },
          { term: "load balancer", definition: "A component that distributes incoming requests across multiple servers." },
          { term: "stateless", definition: "An application that does not store session data on the server, making it easy to scale horizontally." },
          { term: "bottleneck", definition: "The component that limits the overall throughput of the system." },
          { term: "connection pool", definition: "A set of reusable database connections that avoids the overhead of opening a new connection for every request." },
          { term: "throughput", definition: "The number of requests a system can process per unit of time." },
          { term: "queue", definition: "A component that holds tasks to be processed asynchronously." },
        ],
      },
      {
        question: "What should be unit tested vs integration tested vs end-to-end tested?",
        lookingFor:
          "They want to see you understand the testing pyramid and can make pragmatic decisions, not just recite the names of the three levels.",
        exampleAnswer:
          "I think of it as a pyramid. Unit tests are at the bottom: fast, isolated, and there should be a lot of them. They test individual functions or classes with all dependencies mocked or stubbed. I use them for business logic that has clear inputs and outputs. Integration tests sit in the middle: they test how components interact, like a service hitting a real database or calling a real external API. They are slower and there are fewer of them, but they catch bugs that unit tests miss because they test real boundaries. End-to-end tests are at the top: they simulate a real user in a real browser, going through a complete flow. They are the most expensive to write and the most likely to be flaky, so I keep them for the critical paths only, like checkout or login. The key principle is to test at the lowest level that gives you confidence.",
        vocab: [
          { term: "unit test", definition: "A test that covers a single function or class in isolation." },
          { term: "integration test", definition: "A test that covers how two or more components interact." },
          { term: "end-to-end test (e2e)", definition: "A test that simulates a real user going through a complete flow in the browser." },
          { term: "test pyramid", definition: "The principle that you should have many unit tests, fewer integration tests, and even fewer e2e tests." },
          { term: "mock", definition: "A fake object that replaces a dependency in a test." },
          { term: "stub", definition: "A simplified version of a dependency that returns a fixed response." },
          { term: "flaky test", definition: "A test that sometimes passes and sometimes fails without code changes." },
          { term: "regression", definition: "A bug that reappears after being fixed, or a new bug introduced by a change." },
        ],
      },
      {
        question: "How would you design a URL shortener?",
        lookingFor:
          "They want to see structured thinking. Ask clarifying questions first. Identify the data model, then the API, then scaling. A perfect answer matters less than a clear process.",
        exampleAnswer:
          "Before I design anything, I would ask a few clarifying questions. Is this for public use or internal? How many URLs per day? Do we need analytics? For a public service handling millions of URLs, here is how I would approach it. The core data model is simple: a table with the original URL and a short code, with the short code as the primary key. To generate the short code, I can either use a hash of the URL or generate a random ID. For the API: POST a long URL, get back a short URL. GET the short URL, redirect to the original. For scaling: the redirect path is read-heavy, so a cache in front of the database is critical. The database write happens once, but the read can happen millions of times. I would cache the mapping in something like Redis with a long TTL since URLs rarely change. For storage, even a billion URLs would fit in a few hundred gigabytes. The main scaling challenge is handling the redirect traffic at low latency.",
        vocab: [
          { term: "data model", definition: "The structure of the data: tables, fields, and relationships." },
          { term: "schema", definition: "The formal definition of a database structure." },
          { term: "read-heavy", definition: "A system where reads far outnumber writes." },
          { term: "write-heavy", definition: "A system where writes are the dominant operation." },
          { term: "CDN", definition: "Content Delivery Network. A network of servers that serves content from locations close to users." },
          { term: "throughput", definition: "The number of operations a system can handle per unit of time." },
          { term: "API design", definition: "The process of defining the endpoints, request formats, and responses of an API." },
          { term: "requirements", definition: "The specifications that define what a system must do." },
        ],
      },
      {
        question: "Tell me about a difficult bug you solved.",
        lookingFor:
          "They care about your debugging process and how you communicate under pressure. Use the STAR method. Emphasize the investigation, not just the fix.",
        exampleAnswer:
          "In my previous role, we had an intermittent bug where certain users were seeing duplicate records in their transaction history. It only happened in production and we could not reproduce it in staging. I started by adding more detailed logging around the write path to capture the exact timing of operations. After a few days, I noticed the duplicates always had timestamps within a few milliseconds of each other, which pointed to a race condition. I traced it to a retry mechanism in our payment service that was re-sending a request when it did not receive a response in time, but the original request had actually succeeded. The fix was to make the endpoint idempotent by adding a unique request ID and checking for it before processing. I also added a postmortem doc so the team understood why idempotency matters for payment operations.",
        vocab: [
          { term: "reproduce", definition: "To make a bug happen again so you can study it." },
          { term: "root cause", definition: "The underlying reason a bug occurred, not just the symptom." },
          { term: "stack trace", definition: "A list of function calls that shows where an error occurred." },
          { term: "log", definition: "A record of events that happened in a system, used for debugging." },
          { term: "race condition", definition: "A bug caused by two operations happening at the same time in an unexpected order." },
          { term: "edge case", definition: "An unusual input or situation that reveals a bug." },
          { term: "hotfix", definition: "A fix deployed urgently to address a critical bug in production." },
          { term: "postmortem", definition: "A document written after an incident to analyze what happened and how to prevent it." },
        ],
      },
      {
        question: "How would you approach a bug that is hard to reproduce?",
        lookingFor:
          "They want to see methodical thinking under uncertainty. No interviewer expects you to have a magic solution. They want to see a process.",
        exampleAnswer:
          "My first step is always to add more observability: logging, metrics, or traces around the area where the bug seems to be happening. If I cannot reproduce it locally, I try to understand when it occurs. Is it time-based? Load-based? Specific to certain users or data? That pattern usually narrows down the cause. I then try to reproduce it in a staging environment with conditions that match production as closely as possible. If the bug started appearing after a recent change, I would look at the git history and narrow down which commit introduced it. For truly intermittent bugs, I look for anything that introduces non-determinism: concurrent operations, network timeouts, environment-specific configuration. The goal is to form a hypothesis and then design an experiment to confirm or rule it out.",
        vocab: [
          { term: "intermittent", definition: "Happening only sometimes, not consistently. Used to describe bugs that are hard to reproduce." },
          { term: "flaky", definition: "Informally: unreliable. Used for tests or bugs that occur unpredictably." },
          { term: "telemetry", definition: "Data collected from a running system: logs, metrics, traces." },
          { term: "hypothesis", definition: "A proposed explanation for why a bug is occurring." },
          { term: "isolate", definition: "To separate a component or variable to test it independently." },
          { term: "narrow down", definition: "To reduce the number of possible causes by eliminating options." },
          { term: "environment-specific", definition: "A bug or behavior that only appears in a specific environment (e.g. production but not staging)." },
          { term: "reproduce", definition: "To make a bug happen again under controlled conditions." },
        ],
      },
      {
        question: "Explain the difference between mutable and immutable in Python.",
        lookingFor:
          "They want to see you understand references vs values, and the practical implications. Bonus points for mentioning the mutable default argument gotcha.",
        exampleAnswer:
          "A mutable object can be changed after it is created. A list is mutable: you can append, remove, or change elements in place. An immutable object cannot be changed. A string or a tuple is immutable: any operation that looks like it modifies a string actually creates a new one. The practical implication is that when you pass a mutable object to a function, the function can change the original, which can cause side effects that are hard to track. The most common gotcha is using a mutable object as a default argument in a function definition. For example, defining a function with a default argument of an empty list: def add_item(item, lst=[]) means that lst is created once when the function is defined and reused across calls. If you call add_item twice, the second call sees the list from the first call. The fix is to use None as the default and create the list inside the function.",
        vocab: [
          { term: "mutable", definition: "Can be changed after creation. Examples: list, dict, set." },
          { term: "immutable", definition: "Cannot be changed after creation. Examples: str, int, tuple." },
          { term: "reference", definition: "A pointer to an object in memory. Assigning a mutable object to a variable gives you a reference, not a copy." },
          { term: "in-place", definition: "Modifying an object directly without creating a new one." },
          { term: "side effect", definition: "A change to state outside the scope of a function, caused by the function." },
          { term: "default argument", definition: "A value assigned to a function parameter if no argument is passed by the caller." },
          { term: "tuple", definition: "An immutable ordered sequence in Python. Similar to a list but cannot be changed." },
          { term: "dictionary", definition: "A mutable mapping of keys to values in Python." },
        ],
      },
    ],
    sectionTipsTitle: "How to Structure Your Answer When You Are Not Sure",
    sectionTipsSubtitle: "Cómo estructurar tu respuesta cuando no estás seguro",
    tipsBody:
      "You will not always know the perfect answer. Here is how to sound confident and structured even when you are thinking out loud:",
    tips: [
      "Start by restating what you understand: 'So what you are asking is...'",
      "State what you do know before addressing what you are less sure of.",
      "Think through tradeoffs out loud: 'The advantage of X is... but the downside is...'",
      "If you do not know something, say so directly and offer what you do know: 'I have not worked with X in depth, but based on what I know about Y, I would expect...'",
      "Close your answer clearly: 'Does that answer your question? I am happy to go deeper on any part.'",
    ],
    relatedTitle: "Related Articles",
    relatedLinks: [
      {
        href: "/behavioral-interview-questions",
        label: "Behavioral Interview Questions: How to Answer Them in English",
        tag: "Guide",
      },
      {
        href: "/coding-interviews",
        label: "Coding Interview Questions Every Developer Should Know",
        tag: "Guide",
      },
      {
        href: "/ingles-para-programadores",
        label: "English for Programmers: The Complete Guide",
        tag: "Guide",
      },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Technical interviews at international companies are conducted entirely in English: the challenge is not just knowing the answer but explaining it clearly.",
      "What to say when you do not know the answer: 'I have not worked with X directly, but my understanding is...' is better than silence.",
      "Interviewers evaluate how you reason and communicate, not just whether you know a definition: think out loud.",
      "Use specific vocabulary like 'time complexity', 'trade-off', 'scalability', and 'single responsibility' to signal engineering maturity.",
      "Prepare 2-3 strong examples from your own experience to answer system design and behavioral variants of any technical question.",
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés para entrevistas técnicas",
    title:
      "10 Preguntas de Entrevistas Técnicas que Todo Developer Debe Saber Responder en Inglés",
    subtitle:
      "Ya sabes los conceptos. El desafío es explicarlos con claridad, usar el vocabulario correcto y sonar seguro mientras piensas en voz alta. Esta guía te da las respuestas de ejemplo y el vocabulario que necesitas.",
    date: "20 de junio de 2026",
    introBody: [
      "Las entrevistas técnicas en empresas internacionales se hacen completamente en inglés. El desafío no es solo saber la respuesta. Es poder explicarla con claridad, usar el vocabulario correcto y sonar seguro mientras piensas en voz alta.",
      "Este artículo te da 10 de las preguntas técnicas más comunes, con respuestas de ejemplo y el vocabulario que necesitas. Para cada pregunta, verás qué busca realmente el entrevistador, no solo una definición.",
    ],
    sectionTitle: "10 Technical Interview Questions With Example Answers",
    sectionSubtitle: "10 preguntas de entrevistas técnicas con respuestas de ejemplo",
    labelLookingFor: "Qué buscan realmente",
    labelExampleAnswer: "Respuesta de ejemplo",
    labelVocab: "Vocabulario clave",
    labelTerm: "Término",
    labelDefinition: "Definición",
    questions: [
      {
        question: "What is a database index?",
        lookingFor:
          "Quieren saber que entiendes el tradeoff, no solo la definición. Las lecturas más rápidas tienen un coste: escrituras más lentas y más almacenamiento. Menciona eso.",
        exampleAnswer:
          "An index is a data structure that makes queries faster by letting the database jump directly to the relevant rows instead of scanning the whole table. The most common type is a B-tree index. The tradeoff is that indexes take up extra storage and slow down writes, because the index has to be updated every time a row changes. You want to index columns you frequently filter or join on, and avoid indexing every column. For high-cardinality columns used in WHERE clauses, a single-column index works well. When you filter on multiple columns together, a composite index can be more efficient.",
        vocab: [
          { term: "index", definition: "A data structure that speeds up lookups by avoiding a full table scan." },
          { term: "full table scan", definition: "When the database reads every row to find a match. Slow on large tables." },
          { term: "B-tree", definition: "The most common index structure. Keeps data sorted for fast range queries." },
          { term: "composite index", definition: "An index on two or more columns." },
          { term: "overhead", definition: "Extra cost in storage or performance caused by a feature." },
          { term: "tradeoff", definition: "A situation where gaining one thing costs something else." },
          { term: "query", definition: "A request for data from a database." },
          { term: "lookup", definition: "Finding a specific record in a dataset." },
        ],
      },
      {
        question: "You are building a new product. Would you choose a monolith or microservices?",
        lookingFor:
          "No hay una respuesta universalmente correcta. Quieren ver que puedes razonar sobre tradeoffs, no solo recitar buzzwords. Reconoce que el contexto importa.",
        exampleAnswer:
          "It depends on where you are in the product lifecycle. For a new product with a small team, I would start with a monolith. It is simpler to deploy, easier to debug, and lets you move fast before you fully understand the domain. Premature decomposition into microservices adds operational complexity before you have the scale to justify it. That said, if the team is large and different parts of the system need to scale independently, microservices make sense. The key signals I would look for are: team size, deployment independence requirements, and whether different components have very different scaling needs. I have seen teams go microservices-first and spend most of their time managing infrastructure rather than building product.",
        vocab: [
          { term: "monolith", definition: "A single deployable unit containing all the application logic." },
          { term: "microservices", definition: "An architecture where the system is split into independent services that communicate over a network." },
          { term: "coupling", definition: "How dependent components are on each other. High coupling makes changes harder." },
          { term: "distributed system", definition: "A system where components run on different machines and communicate over a network." },
          { term: "operational complexity", definition: "The work needed to deploy, monitor, and maintain a system." },
          { term: "latency", definition: "The time it takes for a request to travel and get a response." },
          { term: "deployment", definition: "The process of releasing code to a running environment." },
          { term: "overhead", definition: "Extra cost introduced by a design decision or infrastructure layer." },
        ],
      },
      {
        question: "What can go wrong when caching?",
        lookingFor:
          "Quieren escuchar que has pensado más allá de 'caché igual a más rápido'. La caché en el mundo real tiene modos de fallo. Nombra al menos tres.",
        exampleAnswer:
          "A few things can go wrong. The most common is stale data: the cache holds an old value after the source has been updated, and users see incorrect information. Deciding when to invalidate the cache is notoriously hard because it depends on how frequently data changes and how much staleness you can tolerate. Another issue is a cache stampede, sometimes called a thundering herd: the cache expires and hundreds of requests hit the database simultaneously before it is repopulated. You can address this with locking or probabilistic early expiration. A third issue is cold start: when the cache is empty, for example after a restart, all requests fall through to the database until the cache warms up, which can spike your database load. Finally, there is consistency: in a distributed system with multiple cache nodes, keeping all of them in sync adds another layer of complexity.",
        vocab: [
          { term: "cache invalidation", definition: "The process of removing or updating a cached value when the source changes." },
          { term: "stale data", definition: "Data in the cache that no longer matches the source of truth." },
          { term: "cache stampede", definition: "When many requests hit the database at the same time because the cache expired. Also called thundering herd." },
          { term: "cold start", definition: "When the cache is empty and all requests must go to the database until it fills up." },
          { term: "TTL", definition: "Time to live. How long a cached value is kept before it expires." },
          { term: "eviction policy", definition: "The rule for deciding which cached items to remove when the cache is full." },
          { term: "cache miss", definition: "When a request cannot be served from the cache and must go to the source." },
          { term: "consistency", definition: "The property that all parts of a system see the same data at the same time." },
        ],
      },
      {
        question: "Two users click Buy at the same time. How do you handle it?",
        lookingFor:
          "Quieren ver que entiendes las race conditions a nivel de base de datos, no solo en el código de la aplicación. Menciona transacciones y una estrategia de bloqueo.",
        exampleAnswer:
          "This is a classic race condition. Both users read the available quantity as 1, both decide they can proceed, and both write a purchase, leaving the quantity at -1. There are two common solutions. The first is optimistic locking: you add a version field to the inventory row. When you update, you check that the version has not changed since you read it. If it has, the transaction fails and you retry. This works well when conflicts are rare. The second is pessimistic locking: you lock the row with SELECT FOR UPDATE when you read it, so no other transaction can read or write it until you commit. This is safer but blocks concurrent users. Both approaches wrap the operation in a database transaction to make it atomic. I would lean toward optimistic locking for most e-commerce use cases because conflicts are infrequent.",
        vocab: [
          { term: "race condition", definition: "A bug where two operations interfere because they happen at the same time." },
          { term: "concurrency", definition: "Multiple operations happening at the same time." },
          { term: "optimistic locking", definition: "A strategy that assumes conflicts are rare and checks for them only at commit time." },
          { term: "pessimistic locking", definition: "A strategy that prevents conflicts by locking a resource as soon as it is read." },
          { term: "transaction", definition: "A database operation that is treated as a single unit: all or nothing." },
          { term: "atomic operation", definition: "An operation that completes fully or not at all, with no partial state visible." },
          { term: "isolation level", definition: "A setting that controls how much transactions are isolated from each other." },
          { term: "idempotency", definition: "The property where performing an operation multiple times gives the same result as doing it once." },
        ],
      },
      {
        question: "A service handles 100 requests per day. Now it needs to handle 1 million. What changes?",
        lookingFor:
          "Quieren ver que piensas de forma sistemática sobre el escalado. Horizontal vs vertical. Dónde están los cuellos de botella. Qué abordarías primero.",
        exampleAnswer:
          "The first thing I would do is identify the bottleneck, because the right answer depends on where the pressure is. For the application tier, the first step is making it stateless so you can run multiple instances behind a load balancer. At 1 million requests per day, horizontal scaling with a few app servers should handle the compute. The bigger risk is usually the database. I would look at adding a caching layer in front of it to absorb read traffic, adding read replicas for read-heavy queries, and reviewing connection pooling settings. If there are long-running operations like email sending or report generation, I would move those to an async queue so they do not block the request-response cycle. At this scale you also want to review your indexes and make sure you are not doing full table scans. Vertical scaling, adding more CPU or RAM to a single server, is often a quick fix but hits a ceiling. Horizontal scaling is the more sustainable path.",
        vocab: [
          { term: "horizontal scaling", definition: "Adding more servers or instances to handle more load." },
          { term: "vertical scaling", definition: "Adding more resources (CPU, RAM) to a single server." },
          { term: "load balancer", definition: "A component that distributes incoming requests across multiple servers." },
          { term: "stateless", definition: "An application that does not store session data on the server, making it easy to scale horizontally." },
          { term: "bottleneck", definition: "The component that limits the overall throughput of the system." },
          { term: "connection pool", definition: "A set of reusable database connections that avoids the overhead of opening a new connection for every request." },
          { term: "throughput", definition: "The number of requests a system can process per unit of time." },
          { term: "queue", definition: "A component that holds tasks to be processed asynchronously." },
        ],
      },
      {
        question: "What should be unit tested vs integration tested vs end-to-end tested?",
        lookingFor:
          "Quieren ver que entiendes la pirámide de testing y puedes tomar decisiones pragmáticas, no solo recitar los nombres de los tres niveles.",
        exampleAnswer:
          "I think of it as a pyramid. Unit tests are at the bottom: fast, isolated, and there should be a lot of them. They test individual functions or classes with all dependencies mocked or stubbed. I use them for business logic that has clear inputs and outputs. Integration tests sit in the middle: they test how components interact, like a service hitting a real database or calling a real external API. They are slower and there are fewer of them, but they catch bugs that unit tests miss because they test real boundaries. End-to-end tests are at the top: they simulate a real user in a real browser, going through a complete flow. They are the most expensive to write and the most likely to be flaky, so I keep them for the critical paths only, like checkout or login. The key principle is to test at the lowest level that gives you confidence.",
        vocab: [
          { term: "unit test", definition: "A test that covers a single function or class in isolation." },
          { term: "integration test", definition: "A test that covers how two or more components interact." },
          { term: "end-to-end test (e2e)", definition: "A test that simulates a real user going through a complete flow in the browser." },
          { term: "test pyramid", definition: "The principle that you should have many unit tests, fewer integration tests, and even fewer e2e tests." },
          { term: "mock", definition: "A fake object that replaces a dependency in a test." },
          { term: "stub", definition: "A simplified version of a dependency that returns a fixed response." },
          { term: "flaky test", definition: "A test that sometimes passes and sometimes fails without code changes." },
          { term: "regression", definition: "A bug that reappears after being fixed, or a new bug introduced by a change." },
        ],
      },
      {
        question: "How would you design a URL shortener?",
        lookingFor:
          "Quieren ver pensamiento estructurado. Primero haz preguntas de aclaración. Identifica el modelo de datos, luego la API, luego el escalado. Un proceso claro importa más que una respuesta perfecta.",
        exampleAnswer:
          "Before I design anything, I would ask a few clarifying questions. Is this for public use or internal? How many URLs per day? Do we need analytics? For a public service handling millions of URLs, here is how I would approach it. The core data model is simple: a table with the original URL and a short code, with the short code as the primary key. To generate the short code, I can either use a hash of the URL or generate a random ID. For the API: POST a long URL, get back a short URL. GET the short URL, redirect to the original. For scaling: the redirect path is read-heavy, so a cache in front of the database is critical. The database write happens once, but the read can happen millions of times. I would cache the mapping in something like Redis with a long TTL since URLs rarely change. For storage, even a billion URLs would fit in a few hundred gigabytes. The main scaling challenge is handling the redirect traffic at low latency.",
        vocab: [
          { term: "data model", definition: "The structure of the data: tables, fields, and relationships." },
          { term: "schema", definition: "The formal definition of a database structure." },
          { term: "read-heavy", definition: "A system where reads far outnumber writes." },
          { term: "write-heavy", definition: "A system where writes are the dominant operation." },
          { term: "CDN", definition: "Content Delivery Network. A network of servers that serves content from locations close to users." },
          { term: "throughput", definition: "The number of operations a system can handle per unit of time." },
          { term: "API design", definition: "The process of defining the endpoints, request formats, and responses of an API." },
          { term: "requirements", definition: "The specifications that define what a system must do." },
        ],
      },
      {
        question: "Tell me about a difficult bug you solved.",
        lookingFor:
          "Les importa tu proceso de depuración y cómo te comunicas bajo presión. Usa el método STAR. Enfatiza la investigación, no solo la solución.",
        exampleAnswer:
          "In my previous role, we had an intermittent bug where certain users were seeing duplicate records in their transaction history. It only happened in production and we could not reproduce it in staging. I started by adding more detailed logging around the write path to capture the exact timing of operations. After a few days, I noticed the duplicates always had timestamps within a few milliseconds of each other, which pointed to a race condition. I traced it to a retry mechanism in our payment service that was re-sending a request when it did not receive a response in time, but the original request had actually succeeded. The fix was to make the endpoint idempotent by adding a unique request ID and checking for it before processing. I also added a postmortem doc so the team understood why idempotency matters for payment operations.",
        vocab: [
          { term: "reproduce", definition: "To make a bug happen again so you can study it." },
          { term: "root cause", definition: "The underlying reason a bug occurred, not just the symptom." },
          { term: "stack trace", definition: "A list of function calls that shows where an error occurred." },
          { term: "log", definition: "A record of events that happened in a system, used for debugging." },
          { term: "race condition", definition: "A bug caused by two operations happening at the same time in an unexpected order." },
          { term: "edge case", definition: "An unusual input or situation that reveals a bug." },
          { term: "hotfix", definition: "A fix deployed urgently to address a critical bug in production." },
          { term: "postmortem", definition: "A document written after an incident to analyze what happened and how to prevent it." },
        ],
      },
      {
        question: "How would you approach a bug that is hard to reproduce?",
        lookingFor:
          "Quieren ver pensamiento metódico ante la incertidumbre. Ningún entrevistador espera una solución mágica. Quieren ver un proceso.",
        exampleAnswer:
          "My first step is always to add more observability: logging, metrics, or traces around the area where the bug seems to be happening. If I cannot reproduce it locally, I try to understand when it occurs. Is it time-based? Load-based? Specific to certain users or data? That pattern usually narrows down the cause. I then try to reproduce it in a staging environment with conditions that match production as closely as possible. If the bug started appearing after a recent change, I would look at the git history and narrow down which commit introduced it. For truly intermittent bugs, I look for anything that introduces non-determinism: concurrent operations, network timeouts, environment-specific configuration. The goal is to form a hypothesis and then design an experiment to confirm or rule it out.",
        vocab: [
          { term: "intermittent", definition: "Happening only sometimes, not consistently. Used to describe bugs that are hard to reproduce." },
          { term: "flaky", definition: "Informally: unreliable. Used for tests or bugs that occur unpredictably." },
          { term: "telemetry", definition: "Data collected from a running system: logs, metrics, traces." },
          { term: "hypothesis", definition: "A proposed explanation for why a bug is occurring." },
          { term: "isolate", definition: "To separate a component or variable to test it independently." },
          { term: "narrow down", definition: "To reduce the number of possible causes by eliminating options." },
          { term: "environment-specific", definition: "A bug or behavior that only appears in a specific environment (e.g. production but not staging)." },
          { term: "reproduce", definition: "To make a bug happen again under controlled conditions." },
        ],
      },
      {
        question: "Explain the difference between mutable and immutable in Python.",
        lookingFor:
          "Quieren ver que entiendes referencias vs valores y las implicaciones prácticas. Puntos extra por mencionar el error típico de los argumentos por defecto mutables.",
        exampleAnswer:
          "A mutable object can be changed after it is created. A list is mutable: you can append, remove, or change elements in place. An immutable object cannot be changed. A string or a tuple is immutable: any operation that looks like it modifies a string actually creates a new one. The practical implication is that when you pass a mutable object to a function, the function can change the original, which can cause side effects that are hard to track. The most common gotcha is using a mutable object as a default argument in a function definition. For example, defining a function with a default argument of an empty list: def add_item(item, lst=[]) means that lst is created once when the function is defined and reused across calls. If you call add_item twice, the second call sees the list from the first call. The fix is to use None as the default and create the list inside the function.",
        vocab: [
          { term: "mutable", definition: "Can be changed after creation. Examples: list, dict, set." },
          { term: "immutable", definition: "Cannot be changed after creation. Examples: str, int, tuple." },
          { term: "reference", definition: "A pointer to an object in memory. Assigning a mutable object to a variable gives you a reference, not a copy." },
          { term: "in-place", definition: "Modifying an object directly without creating a new one." },
          { term: "side effect", definition: "A change to state outside the scope of a function, caused by the function." },
          { term: "default argument", definition: "A value assigned to a function parameter if no argument is passed by the caller." },
          { term: "tuple", definition: "An immutable ordered sequence in Python. Similar to a list but cannot be changed." },
          { term: "dictionary", definition: "A mutable mapping of keys to values in Python." },
        ],
      },
    ],
    sectionTipsTitle: "How to Structure Your Answer When You Are Not Sure",
    sectionTipsSubtitle: "Cómo estructurar tu respuesta cuando no estás seguro",
    tipsBody:
      "No siempre vas a conocer la respuesta perfecta. Así es como puedes sonar seguro y estructurado incluso cuando estás pensando en voz alta:",
    tips: [
      "Empieza reformulando lo que entiendes: 'So what you are asking is...'",
      "Di lo que sí sabes antes de abordar lo que no estás seguro.",
      "Razona los tradeoffs en voz alta: 'The advantage of X is... but the downside is...'",
      "Si no sabes algo, dilo directamente y ofrece lo que sí sabes: 'I have not worked with X in depth, but based on what I know about Y, I would expect...'",
      "Cierra tu respuesta con claridad: 'Does that answer your question? I am happy to go deeper on any part.'",
    ],
    relatedTitle: "Artículos relacionados",
    relatedLinks: [
      {
        href: "/behavioral-interview-questions",
        label: "Preguntas de comportamiento en entrevistas: cómo responderlas en inglés",
        tag: "Guía",
      },
      {
        href: "/coding-interviews",
        label: "Preguntas de entrevistas técnicas que todo developer debería conocer",
        tag: "Guía",
      },
      {
        href: "/ingles-para-programadores",
        label: "Inglés para Programadores: La Guía Completa",
        tag: "Guía",
      },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Las entrevistas técnicas en empresas internacionales se realizan completamente en inglés: el desafío no es solo saber la respuesta, sino explicarla con claridad.",
      "Qué decir cuando no sabes la respuesta: 'I have not worked with X directly, but my understanding is...' es mejor que el silencio.",
      "Los entrevistadores evalúan cómo razonas y te comunicas, no solo si conoces una definición: piensa en voz alta.",
      "Usa vocabulario específico como 'time complexity', 'trade-off', 'scalability' y 'single responsibility' para demostrar madurez como ingeniero.",
      "Prepara 2 o 3 ejemplos sólidos de tu propia experiencia para responder variantes de diseño de sistemas y preguntas conductuales.",
    ],
  },
};

export default function TechnicalInterviewQuestionsContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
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
            <h1 className="text-[36px] md:text-[48px] font-extrabold text-white leading-tight mb-3">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-500 mb-6">{C.date}</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-10 -mt-8">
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
            {C.introBody.map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* The 10 questions */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {C.sectionTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-10">
              {C.sectionSubtitle}
            </p>

            <div className="space-y-10">
              {C.questions.map((q, i) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-2xl p-7"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[rgb(255,55,1)] mb-2">
                    {i + 1} / 10
                  </p>
                  <p className="text-xl font-bold text-gray-900 mb-5">
                    &ldquo;{q.question}&rdquo;
                  </p>

                  <div className="mb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                      {C.labelLookingFor}
                    </p>
                    <p className="text-[15px] text-gray-600 leading-relaxed">
                      {q.lookingFor}
                    </p>
                  </div>

                  <div className="border-l-4 border-[rgb(255,55,1)] bg-orange-50 rounded-r-xl px-5 py-4 mb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                      {C.labelExampleAnswer}
                    </p>
                    <p className="text-[15px] text-gray-700 leading-relaxed italic">
                      &ldquo;{q.exampleAnswer}&rdquo;
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-2">
                      {C.labelVocab}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-gray-100">
                            <th className="text-left py-2 pr-4 font-semibold text-gray-500 text-[11px] uppercase tracking-wide w-1/3">
                              {C.labelTerm}
                            </th>
                            <th className="text-left py-2 font-semibold text-gray-500 text-[11px] uppercase tracking-wide">
                              {C.labelDefinition}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {q.vocab.map((v, j) => (
                            <tr key={j} className="border-b border-gray-50">
                              <td className="py-2 pr-4 font-mono text-[13px] text-[rgb(255,55,1)] font-semibold align-top">
                                {v.term}
                              </td>
                              <td className="py-2 text-[13px] text-gray-600 align-top">
                                {v.definition}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tips section */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {C.sectionTipsTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-6">
              {C.sectionTipsSubtitle}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {C.tipsBody}
            </p>

            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6">
              <ul className="space-y-3">
                {C.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[rgb(255,55,1)] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-[15px] text-gray-700 leading-relaxed">{tip}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Related articles */}
          <section className="mb-16 border-t border-neutral-200 pt-12">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">
              {C.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {C.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                    {link.tag}
                  </p>
                  <p className="text-[15px] font-semibold text-neutral-900">
                    {link.label}
                  </p>
                </Link>
              ))}
            </div>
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
