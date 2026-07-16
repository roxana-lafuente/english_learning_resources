"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type Question = {
  question: string;
  questionEs: string;
  tip: string;
  tipEs: string;
};

type Section = {
  id: string;
  questions: Question[];
};

const SECTIONS: Section[] = [
  {
    id: "recruiter",
    questions: [
      {
        question: "Tell me about yourself.",
        questionEs: "Háblame de ti.",
        tip: "Keep it under two minutes. Focus on your current role, relevant experience, and why you're looking for a new opportunity.",
        tipEs: "No te extiendas más de dos minutos. Céntrate en tu rol actual, tu experiencia relevante y por qué buscas una nueva oportunidad.",
      },
      {
        question: "Why are you looking for a new opportunity?",
        questionEs: "¿Por qué estás buscando un nuevo trabajo?",
        tip: "Be honest but professional. Focus on growth, new challenges, or a change of direction — not complaints about your current employer.",
        tipEs: "Sé honesto pero profesional. Habla de crecimiento, nuevos retos o un cambio de dirección, no de quejas sobre tu empleador actual.",
      },
      {
        question: "What is your expected salary?",
        questionEs: "¿Cuál es tu salario esperado?",
        tip: "Research the market rate before the call. It's fine to give a range or ask what budget they have in mind first.",
        tipEs: "Investiga el mercado antes de la llamada. Puedes dar un rango o preguntar primero qué presupuesto tienen.",
      },
      {
        question: "Are you currently interviewing elsewhere?",
        questionEs: "¿Estás en otros procesos de selección ahora mismo?",
        tip: "You can say yes — it signals you're in demand. Mention you're being selective about the right fit.",
        tipEs: "Puedes decir que sí, indica que estás en demanda. Menciona que estás siendo selectivo para encontrar el encaje correcto.",
      },
      {
        question: "What is your notice period?",
        questionEs: "¿Cuál es tu período de preaviso?",
        tip: "Give the exact number of weeks or months. If it's negotiable, say so.",
        tipEs: "Da el número exacto de semanas o meses. Si es negociable, dilo.",
      },
      {
        question: "Are you open to remote work / relocation?",
        questionEs: "¿Estás abierto al trabajo remoto o a la reubicación?",
        tip: "Be clear about your preferences upfront to avoid misaligned expectations later.",
        tipEs: "Sé claro sobre tus preferencias desde el principio para evitar malentendidos más adelante.",
      },
      {
        question: "Can you walk me through your background?",
        questionEs: "¿Puedes contarme tu trayectoria profesional?",
        tip: "Similar to 'tell me about yourself' but often expects more technical detail. Mention your stack, team size, and types of projects.",
        tipEs: "Similar a 'háblame de ti', pero suele esperar más detalle técnico. Menciona tu stack, el tamaño del equipo y los tipos de proyectos.",
      },
      {
        question: "Why do you want to work here?",
        questionEs: "¿Por qué quieres trabajar aquí?",
        tip: "Show you've done your research. Reference the company's product, mission, or tech stack specifically.",
        tipEs: "Demuestra que has investigado la empresa. Haz referencia específica al producto, la misión o el stack tecnológico.",
      },
    ],
  },
  {
    id: "coding",
    questions: [
      {
        question: "Reverse a string or a linked list.",
        questionEs: "Invierte un string o una lista enlazada.",
        tip: "A classic warm-up. For strings, clarify whether you can use built-in methods. For linked lists, think about pointer manipulation.",
        tipEs: "Es un clásico de calentamiento. Para strings, aclara si puedes usar métodos nativos. Para listas enlazadas, piensa en la manipulación de punteros.",
      },
      {
        question: "Find two numbers in an array that sum to a target (Two Sum).",
        questionEs: "Encuentra dos números en un array que sumen un objetivo dado (Two Sum).",
        tip: "The naive solution is O(n²). The optimal one uses a hash map and runs in O(n). Always mention the trade-off.",
        tipEs: "La solución ingenua es O(n²). La óptima usa un hash map y es O(n). Menciona siempre el trade-off.",
      },
      {
        question: "Check whether a string is a palindrome.",
        questionEs: "Comprueba si un string es un palíndromo.",
        tip: "Clarify edge cases: spaces, punctuation, case sensitivity. A two-pointer approach is clean and efficient.",
        tipEs: "Aclara los casos límite: espacios, puntuación, mayúsculas y minúsculas. El enfoque de dos punteros es limpio y eficiente.",
      },
      {
        question: "Find the maximum subarray sum (Kadane's algorithm).",
        questionEs: "Encuentra la suma máxima de un subarray (algoritmo de Kadane).",
        tip: "Walk through your reasoning before coding. Interviewers want to see how you think, not just the final answer.",
        tipEs: "Explica tu razonamiento antes de escribir código. Los entrevistadores quieren ver cómo piensas, no solo la respuesta final.",
      },
      {
        question: "Implement binary search.",
        questionEs: "Implementa una búsqueda binaria.",
        tip: "Off-by-one errors are common. Be precise about when you use < vs <=, and always confirm the input is sorted.",
        tipEs: "Los errores de off-by-one son frecuentes. Sé preciso sobre cuándo usar < vs <=, y confirma siempre que la entrada está ordenada.",
      },
      {
        question: "Detect a cycle in a linked list.",
        questionEs: "Detecta un ciclo en una lista enlazada.",
        tip: "Floyd's cycle detection algorithm (fast and slow pointers) is the expected answer here.",
        tipEs: "El algoritmo de detección de ciclos de Floyd (punteros rápido y lento) es la respuesta esperada aquí.",
      },
      {
        question: "Given a tree, check whether it is balanced.",
        questionEs: "Dado un árbol, comprueba si está balanceado.",
        tip: "A recursive DFS approach that returns height and a balanced flag in one pass is the most efficient solution.",
        tipEs: "Un enfoque DFS recursivo que devuelve la altura y un flag de balance en una sola pasada es la solución más eficiente.",
      },
      {
        question: "FizzBuzz: print numbers 1 to 100, replacing multiples of 3 with 'Fizz', multiples of 5 with 'Buzz', and multiples of both with 'FizzBuzz'.",
        questionEs: "FizzBuzz: imprime los números del 1 al 100, reemplazando los múltiplos de 3 por 'Fizz', los de 5 por 'Buzz' y los de ambos por 'FizzBuzz'.",
        tip: "It sounds trivial but reveals how you structure conditionals. Order your if-else checks carefully.",
        tipEs: "Parece trivial pero revela cómo estructuras los condicionales. Ordena bien tus comprobaciones if-else.",
      },
    ],
  },
  {
    id: "system-design",
    questions: [
      {
        question: "Design a URL shortener (like bit.ly).",
        questionEs: "Diseña un acortador de URLs (como bit.ly).",
        tip: "Cover the API design, hash generation, database schema, and read/write scalability. Mention caching for high-traffic URLs.",
        tipEs: "Cubre el diseño de la API, la generación del hash, el esquema de base de datos y la escalabilidad de lectura/escritura. Menciona la caché para URLs con mucho tráfico.",
      },
      {
        question: "Design a rate limiter.",
        questionEs: "Diseña un limitador de velocidad (rate limiter).",
        tip: "Discuss token bucket vs sliding window algorithms. Where the state lives (in-memory vs Redis) matters a lot here.",
        tipEs: "Discute los algoritmos token bucket vs sliding window. Dónde vive el estado (en memoria vs Redis) es clave aquí.",
      },
      {
        question: "Design a real-time chat system (like Slack or WhatsApp).",
        questionEs: "Diseña un sistema de chat en tiempo real (como Slack o WhatsApp).",
        tip: "Think about WebSockets for real-time delivery, message persistence, and how you handle offline users.",
        tipEs: "Piensa en WebSockets para la entrega en tiempo real, la persistencia de mensajes y cómo gestionas los usuarios desconectados.",
      },
      {
        question: "Design a social media news feed (like Twitter or Instagram).",
        questionEs: "Diseña un feed de redes sociales (como Twitter o Instagram).",
        tip: "Fan-out on write vs fan-out on read is the core trade-off. Discuss how you'd handle celebrities with millions of followers.",
        tipEs: "Fan-out on write vs fan-out on read es el trade-off central. Discute cómo gestionarías a celebrities con millones de seguidores.",
      },
      {
        question: "Design a notification system.",
        questionEs: "Diseña un sistema de notificaciones.",
        tip: "Cover delivery channels (push, email, SMS), retry logic, deduplication, and user preferences.",
        tipEs: "Cubre los canales de entrega (push, email, SMS), la lógica de reintentos, la deduplicación y las preferencias del usuario.",
      },
      {
        question: "How would you scale a relational database?",
        questionEs: "¿Cómo escalarías una base de datos relacional?",
        tip: "Talk about read replicas, connection pooling, sharding strategies, and when to move to a NoSQL solution.",
        tipEs: "Habla de réplicas de lectura, connection pooling, estrategias de sharding y cuándo migrar a una solución NoSQL.",
      },
      {
        question: "Design a distributed cache.",
        questionEs: "Diseña una caché distribuida.",
        tip: "Cover cache invalidation strategies, eviction policies (LRU, LFU), and consistency trade-offs with the source of truth.",
        tipEs: "Cubre las estrategias de invalidación de caché, las políticas de evicción (LRU, LFU) y los trade-offs de consistencia con la fuente de verdad.",
      },
      {
        question: "How would you design the backend API for a product like Uber?",
        questionEs: "¿Cómo diseñarías la API backend de un producto como Uber?",
        tip: "Start with requirements: riders, drivers, matching, pricing. Then break it into services and discuss the data model.",
        tipEs: "Empieza por los requisitos: pasajeros, conductores, emparejamiento, precios. Luego divide en servicios y discute el modelo de datos.",
      },
    ],
  },
  {
    id: "cultural",
    questions: [
      {
        question: "Tell me about a time you disagreed with a teammate. How did you resolve it?",
        questionEs: "Cuéntame alguna vez que no estuviste de acuerdo con un compañero. ¿Cómo lo resolviste?",
        tip: "Use the STAR method: Situation, Task, Action, Result. Show that you can disagree respectfully and reach a decision together.",
        tipEs: "Usa el método STAR: Situación, Tarea, Acción, Resultado. Demuestra que puedes discrepar con respeto y llegar a una decisión juntos.",
      },
      {
        question: "What is your biggest professional failure, and what did you learn from it?",
        questionEs: "¿Cuál ha sido tu mayor fracaso profesional y qué aprendiste de él?",
        tip: "Be specific and honest. Interviewers are looking for self-awareness and the ability to learn from mistakes, not perfection.",
        tipEs: "Sé específico y honesto. Los entrevistadores buscan autoconciencia y capacidad de aprender de los errores, no perfección.",
      },
      {
        question: "How do you handle tight deadlines or high-pressure situations?",
        questionEs: "¿Cómo gestionas los plazos ajustados o las situaciones de alta presión?",
        tip: "Give a real example. Mention how you prioritise, communicate with stakeholders, and avoid cutting corners on quality.",
        tipEs: "Pon un ejemplo real. Menciona cómo priorizas, cómo te comunicas con los stakeholders y cómo evitas bajar la calidad.",
      },
      {
        question: "How do you give and receive feedback?",
        questionEs: "¿Cómo das y recibes feedback?",
        tip: "Show that feedback is a two-way process for you. Mention specific techniques, like asking clarifying questions or focusing on behaviour rather than the person.",
        tipEs: "Demuestra que el feedback es un proceso bidireccional para ti. Menciona técnicas concretas, como hacer preguntas de aclaración o centrarte en el comportamiento, no en la persona.",
      },
      {
        question: "How do you prioritise tasks when everything feels urgent?",
        questionEs: "¿Cómo priorizas las tareas cuando todo parece urgente?",
        tip: "Mention frameworks you use (like impact vs effort, or talking to stakeholders to align on true priority) rather than just saying 'I make a list'.",
        tipEs: "Menciona frameworks que usas (como impacto vs esfuerzo, o hablar con los stakeholders para alinear la prioridad real) en lugar de decir simplemente 'hago una lista'.",
      },
      {
        question: "Describe your ideal work environment.",
        questionEs: "Describe tu entorno de trabajo ideal.",
        tip: "Be genuine but also show flexibility. Mention things like autonomy, clear ownership, or async-first communication if they apply to you.",
        tipEs: "Sé genuino pero muestra flexibilidad. Menciona cosas como autonomía, responsabilidades claras o comunicación async-first si se aplican a ti.",
      },
      {
        question: "Where do you see yourself in five years?",
        questionEs: "¿Dónde te ves dentro de cinco años?",
        tip: "You don't need a perfect answer, but show ambition and direction. Align it with the kind of role you're applying for.",
        tipEs: "No necesitas una respuesta perfecta, pero muestra ambición y dirección. Alinéala con el tipo de rol al que aspiras.",
      },
      {
        question: "How do you stay up to date with technology?",
        questionEs: "¿Cómo te mantienes al día con la tecnología?",
        tip: "Mention specific resources: blogs, newsletters, open-source projects, conferences, or side projects. Avoid vague answers like 'I Google things'.",
        tipEs: "Menciona recursos concretos: blogs, newsletters, proyectos open source, conferencias o proyectos personales. Evita respuestas vagas como 'busco en Google'.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Coding Interview Questions Every Developer Should Know",
    subtitle:
      "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
    date: "April 30, 2026",
    labelTip: "Tip",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Developer interviews have four stages: recruiter screen, coding challenge, system design, and cultural fit.",
      "In coding challenges, how clearly you explain your reasoning matters as much as the solution itself.",
      "System design interviews have no single correct answer: interviewers evaluate your ability to reason about trade-offs.",
      "Cultural fit questions require specific examples from your experience, not generic answers.",
      "Prepare answers in English for the most common recruiter questions before your first call.",
    ],
    sections: [
      {
        id: "recruiter",
        name: "1. Recruiter screen",
        description:
          "The recruiter call is usually 20 to 30 minutes. The goal is to confirm you're a realistic candidate before looping in the technical team. These questions are almost always asked.",
      },
      {
        id: "coding",
        name: "2. Coding challenge",
        description:
          "These are the algorithm and data structure problems you'll face in a live coding interview or take-home challenge. The questions themselves matter less than how clearly you explain your reasoning.",
      },
      {
        id: "system-design",
        name: "3. System design",
        description:
          "System design interviews are open-ended. There's no single correct answer. What the interviewer is evaluating is your ability to reason about trade-offs and communicate your decisions clearly.",
      },
      {
        id: "cultural",
        name: "4. Cultural fit",
        description:
          "Also called the behavioural interview. These questions assess how you work with others, handle conflict, and respond to pressure. Use specific examples from your experience rather than generic answers.",
      },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Preguntas de entrevistas técnicas que todo developer debería conocer",
    subtitle:
      "Una guía práctica de las preguntas más comunes en cada tipo de entrevista de desarrollo: llamada con el recruiter, coding challenge, diseño de sistemas y cultural fit. Con consejos sobre cómo responderlas en inglés.",
    date: "30 de abril de 2026",
    labelTip: "Consejo",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Las entrevistas de developers tienen cuatro fases: llamada con el recruiter, coding challenge, diseño de sistemas y cultural fit.",
      "En los coding challenges, la claridad con la que explicas tu razonamiento importa tanto como la solución en sí.",
      "Las entrevistas de diseño de sistemas no tienen una única respuesta correcta: los entrevistadores evalúan tu capacidad para razonar sobre trade-offs.",
      "Las preguntas de cultural fit requieren ejemplos concretos de tu experiencia, no respuestas genéricas.",
      "Prepara respuestas en inglés para las preguntas más comunes del recruiter antes de tu primera llamada.",
    ],
    sections: [
      {
        id: "recruiter",
        name: "1. Llamada con el recruiter",
        description:
          "La llamada con el recruiter suele durar entre 20 y 30 minutos. El objetivo es confirmar que eres un candidato viable antes de involucrar al equipo técnico. Estas preguntas se hacen casi siempre.",
      },
      {
        id: "coding",
        name: "2. Coding challenge",
        description:
          "Son los problemas de algoritmos y estructuras de datos que encontrarás en una entrevista técnica en directo o en un ejercicio para hacer en casa. Las preguntas en sí importan menos que la claridad con la que explicas tu razonamiento.",
      },
      {
        id: "system-design",
        name: "3. Diseño de sistemas",
        description:
          "Las entrevistas de diseño de sistemas son abiertas. No hay una única respuesta correcta. Lo que evalúa el entrevistador es tu capacidad para razonar sobre los trade-offs y comunicar tus decisiones con claridad.",
      },
      {
        id: "cultural",
        name: "4. Cultural fit",
        description:
          "También llamada entrevista de comportamiento. Estas preguntas evalúan cómo trabajas con otros, cómo gestionas los conflictos y cómo respondes a la presión. Usa ejemplos concretos de tu experiencia, no respuestas genéricas.",
      },
    ],
  },
} as const;

export default function CodingInterviewsContent() {
  const { lang } = useLang();
  const C = content[lang];
  const enSections = content.en.sections;

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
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
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-3">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-500 mb-6">{C.date}</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 -mt-8 mb-0">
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
          {C.sections.map((section, i) => {
            const questions = SECTIONS[i].questions;
            return (
              <section key={section.id} id={section.id}>
                <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
                  {enSections[i].name}
                </h2>
                {lang === "es" && (
                  <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                    {section.name}
                  </p>
                )}
                <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
                  {section.description}
                </p>

                <div className="space-y-6">
                  {questions.map((item, j) => (
                    <div key={j} className="border border-gray-100 rounded-2xl p-6">
                      <p className="text-[18px] font-bold text-[#1a1a1a]">
                        &ldquo;{item.question}&rdquo;
                      </p>
                      {lang === "es" && (
                        <p className="text-[15px] text-neutral-400 italic mt-1 mb-3">
                          {item.questionEs}
                        </p>
                      )}
                      <div className={`flex gap-2 items-start ${lang === "es" ? "" : "mt-3"}`}>
                        <span className="text-[12px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] shrink-0 mt-0.5">
                          {C.labelTip}:
                        </span>
                        <p className="text-[15px] text-neutral-500 leading-relaxed">
                          {lang === "es" ? item.tipEs : item.tip}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/entrevistas-tecnicas-programacion-en-ingles"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Guide
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  How to Ace a Technical Interview in English: Scripts for Every Stage
                </p>
              </Link>
              <Link
                href="/behavioral-interview-questions"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Guide
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  The 10 Most Frequently Asked Behavioral Interview Questions
                </p>
              </Link>
              <Link
                href="/technical-interview-questions"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Guide
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  10 Technical Interview Questions: Example Answers in English
                </p>
              </Link>
            </div>
          </div>

          <BlogCTA />
          <BlogAuthor />
        </div>
      </main>
      <Footer />
    </>
  );
}
