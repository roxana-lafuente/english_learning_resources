"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type Term = {
  term: string;
  termEs: string;
  definition: string;
  definitionEs: string;
};

type Section = {
  id: string;
  terms: Term[];
};

const SECTIONS: Section[] = [
  {
    id: "scalability",
    terms: [
      {
        term: "Horizontal scaling (scaling out)",
        termEs: "Escalado horizontal (scaling out)",
        definition:
          "Adding more machines to handle increased load. Each machine handles a share of the traffic. Preferred for stateless services.",
        definitionEs:
          "Añadir más máquinas para gestionar una mayor carga. Cada máquina gestiona una parte del tráfico. Preferido para servicios sin estado.",
      },
      {
        term: "Vertical scaling (scaling up)",
        termEs: "Escalado vertical (scaling up)",
        definition:
          "Increasing the resources (CPU, RAM, disk) of an existing machine. Simpler to implement but has a hard upper limit and creates a single point of failure.",
        definitionEs:
          "Aumentar los recursos (CPU, RAM, disco) de una máquina existente. Más sencillo de implementar, pero tiene un límite físico y crea un punto único de fallo.",
      },
      {
        term: "Sharding",
        termEs: "Sharding (fragmentación)",
        definition:
          "Splitting a database into smaller pieces (shards) distributed across multiple servers. Each shard holds a subset of the data. Enables horizontal scaling of databases.",
        definitionEs:
          "Dividir una base de datos en partes más pequeñas (shards) distribuidas entre varios servidores. Cada shard contiene un subconjunto de los datos. Permite escalar bases de datos horizontalmente.",
      },
      {
        term: "Replication",
        termEs: "Replicación",
        definition:
          "Copying data across multiple nodes. Improves read throughput and adds redundancy. Comes in leader-follower and multi-leader flavors.",
        definitionEs:
          "Copiar datos en varios nodos. Mejora el rendimiento de lectura y añade redundancia. Puede ser líder-seguidor o multi-líder.",
      },
    ],
  },
  {
    id: "networking",
    terms: [
      {
        term: "Load balancer",
        termEs: "Balanceador de carga",
        definition:
          "A component that distributes incoming traffic across multiple servers to prevent any single server from becoming a bottleneck. Can operate at Layer 4 (transport) or Layer 7 (application).",
        definitionEs:
          "Un componente que distribuye el tráfico entrante entre varios servidores para evitar que uno solo se convierta en un cuello de botella. Puede operar en la Capa 4 (transporte) o la Capa 7 (aplicación).",
      },
      {
        term: "L4 vs L7 load balancer",
        termEs: "Balanceador de carga L4 vs L7",
        definition:
          "L4 routes traffic based on IP and TCP/UDP port — fast but no content awareness. L7 routes based on HTTP headers, URLs, or cookies — slower but more flexible (e.g. routing /api to one pool and /static to another).",
        definitionEs:
          "L4 enruta el tráfico basándose en IP y puertos TCP/UDP: rápido pero sin conocimiento del contenido. L7 enruta según cabeceras HTTP, URLs o cookies: más lento pero más flexible (p.ej. enrutar /api a un pool y /static a otro).",
      },
      {
        term: "Reverse proxy",
        termEs: "Proxy inverso",
        definition:
          "A server that sits in front of your backend and forwards client requests to it. Provides SSL termination, load balancing, caching, and hides the internal topology from clients.",
        definitionEs:
          "Un servidor que se sitúa frente a tu backend y reenvía las peticiones de los clientes. Proporciona terminación SSL, balanceo de carga, caché y oculta la topología interna a los clientes.",
      },
      {
        term: "CDN (Content Delivery Network)",
        termEs: "CDN (Red de distribución de contenido)",
        definition:
          "A geographically distributed network of servers that cache static content close to users. Reduces latency for images, CSS, JS, and video by serving them from the nearest edge node.",
        definitionEs:
          "Una red de servidores distribuida geográficamente que almacena en caché contenido estático cerca de los usuarios. Reduce la latencia de imágenes, CSS, JS y vídeo sirviéndolos desde el nodo más cercano.",
      },
    ],
  },
  {
    id: "caching",
    terms: [
      {
        term: "Cache",
        termEs: "Caché",
        definition:
          "A fast, temporary storage layer that holds frequently accessed data so you don't have to recompute or re-fetch it. Common tools: Redis, Memcached.",
        definitionEs:
          "Una capa de almacenamiento temporal y rápida que guarda datos de acceso frecuente para no tener que recalcularlos o volver a obtenerlos. Herramientas comunes: Redis, Memcached.",
      },
      {
        term: "Cache eviction policy",
        termEs: "Política de evicción de caché",
        definition:
          "The rule that decides what to remove when the cache is full. LRU (Least Recently Used) removes the oldest-accessed item. LFU (Least Frequently Used) removes the item accessed least often.",
        definitionEs:
          "La regla que decide qué eliminar cuando la caché está llena. LRU (Least Recently Used) elimina el elemento al que hace más tiempo que no se accede. LFU (Least Frequently Used) elimina el elemento al que se accede con menos frecuencia.",
      },
      {
        term: "Cache invalidation",
        termEs: "Invalidación de caché",
        definition:
          "The process of marking or removing cached data when the underlying source changes. One of the two hard problems in computer science — getting it wrong causes stale data bugs.",
        definitionEs:
          "El proceso de marcar o eliminar datos en caché cuando cambia la fuente original. Uno de los dos problemas difíciles de la informática: hacerlo mal provoca bugs de datos desactualizados.",
      },
      {
        term: "Write-through vs write-back",
        termEs: "Write-through vs write-back",
        definition:
          "Write-through: data is written to cache and storage at the same time — consistent but slower. Write-back: data is written to cache first and synced to storage later — faster but risks data loss on crash.",
        definitionEs:
          "Write-through: los datos se escriben en caché y en almacenamiento al mismo tiempo: consistente pero más lento. Write-back: los datos se escriben primero en caché y se sincronizan con el almacenamiento después: más rápido pero con riesgo de pérdida de datos en caso de fallo.",
      },
    ],
  },
  {
    id: "consistency",
    terms: [
      {
        term: "ACID",
        termEs: "ACID",
        definition:
          "Properties that guarantee reliable database transactions: Atomicity (all or nothing), Consistency (data stays valid), Isolation (transactions don't interfere), Durability (committed data survives crashes).",
        definitionEs:
          "Propiedades que garantizan transacciones de base de datos fiables: Atomicidad (todo o nada), Consistencia (los datos permanecen válidos), Aislamiento (las transacciones no interfieren), Durabilidad (los datos confirmados sobreviven a fallos).",
      },
      {
        term: "CAP theorem",
        termEs: "Teorema CAP",
        definition:
          "A distributed system can only guarantee two of three: Consistency (every read gets the latest write), Availability (every request gets a response), Partition tolerance (the system works despite network splits). In practice, partition tolerance is required, so the real choice is between C and A.",
        definitionEs:
          "Un sistema distribuido solo puede garantizar dos de tres: Consistencia (cada lectura obtiene la última escritura), Disponibilidad (cada petición recibe respuesta), Tolerancia a particiones (el sistema funciona a pesar de divisiones en la red). En la práctica, la tolerancia a particiones es necesaria, por lo que la elección real es entre C y A.",
      },
      {
        term: "Eventual consistency",
        termEs: "Consistencia eventual",
        definition:
          "All nodes will eventually converge to the same state, but reads may return stale data in the short term. Accepted in high-availability systems like DNS and shopping carts.",
        definitionEs:
          "Todos los nodos convergerán eventualmente al mismo estado, pero las lecturas pueden devolver datos desactualizados a corto plazo. Aceptado en sistemas de alta disponibilidad como DNS y carritos de compra.",
      },
      {
        term: "Strong consistency",
        termEs: "Consistencia fuerte",
        definition:
          "Any read always returns the result of the most recent write. Requires coordination between nodes, which adds latency. Required for financial transactions and inventory systems.",
        definitionEs:
          "Cualquier lectura siempre devuelve el resultado de la escritura más reciente. Requiere coordinación entre nodos, lo que añade latencia. Necesaria para transacciones financieras y sistemas de inventario.",
      },
    ],
  },
  {
    id: "reliability",
    terms: [
      {
        term: "Single Point of Failure (SPOF)",
        termEs: "Punto único de fallo (SPOF)",
        definition:
          "A component whose failure causes the entire system to go down. Interviewers expect you to identify and eliminate SPOFs by adding redundancy.",
        definitionEs:
          "Un componente cuyo fallo provoca la caída de todo el sistema. Los entrevistadores esperan que identifiques y elimines los SPOFs añadiendo redundancia.",
      },
      {
        term: "High availability (HA)",
        termEs: "Alta disponibilidad (HA)",
        definition:
          "A system designed to minimize downtime, typically expressed as a percentage (e.g. 99.9% uptime = ~8.7 hours of downtime per year). Achieved through redundancy, failover, and health checks.",
        definitionEs:
          "Un sistema diseñado para minimizar el tiempo de inactividad, normalmente expresado como porcentaje (p.ej. 99,9% de uptime = ~8,7 horas de inactividad al año). Se consigue mediante redundancia, failover y health checks.",
      },
      {
        term: "Rate limiting",
        termEs: "Limitación de velocidad (rate limiting)",
        definition:
          "Controlling the number of requests a client can make in a given time window. Protects the system from abuse, DDoS, and noisy neighbours. Common algorithms: token bucket, sliding window.",
        definitionEs:
          "Controlar el número de peticiones que un cliente puede hacer en un período de tiempo determinado. Protege el sistema de abusos, DDoS y vecinos ruidosos. Algoritmos comunes: token bucket, sliding window.",
      },
      {
        term: "Message queue",
        termEs: "Cola de mensajes",
        definition:
          "A buffer that decouples producers from consumers. Producers send messages without waiting for consumers to process them. Enables async processing and absorbs traffic spikes. Examples: Kafka, RabbitMQ, SQS.",
        definitionEs:
          "Un buffer que desacopla productores de consumidores. Los productores envían mensajes sin esperar a que los consumidores los procesen. Permite el procesamiento asíncrono y absorbe picos de tráfico. Ejemplos: Kafka, RabbitMQ, SQS.",
      },
    ],
  },
  {
    id: "interview-vocab",
    terms: [
      {
        term: "Tradeoff",
        termEs: "Compromiso (tradeoff)",
        definition:
          "Accepting a worse outcome in one dimension to get a better outcome in another. Every design decision involves tradeoffs. Using this word correctly signals seniority — always explain what you are giving up and what you gain.",
        definitionEs:
          "Aceptar un peor resultado en una dimensión para obtener un mejor resultado en otra. Cada decisión de diseño implica tradeoffs. Usar correctamente este término señala seniority: explica siempre qué sacrificas y qué ganas.",
      },
      {
        term: "Bottleneck",
        termEs: "Cuello de botella (bottleneck)",
        definition:
          "The component that limits the overall performance of the system. Identifying bottlenecks — and explaining how you would relieve them — is the core skill in a system design interview.",
        definitionEs:
          "El componente que limita el rendimiento general del sistema. Identificar los cuellos de botella y explicar cómo los aliviarías es la habilidad central en una entrevista de diseño de sistemas.",
      },
      {
        term: "Latency vs throughput",
        termEs: "Latencia vs rendimiento (throughput)",
        definition:
          "Latency is the time it takes to complete one operation (e.g. 50ms per request). Throughput is how many operations the system can handle per unit of time (e.g. 10,000 requests/second). Optimising for one often hurts the other.",
        definitionEs:
          "La latencia es el tiempo que tarda en completarse una operación (p.ej. 50ms por petición). El throughput es cuántas operaciones puede gestionar el sistema por unidad de tiempo (p.ej. 10.000 peticiones/segundo). Optimizar uno a menudo perjudica al otro.",
      },
      {
        term: "SLA / SLO / SLI",
        termEs: "SLA / SLO / SLI",
        definition:
          "SLI (Service Level Indicator): a metric you measure (e.g. error rate). SLO (Service Level Objective): the target for that metric (e.g. error rate < 0.1%). SLA (Service Level Agreement): the contractual commitment to the customer, with penalties if broken.",
        definitionEs:
          "SLI (Service Level Indicator): una métrica que mides (p.ej. tasa de errores). SLO (Service Level Objective): el objetivo para esa métrica (p.ej. tasa de errores < 0,1%). SLA (Service Level Agreement): el compromiso contractual con el cliente, con penalizaciones si se incumple.",
      },
      {
        term: "Idempotency",
        termEs: "Idempotencia",
        definition:
          "An operation is idempotent if calling it multiple times produces the same result as calling it once. Critical for retries and distributed systems — if a payment request is retried due to a network error, you don't want to charge the user twice.",
        definitionEs:
          "Una operación es idempotente si llamarla varias veces produce el mismo resultado que llamarla una vez. Fundamental para los reintentos y los sistemas distribuidos: si una petición de pago se reintenta por un error de red, no quieres cobrar al usuario dos veces.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "System Design Vocabulary Every Developer Should Know",
    subtitle:
      "The key concepts, terms, and tradeoffs that come up in every system design interview. Learn what they mean and how to use them confidently in English.",
    date: "April 30, 2026",
    labelTip: "Definition",
    sections: [
      {
        id: "scalability",
        name: "Scalability",
        description:
          "How the system grows to handle more users or data. Interviewers always ask about your approach to scaling — know the difference between horizontal and vertical, and when to use each.",
      },
      {
        id: "networking",
        name: "Networking and traffic",
        description:
          "Components that sit between the user and your servers. Understanding load balancers, proxies, and CDNs is expected for any mid-to-senior system design interview.",
      },
      {
        id: "caching",
        name: "Caching",
        description:
          "Caching is one of the most common techniques to improve performance. Know how to introduce it, where to place it, and — crucially — how to keep it consistent.",
      },
      {
        id: "consistency",
        name: "Data consistency",
        description:
          "Distributed systems force you to make explicit choices about consistency. These concepts come up constantly in database and storage design questions.",
      },
      {
        id: "reliability",
        name: "Reliability and availability",
        description:
          "Interviewers expect you to design systems that don't go down. Know how to spot and eliminate single points of failure, and how to handle async workloads.",
      },
      {
        id: "interview-vocab",
        name: "Interview vocabulary",
        description:
          "The words that separate a junior answer from a senior one. Using these terms correctly — and knowing what they imply — signals that you think in systems.",
      },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "System design vocabulary separates junior from senior answers in interviews: using these terms correctly signals that you think in systems.",
      "Horizontal scaling (adding more servers) vs. vertical scaling (making the server bigger): distinct concepts with very different cost and ceiling implications.",
      "CAP theorem: a distributed system can only guarantee two of three properties (Consistency, Availability, Partition tolerance) simultaneously.",
      "A load balancer distributes traffic across multiple servers: it is the standard entry point for high-availability systems.",
      "Caching, sharding, and rate limiting are the three most common scaling mechanisms asked about in system design interviews.",
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Vocabulario de diseño de sistemas que todo developer debería conocer",
    subtitle:
      "Los conceptos clave, términos y tradeoffs que aparecen en todas las entrevistas de diseño de sistemas. Aprende qué significan y cómo usarlos con confianza en inglés.",
    date: "30 de abril de 2026",
    labelTip: "Definición",
    sections: [
      {
        id: "scalability",
        name: "Escalabilidad",
        description:
          "Cómo crece el sistema para gestionar más usuarios o datos. Los entrevistadores siempre preguntan sobre tu enfoque para escalar: conoce la diferencia entre horizontal y vertical, y cuándo usar cada uno.",
      },
      {
        id: "networking",
        name: "Red y tráfico",
        description:
          "Componentes que se sitúan entre el usuario y tus servidores. Entender los balanceadores de carga, proxies y CDNs es lo esperado en cualquier entrevista de diseño de sistemas de nivel medio o senior.",
      },
      {
        id: "caching",
        name: "Caché",
        description:
          "La caché es una de las técnicas más comunes para mejorar el rendimiento. Sabe cómo introducirla, dónde colocarla y, sobre todo, cómo mantenerla consistente.",
      },
      {
        id: "consistency",
        name: "Consistencia de datos",
        description:
          "Los sistemas distribuidos te obligan a tomar decisiones explícitas sobre la consistencia. Estos conceptos aparecen constantemente en preguntas de diseño de bases de datos y almacenamiento.",
      },
      {
        id: "reliability",
        name: "Fiabilidad y disponibilidad",
        description:
          "Los entrevistadores esperan que diseñes sistemas que no fallen. Sabe cómo detectar y eliminar puntos únicos de fallo, y cómo gestionar cargas de trabajo asíncronas.",
      },
      {
        id: "interview-vocab",
        name: "Vocabulario para la entrevista",
        description:
          "Las palabras que separan una respuesta junior de una senior. Usar estos términos correctamente y saber lo que implican señala que piensas en sistemas.",
      },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El vocabulario de diseño de sistemas es lo que separa una respuesta junior de una senior en las entrevistas: usar estos términos correctamente señala que piensas en sistemas.",
      "Horizontal scaling (añadir más servidores) vs. vertical scaling (hacer el servidor más grande): son conceptos distintos con implicaciones de coste y límite muy diferentes.",
      "CAP theorem: un sistema distribuido solo puede garantizar dos de tres propiedades (Consistency, Availability, Partition tolerance) simultáneamente.",
      "Un load balancer distribuye el tráfico entre múltiples servidores: es el punto de entrada estándar para sistemas de alta disponibilidad.",
      "Caching, sharding y rate limiting son los tres mecanismos de escala más preguntados en entrevistas de diseño de sistemas.",
    ],
  },
} as const;

export default function SystemDesignVocabularyContent() {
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
            const terms = SECTIONS[i].terms;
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
                  {terms.map((item, j) => (
                    <div key={j} className="border border-gray-100 rounded-2xl p-6">
                      <p className="text-[20px] font-bold text-[#1a1a1a]">
                        {item.term}
                      </p>
                      {lang === "es" && (
                        <p className="text-[15px] text-neutral-400 italic mt-0.5 mb-3">
                          {item.termEs}
                        </p>
                      )}
                      <div className={`flex gap-2 items-start ${lang === "es" ? "" : "mt-3"}`}>
                        <span className="text-[12px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] shrink-0 mt-0.5">
                          {C.labelTip}:
                        </span>
                        <p className="text-[15px] text-neutral-500 leading-relaxed">
                          {lang === "es" ? item.definitionEs : item.definition}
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
                href="/coding-interviews"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Guide
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  Coding Interview Questions Every Developer Should Know
                </p>
              </Link>
              <Link
                href="/talking-about-code"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Guide
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  How to Talk About Code in English
                </p>
              </Link>
              <Link
                href="/coding-acronyms"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Vocabulary
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  Coding Acronyms Every Developer Should Know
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
