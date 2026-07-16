"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type QuestionCard = {
  question: string;
  lookingFor: string;
  exampleAnswer: string;
  keyPhrases: string[];
  mistake: string;
  mistakeLabel: string;
};

type LangContent = {
  back: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  date: string;
  introBody: string[];
  keyTakeawaysTitle: string;
  keyTakeaways: string[];
  sectionQuestionsTitle: string;
  sectionQuestionsSubtitle: string;
  labelLookingFor: string;
  labelExampleAnswer: string;
  labelKeyPhrases: string;
  labelAvoid: string;
  questions: QuestionCard[];
  sectionStarTitle: string;
  sectionStarSubtitle: string;
  starBody: string;
  starSteps: { label: string; description: string }[];
  starExample: string;
  sectionThinkAloudTitle: string;
  sectionThinkAloudSubtitle: string;
  thinkAloudBody: string;
  thinkAloudPhrases: string[];
  thinkAloudNote: string;
  sectionKeepPracticingTitle: string;
  sectionKeepPracticingSubtitle: string;
  keepPracticingBody: string;
  relatedTitle: string;
  relatedLinks: { href: string; label: string; tag: string }[];
};

export const content: { en: LangContent; es: LangContent } = {
  en: {
    back: "← Back",
    eyebrow: "Behavioral interview English",
    title: "The 10 Most Frequently Asked Behavioral Interview Questions (and How to Answer Them in English)",
    subtitle:
      "Behavioral interviews are hard enough in your native language. This guide gives you the 10 most common questions with example answers in English that you can adapt and practice.",
    date: "June 19, 2026",
    introBody: [
      "Technical interviews are hard enough in your native language. In English, you have to solve the problem AND explain your thinking clearly. Most developers practice the coding part but not the explanation.",
      "The result: you freeze when asked to 'walk me through your solution,' even though you know the answer. This article fixes that. For each of the 10 most common questions, you get: what the interviewer is really looking for, an example answer you can adapt, key phrases to remember, and the most common mistake to avoid.",
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Behavioral interviews test how you communicate as much as what you did. Clear structure matters more than impressive content.",
      "The STAR method (Situation, Task, Action, Result) is the single most effective framework for answering 'Tell me about a time...' questions.",
      "Always quantify your results when possible. '60% faster' is far more convincing than 'much faster'.",
      "Silence is costly in live interviews. Use filler phrases to keep thinking out loud while you work.",
      "Preparing 5 to 7 strong stories from your experience lets you adapt them to almost any behavioral question.",
    ],
    sectionQuestionsTitle: "The 10 Most Common Behavioral Interview Questions",
    sectionQuestionsSubtitle: "Las 10 preguntas más comunes en entrevistas de comportamiento",
    labelLookingFor: "What they are looking for",
    labelExampleAnswer: "Example answer",
    labelKeyPhrases: "Key phrases",
    labelAvoid: "Common mistake to avoid",
    questions: [
      {
        question: "Tell me about yourself.",
        lookingFor:
          "A 2-minute professional summary. Not your life story. They want your current role, relevant experience, and why you are here talking to them.",
        exampleAnswer:
          "I am currently a backend engineer at a fintech startup, where I have been working for three years. I focus mainly on API design and database performance. I have been working on scaling our payment service to handle ten times the load. I am looking for a role where I can take on more technical leadership and work on larger scale systems.",
        keyPhrases: ["I am currently...", "I have been working on...", "I am looking for..."],
        mistake:
          "Telling your life story from university onwards. Start with your current or most recent role and work forward, not backward.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Walk me through your experience with [technology].",
        lookingFor:
          "Depth, not just familiarity. They want specific projects, real problems you solved, and the scale you worked at. Saying 'I have used React' is not enough.",
        exampleAnswer:
          "I have used React for about four years, mostly on our customer-facing dashboard. One challenge I faced was managing complex state across deeply nested components. I refactored the architecture to use React Query for server state and Zustand for client state. The result was a 40% reduction in unnecessary re-renders and a much faster initial load time.",
        keyPhrases: [
          "I have used X to...",
          "One challenge I faced was...",
          "The result was...",
        ],
        mistake:
          "Listing technologies without giving context. Always connect your experience to a specific problem you solved and the outcome.",
        mistakeLabel: "Avoid",
      },
      {
        question: "What is your biggest weakness?",
        lookingFor:
          "Self-awareness and a growth mindset. They are not looking for a fake answer like 'I work too hard.' They want a real weakness you are actively working on.",
        exampleAnswer:
          "Something I am working on is delegating more effectively. I tend to want to understand every part of a system before I hand it off, which can slow me down. I have improved by forcing myself to do code reviews instead of rewriting, and by being more intentional about trusting my teammates.",
        keyPhrases: ["Something I am working on is...", "I have improved by..."],
        mistake:
          "Giving a fake answer like 'I am a perfectionist' or 'I care too much.' Interviewers hear these every day. A real answer, even a small one, is far better.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Tell me about a time you dealt with a difficult team member.",
        lookingFor:
          "Your ability to handle conflict professionally. Use the STAR method: Situation, Task, Action, Result. They want a concrete story with a clear outcome.",
        exampleAnswer:
          "In my previous role, I was working with a senior engineer who consistently rejected pull requests without explaining why, which was slowing the team down. I approached it by requesting a one-on-one to understand their concerns directly. We agreed on a code review checklist so that expectations were clear on both sides. As a result, the review cycle improved significantly and the team's velocity increased.",
        keyPhrases: [
          "In my previous role...",
          "I approached it by...",
          "As a result...",
        ],
        mistake:
          "Talking negatively about the person. Keep the focus on the situation and what you did, not on their character.",
        mistakeLabel: "Avoid",
      },
      {
        question: "How do you handle tight deadlines?",
        lookingFor:
          "That you communicate and prioritize, not that you work 20-hour days. They want to see that you surface risks early and make trade-offs consciously.",
        exampleAnswer:
          "I start by breaking the work into the smallest possible shippable pieces and identifying what is critical path. I communicate early if I see a risk: I would rather flag a potential delay on day one than apologize on day five. I prioritize by impact and cut scope before I cut quality.",
        keyPhrases: [
          "I start by...",
          "I communicate early if...",
          "I prioritize by...",
        ],
        mistake:
          "Saying 'I just work harder.' This signals poor planning and no ability to manage expectations. Interviewers want communication and judgment, not heroics.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Explain [technical concept] to a non-technical person.",
        lookingFor:
          "Communication skills. Can you make a complex idea simple without being condescending? Use an analogy. Do not just repeat the technical explanation more slowly.",
        exampleAnswer:
          "Think of an API like a waiter in a restaurant. You do not go into the kitchen and cook your own food. You tell the waiter what you want, they go to the kitchen, and bring back the result. The API is that waiter: it takes your request, passes it to the system, and returns the response. You do not need to know what happens in the kitchen.",
        keyPhrases: [
          "Think of it like...",
          "The simplest way to explain it is...",
        ],
        mistake:
          "Using technical terms in your explanation. If you say 'REST endpoints' or 'JSON payload' when explaining to a non-technical person, you have already lost them.",
        mistakeLabel: "Avoid",
      },
      {
        question: "What is your experience with [technology they use]?",
        lookingFor:
          "Honesty about your level. They would rather hire someone who knows their limits than someone who claims to know everything and underdelivers.",
        exampleAnswer:
          "I have hands-on experience with Kubernetes in production: we used it to manage a microservices deployment with about 20 services. I am familiar with Helm charts and have set up autoscaling policies. I have not used it in a multi-cloud setup, but I am comfortable picking that up quickly given the foundation I have.",
        keyPhrases: [
          "I have hands-on experience with...",
          "I am familiar with...",
          "I have not used it professionally but I have built...",
        ],
        mistake:
          "Overclaiming expertise. If you say you are an expert in something and the interviewer is the person who wrote the documentation, the conversation will go badly fast.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Why do you want to work here?",
        lookingFor:
          "Genuine interest in the company. They want to know you have done your research. Generic answers like 'I like your culture' signal that you have not.",
        exampleAnswer:
          "I am excited about the work your team is doing on real-time data pipelines at this scale. What drew me to your company specifically is the open-source work on your streaming library: I have used it in a personal project and I think the design decisions are really thoughtful. I want to work on infrastructure problems at the scale you are operating at.",
        keyPhrases: [
          "I am excited about...",
          "What drew me to your company is...",
          "I want to work on...",
        ],
        mistake:
          "Giving a generic answer that could apply to any company. 'I love your product' without specific details is a missed opportunity.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Where do you see yourself in 5 years?",
        lookingFor:
          "Ambition that aligns with the role. They want to know you have a direction, not that you have your entire career mapped out.",
        exampleAnswer:
          "I see myself growing into a senior or staff engineering role with a deeper focus on distributed systems. I want to develop my skills in system design and eventually be someone who helps junior engineers grow. I am interested in eventually taking on some technical leadership responsibilities, though I want to stay hands-on with code.",
        keyPhrases: [
          "I see myself growing into...",
          "I want to develop my skills in...",
          "I am interested in eventually...",
        ],
        mistake:
          "Saying 'I want your job' or being too vague with 'I just want to grow.' Connect your answer to the kind of work this role involves.",
        mistakeLabel: "Avoid",
      },
      {
        question: "Do you have any questions for us?",
        lookingFor:
          "Genuine curiosity and preparation. 'No, I think you covered everything' is one of the worst things you can say. Always prepare at least two or three questions.",
        exampleAnswer:
          "Yes, I have a few. First, what does the onboarding process look like for the first 90 days? Second, what is the biggest technical challenge the team is facing right now? And third, how does the team handle disagreements about architecture decisions?",
        keyPhrases: [
          "What does [X] look like here?",
          "What is the biggest challenge the team is facing?",
          "How does the team handle [X]?",
        ],
        mistake:
          "Asking about salary or vacation days in the first interview. Save those for when there is an offer on the table.",
        mistakeLabel: "Avoid",
      },
    ],
    sectionStarTitle: "The STAR Method for Behavioral Questions",
    sectionStarSubtitle: "El método STAR para preguntas de comportamiento",
    starBody:
      "Any question that starts with 'Tell me about a time...' or 'Give me an example of...' is a behavioral question. Use the STAR method to structure your answer:",
    starSteps: [
      {
        label: "Situation",
        description: "Set the context. Where were you? What was the team or project?",
      },
      {
        label: "Task",
        description: "What was your role or responsibility in that situation?",
      },
      {
        label: "Action",
        description: "What did YOU do? Be specific. Use 'I', not 'we'.",
      },
      {
        label: "Result",
        description: "What was the outcome? Quantify it if possible.",
      },
    ],
    starExample:
      "Example: 'In my previous role (S), I was responsible for reducing the deployment time for our main service (T). I introduced a parallelized build pipeline using GitHub Actions (A). The result was a 60% reduction in deployment time, from 40 minutes to 16 minutes (R).'",
    sectionThinkAloudTitle: "How to Think Out Loud in a Coding Interview",
    sectionThinkAloudSubtitle: "Cómo pensar en voz alta en una entrevista de código",
    thinkAloudBody:
      "In a live coding interview, silence is your enemy. Interviewers are not just evaluating your final solution: they want to see how you think. Here are the phrases to use as you work through a problem:",
    thinkAloudPhrases: [
      "Let me think through this out loud.",
      "Before I start coding, let me make sure I understand the problem.",
      "Can I assume that the input is always a non-empty array?",
      "My first instinct is to use a hash map, but let me think about the edge cases first.",
      "The time complexity of this approach would be O(n log n) because...",
      "Let me trace through this with a simple example to check my logic.",
      "I think there might be an edge case here: what if the input is empty?",
      "I am going to start with a brute force solution and then optimize.",
    ],
    thinkAloudNote:
      "If you get stuck, say something. 'I am not immediately sure of the best approach here. Can I think out loud for a minute?' is far better than two minutes of silence.",
    sectionKeepPracticingTitle: "Keep Practicing",
    sectionKeepPracticingSubtitle: "Sigue practicando",
    keepPracticingBody:
      "Knowing these phrases is the first step. The second step is practicing them until they come out naturally, without thinking. That is what Lingua-e is built for.",
    relatedTitle: "Related Articles",
    relatedLinks: [
      {
        href: "/technical-interview-questions",
        label: "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
        tag: "Guide",
      },
      {
        href: "/entrevistas-tecnicas-programacion-en-ingles",
        label: "How to Ace a Technical Interview in English: Scripts for Every Stage",
        tag: "Guide",
      },
      {
        href: "/ingles-para-programadores",
        label: "English for Programmers: The Complete Guide",
        tag: "Guide",
      },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés para entrevistas de comportamiento",
    title: "Las 10 Preguntas Más Frecuentes en Entrevistas de Comportamiento (y Cómo Responderlas en Inglés)",
    subtitle:
      "Las entrevistas de comportamiento ya son difíciles en tu idioma. Esta guía te da las 10 preguntas más comunes con respuestas de ejemplo en inglés que puedes adaptar y practicar.",
    date: "19 de junio de 2026",
    introBody: [
      "Las entrevistas de comportamiento ya son difíciles en tu idioma. En inglés, tienes que resolver el problema Y explicar tu razonamiento con claridad. La mayoría de los developers practican la parte de código, pero no la explicación.",
      "El resultado: te quedas bloqueado cuando te piden que 'camines por tu solución', aunque sepas la respuesta. Este artículo lo resuelve. Para cada una de las 10 preguntas más comunes, tienes: qué busca realmente el entrevistador, una respuesta de ejemplo que puedes adaptar, frases clave para recordar y el error más común que debes evitar.",
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Las entrevistas de comportamiento evalúan cómo te comunicas tanto como lo que hiciste. La estructura clara importa más que el contenido impresionante.",
      "El método STAR (Situación, Tarea, Acción, Resultado) es el marco más efectivo para responder preguntas del tipo 'Cuéntame sobre una vez que...'.",
      "Cuantifica tus resultados siempre que puedas. 'Un 60% más rápido' es mucho más convincente que 'mucho más rápido'.",
      "El silencio es costoso en las entrevistas en directo. Usa frases de relleno para seguir pensando en voz alta mientras trabajas.",
      "Preparar 5 a 7 historias sólidas de tu experiencia te permite adaptarlas a casi cualquier pregunta de comportamiento.",
    ],
    sectionQuestionsTitle: "The 10 Most Common Behavioral Interview Questions",
    sectionQuestionsSubtitle: "Las 10 preguntas más comunes en entrevistas de comportamiento",
    labelLookingFor: "Qué buscan",
    labelExampleAnswer: "Respuesta de ejemplo",
    labelKeyPhrases: "Frases clave",
    labelAvoid: "Error común que evitar",
    questions: [
      {
        question: "Tell me about yourself.",
        lookingFor:
          "Un resumen profesional de 2 minutos. No tu historia de vida. Quieren tu rol actual, tu experiencia relevante y por qué estás hablando con ellos.",
        exampleAnswer:
          "I am currently a backend engineer at a fintech startup, where I have been working for three years. I focus mainly on API design and database performance. I have been working on scaling our payment service to handle ten times the load. I am looking for a role where I can take on more technical leadership and work on larger scale systems.",
        keyPhrases: ["I am currently...", "I have been working on...", "I am looking for..."],
        mistake:
          "Contar tu historia de vida desde la universidad. Empieza por tu rol actual o más reciente y avanza hacia adelante, no hacia atrás.",
        mistakeLabel: "Evita",
      },
      {
        question: "Walk me through your experience with [technology].",
        lookingFor:
          "Profundidad, no solo familiaridad. Quieren proyectos específicos, problemas reales que resolviste y la escala a la que trabajaste. Decir 'I have used React' no es suficiente.",
        exampleAnswer:
          "I have used React for about four years, mostly on our customer-facing dashboard. One challenge I faced was managing complex state across deeply nested components. I refactored the architecture to use React Query for server state and Zustand for client state. The result was a 40% reduction in unnecessary re-renders and a much faster initial load time.",
        keyPhrases: [
          "I have used X to...",
          "One challenge I faced was...",
          "The result was...",
        ],
        mistake:
          "Listar tecnologías sin dar contexto. Conecta siempre tu experiencia con un problema específico que resolviste y el resultado.",
        mistakeLabel: "Evita",
      },
      {
        question: "What is your biggest weakness?",
        lookingFor:
          "Autoconciencia y mentalidad de crecimiento. No buscan una respuesta falsa como 'trabajo demasiado'. Quieren una debilidad real en la que estés trabajando activamente.",
        exampleAnswer:
          "Something I am working on is delegating more effectively. I tend to want to understand every part of a system before I hand it off, which can slow me down. I have improved by forcing myself to do code reviews instead of rewriting, and by being more intentional about trusting my teammates.",
        keyPhrases: ["Something I am working on is...", "I have improved by..."],
        mistake:
          "Dar una respuesta falsa como 'soy perfeccionista' o 'me importa demasiado la calidad'. Los entrevistadores las escuchan a diario. Una respuesta real, aunque sea pequeña, es mucho mejor.",
        mistakeLabel: "Evita",
      },
      {
        question: "Tell me about a time you dealt with a difficult team member.",
        lookingFor:
          "Tu capacidad para manejar conflictos de forma profesional. Usa el método STAR: Situación, Tarea, Acción, Resultado. Quieren una historia concreta con un resultado claro.",
        exampleAnswer:
          "In my previous role, I was working with a senior engineer who consistently rejected pull requests without explaining why, which was slowing the team down. I approached it by requesting a one-on-one to understand their concerns directly. We agreed on a code review checklist so that expectations were clear on both sides. As a result, the review cycle improved significantly and the team's velocity increased.",
        keyPhrases: [
          "In my previous role...",
          "I approached it by...",
          "As a result...",
        ],
        mistake:
          "Hablar negativamente de la persona. Mantén el foco en la situación y lo que hiciste tú, no en el carácter del otro.",
        mistakeLabel: "Evita",
      },
      {
        question: "How do you handle tight deadlines?",
        lookingFor:
          "Que te comunicas y priorizas, no que trabajas 20 horas al día. Quieren ver que detectas los riesgos a tiempo y tomas decisiones conscientes.",
        exampleAnswer:
          "I start by breaking the work into the smallest possible shippable pieces and identifying what is critical path. I communicate early if I see a risk: I would rather flag a potential delay on day one than apologize on day five. I prioritize by impact and cut scope before I cut quality.",
        keyPhrases: [
          "I start by...",
          "I communicate early if...",
          "I prioritize by...",
        ],
        mistake:
          "Decir 'simplemente trabajo más duro'. Esto muestra falta de planificación y de gestión de expectativas. Los entrevistadores quieren comunicación y criterio, no heroísmos.",
        mistakeLabel: "Evita",
      },
      {
        question: "Explain [technical concept] to a non-technical person.",
        lookingFor:
          "Habilidades de comunicación. ¿Puedes simplificar una idea compleja sin ser condescendiente? Usa una analogía. No repitas la explicación técnica más despacio.",
        exampleAnswer:
          "Think of an API like a waiter in a restaurant. You do not go into the kitchen and cook your own food. You tell the waiter what you want, they go to the kitchen, and bring back the result. The API is that waiter: it takes your request, passes it to the system, and returns the response. You do not need to know what happens in the kitchen.",
        keyPhrases: [
          "Think of it like...",
          "The simplest way to explain it is...",
        ],
        mistake:
          "Usar términos técnicos en tu explicación. Si dices 'REST endpoints' o 'JSON payload' cuando hablas con alguien no técnico, ya los has perdido.",
        mistakeLabel: "Evita",
      },
      {
        question: "What is your experience with [technology they use]?",
        lookingFor:
          "Honestidad sobre tu nivel. Prefieren contratar a alguien que conoce sus límites que a alguien que lo sabe todo y luego no cumple.",
        exampleAnswer:
          "I have hands-on experience with Kubernetes in production: we used it to manage a microservices deployment with about 20 services. I am familiar with Helm charts and have set up autoscaling policies. I have not used it in a multi-cloud setup, but I am comfortable picking that up quickly given the foundation I have.",
        keyPhrases: [
          "I have hands-on experience with...",
          "I am familiar with...",
          "I have not used it professionally but I have built...",
        ],
        mistake:
          "Exagerar tu expertise. Si dices que eres experto en algo y el entrevistador es quien escribió la documentación, la conversación se complicará rápido.",
        mistakeLabel: "Evita",
      },
      {
        question: "Why do you want to work here?",
        lookingFor:
          "Interés genuino en la empresa. Quieren saber que has investigado. Respuestas genéricas como 'me gusta su cultura' señalan que no lo has hecho.",
        exampleAnswer:
          "I am excited about the work your team is doing on real-time data pipelines at this scale. What drew me to your company specifically is the open-source work on your streaming library: I have used it in a personal project and I think the design decisions are really thoughtful. I want to work on infrastructure problems at the scale you are operating at.",
        keyPhrases: [
          "I am excited about...",
          "What drew me to your company is...",
          "I want to work on...",
        ],
        mistake:
          "Dar una respuesta genérica que podría aplicar a cualquier empresa. 'Me encanta tu producto' sin detalles específicos es una oportunidad perdida.",
        mistakeLabel: "Evita",
      },
      {
        question: "Where do you see yourself in 5 years?",
        lookingFor:
          "Ambición alineada con el rol. Quieren saber que tienes dirección, no que tienes toda tu carrera planificada.",
        exampleAnswer:
          "I see myself growing into a senior or staff engineering role with a deeper focus on distributed systems. I want to develop my skills in system design and eventually be someone who helps junior engineers grow. I am interested in eventually taking on some technical leadership responsibilities, though I want to stay hands-on with code.",
        keyPhrases: [
          "I see myself growing into...",
          "I want to develop my skills in...",
          "I am interested in eventually...",
        ],
        mistake:
          "Decir 'quiero tu puesto' o ser demasiado vago con 'solo quiero crecer'. Conecta tu respuesta con el tipo de trabajo que implica este rol.",
        mistakeLabel: "Evita",
      },
      {
        question: "Do you have any questions for us?",
        lookingFor:
          "Curiosidad genuina y preparación. 'No, creo que lo han cubierto todo' es una de las peores cosas que puedes decir. Prepara siempre dos o tres preguntas.",
        exampleAnswer:
          "Yes, I have a few. First, what does the onboarding process look like for the first 90 days? Second, what is the biggest technical challenge the team is facing right now? And third, how does the team handle disagreements about architecture decisions?",
        keyPhrases: [
          "What does [X] look like here?",
          "What is the biggest challenge the team is facing?",
          "How does the team handle [X]?",
        ],
        mistake:
          "Preguntar sobre el salario o los días de vacaciones en la primera entrevista. Guarda eso para cuando haya una oferta sobre la mesa.",
        mistakeLabel: "Evita",
      },
    ],
    sectionStarTitle: "The STAR Method for Behavioral Questions",
    sectionStarSubtitle: "El método STAR para preguntas de comportamiento",
    starBody:
      "Cualquier pregunta que empiece por 'Tell me about a time...' o 'Give me an example of...' es una pregunta de comportamiento. Usa el método STAR para estructurar tu respuesta:",
    starSteps: [
      {
        label: "Situation",
        description: "Da el contexto. ¿Dónde estabas? ¿Cuál era el equipo o proyecto?",
      },
      {
        label: "Task",
        description: "¿Cuál era tu rol o responsabilidad en esa situación?",
      },
      {
        label: "Action",
        description: "¿Qué hiciste TÚ? Sé específico. Usa 'I', no 'we'.",
      },
      {
        label: "Result",
        description: "¿Cuál fue el resultado? Cuantifícalo si puedes.",
      },
    ],
    starExample:
      "Ejemplo: 'In my previous role (S), I was responsible for reducing the deployment time for our main service (T). I introduced a parallelized build pipeline using GitHub Actions (A). The result was a 60% reduction in deployment time, from 40 minutes to 16 minutes (R).'",
    sectionThinkAloudTitle: "How to Think Out Loud in a Coding Interview",
    sectionThinkAloudSubtitle: "Cómo pensar en voz alta en una entrevista de código",
    thinkAloudBody:
      "En una entrevista de código en directo, el silencio es tu enemigo. Los entrevistadores no evalúan solo tu solución final: quieren ver cómo piensas. Estas son las frases que debes usar mientras trabajas en un problema:",
    thinkAloudPhrases: [
      "Let me think through this out loud.",
      "Before I start coding, let me make sure I understand the problem.",
      "Can I assume that the input is always a non-empty array?",
      "My first instinct is to use a hash map, but let me think about the edge cases first.",
      "The time complexity of this approach would be O(n log n) because...",
      "Let me trace through this with a simple example to check my logic.",
      "I think there might be an edge case here: what if the input is empty?",
      "I am going to start with a brute force solution and then optimize.",
    ],
    thinkAloudNote:
      "Si te quedas bloqueado, di algo. 'I am not immediately sure of the best approach here. Can I think out loud for a minute?' es mucho mejor que dos minutos de silencio.",
    sectionKeepPracticingTitle: "Keep Practicing",
    sectionKeepPracticingSubtitle: "Sigue practicando",
    keepPracticingBody:
      "Conocer estas frases es el primer paso. El segundo es practicarlas hasta que salgan de forma natural, sin pensar. Para eso está Lingua-e.",
    relatedTitle: "Artículos relacionados",
    relatedLinks: [
      {
        href: "/technical-interview-questions",
        label: "10 preguntas de entrevistas técnicas que todo developer debe saber responder en inglés",
        tag: "Guía",
      },
      {
        href: "/entrevistas-tecnicas-programacion-en-ingles",
        label: "Cómo superar una entrevista técnica en inglés: guiones para cada etapa",
        tag: "Guía",
      },
      {
        href: "/ingles-para-programadores",
        label: "Inglés para Programadores: La Guía Completa",
        tag: "Guía",
      },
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
              {C.sectionQuestionsTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-10">
              {C.sectionQuestionsSubtitle}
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

                  <div className="mb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-2">
                      {C.labelKeyPhrases}
                    </p>
                    <ul className="space-y-1">
                      {q.keyPhrases.map((phrase, j) => (
                        <li
                          key={j}
                          className="font-mono text-sm text-gray-700 bg-gray-50 rounded-lg px-4 py-2"
                        >
                          &quot;{phrase}&quot;
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2 items-start bg-red-50 rounded-xl px-4 py-3">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-red-500 shrink-0 mt-0.5">
                      {q.mistakeLabel}:
                    </span>
                    <p className="text-[13px] text-red-700 leading-relaxed">
                      {q.mistake}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* STAR method */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {C.sectionStarTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-6">
              {C.sectionStarSubtitle}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {C.starBody}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {C.starSteps.map((step, i) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-xl p-5"
                >
                  <p className="text-[13px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] mb-1">
                    {step.label}
                  </p>
                  <p className="text-[15px] text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="border-l-4 border-[rgb(255,55,1)] bg-orange-50 rounded-r-xl px-5 py-4">
              <p className="text-[15px] text-gray-700 leading-relaxed italic">
                {C.starExample}
              </p>
            </div>
          </section>

          {/* Think out loud */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {C.sectionThinkAloudTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-6">
              {C.sectionThinkAloudSubtitle}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {C.thinkAloudBody}
            </p>

            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
                {lang === "en" ? "Phrases to use" : "Frases para usar"}
              </p>
              <ul className="space-y-2">
                {C.thinkAloudPhrases.map((phrase, i) => (
                  <li
                    key={i}
                    className="font-mono text-sm text-gray-700 bg-white rounded-lg px-4 py-2.5 border border-orange-100"
                  >
                    &quot;{phrase}&quot;
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 rounded-xl px-5 py-4 bg-gray-50">
              <p className="text-[15px] text-gray-600 leading-relaxed">
                {C.thinkAloudNote}
              </p>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              {lang === "en" ? "For more coding interview practice:" : "Para más práctica de entrevistas de código:"}{" "}
              <Link
                href="/coding-interviews"
                className="text-[rgb(255,55,1)] font-medium hover:underline"
              >
                {lang === "en"
                  ? "Coding Interview Questions Every Developer Should Know"
                  : "Preguntas de entrevistas técnicas que todo developer debería conocer"}
              </Link>
            </p>
          </section>

          {/* Keep practicing */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {C.sectionKeepPracticingTitle}
            </h2>
            <p className="text-sm text-gray-400 italic mb-6">
              {C.sectionKeepPracticingSubtitle}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {C.keepPracticingBody}
            </p>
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
