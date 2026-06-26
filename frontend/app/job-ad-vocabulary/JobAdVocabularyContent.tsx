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
    id: "project",
    terms: [
      {
        term: "Greenfield project",
        termEs: "Proyecto greenfield",
        definition:
          "A brand-new codebase with no existing code or constraints. You get to make the architecture decisions from scratch. Often used as a selling point in job ads because it sounds exciting.",
        definitionEs:
          "Una base de código nueva, sin código previo ni restricciones. Tomas las decisiones de arquitectura desde cero. Aparece a menudo en ofertas como reclamo porque suena atractivo.",
      },
      {
        term: "Brownfield project",
        termEs: "Proyecto brownfield",
        definition:
          "The opposite of greenfield: an existing codebase you have to work within. You inherit decisions, dependencies, and tech debt. Most real jobs are brownfield, even when the ad doesn't say so.",
        definitionEs:
          "Lo contrario de greenfield: una base de código existente con la que tienes que trabajar. Heredas decisiones, dependencias y deuda técnica. La mayoría de los trabajos reales son brownfield, aunque el anuncio no lo diga.",
      },
      {
        term: "Legacy code",
        termEs: "Código legacy",
        definition:
          "Older code that is still in production and often hard to change. \"Working with legacy code\" in an ad usually means you'll spend time understanding and refactoring code someone else wrote years ago.",
        definitionEs:
          "Código antiguo que sigue en producción y suele ser difícil de cambiar. \"Trabajar con código legacy\" en un anuncio normalmente significa que pasarás tiempo entendiendo y refactorizando código que otros escribieron hace años.",
      },
      {
        term: "Monorepo / Polyrepo",
        termEs: "Monorepo / Polyrepo",
        definition:
          "Monorepo: a single repository that holds many projects or services. Polyrepo: each project lives in its own repository. The ad telling you which one is in use signals the size and complexity of the engineering setup.",
        definitionEs:
          "Monorepo: un único repositorio que contiene muchos proyectos o servicios. Polyrepo: cada proyecto vive en su propio repositorio. Que el anuncio te diga cuál se usa indica el tamaño y complejidad del entorno de ingeniería.",
      },
      {
        term: "Full-stack / Front-end / Back-end",
        termEs: "Full-stack / Front-end / Back-end",
        definition:
          "Front-end means the UI side (browser, mobile). Back-end means servers, APIs, and databases. Full-stack means both. \"Full-stack\" in a small company often translates to \"you'll do whatever is needed.\"",
        definitionEs:
          "Front-end es la parte de la interfaz (navegador, móvil). Back-end son servidores, APIs y bases de datos. Full-stack es ambas. \"Full-stack\" en una empresa pequeña suele traducirse a \"harás lo que haga falta\".",
      },
    ],
  },
  {
    id: "role",
    terms: [
      {
        term: "IC (Individual Contributor)",
        termEs: "IC (colaborador individual)",
        definition:
          "An engineer who builds and ships, as opposed to a manager who leads people. Most senior engineers stay on the IC track: senior, staff, principal. \"IC role\" in an ad means no people management.",
        definitionEs:
          "Una persona ingeniera que construye y entrega producto, en contraposición a quien gestiona personas. La mayoría de seniors se quedan en la vía IC: senior, staff, principal. \"IC role\" en un anuncio significa que no gestionarás personas.",
      },
      {
        term: "Tech lead",
        termEs: "Tech lead",
        definition:
          "A senior IC who guides the technical direction of a team. Still hands-on with code most of the time. Usually a senior or staff engineer with extra responsibility, not a separate job level.",
        definitionEs:
          "Una persona senior en la vía IC que guía la dirección técnica de un equipo. Sigue siendo hands-on con el código la mayor parte del tiempo. Suele ser un senior o staff con responsabilidad extra, no un nivel separado.",
      },
      {
        term: "Staff / Principal engineer",
        termEs: "Staff / Principal engineer",
        definition:
          "Levels above senior on the IC track. Staff engineers influence one or two teams; principals shape entire orgs or company-wide systems. Job ads at these levels emphasize scope, ambiguity, and cross-team impact.",
        definitionEs:
          "Niveles por encima de senior en la vía IC. Los staff engineers influyen en uno o dos equipos; los principal moldean organizaciones enteras o sistemas a nivel de empresa. Los anuncios a estos niveles enfatizan el alcance, la ambigüedad y el impacto entre equipos.",
      },
      {
        term: "EM (Engineering Manager)",
        termEs: "EM (Engineering Manager)",
        definition:
          "Manages a team of engineers: hiring, performance, career growth, planning. Most EMs do little to no coding. \"Player-coach\" or \"hybrid EM\" means they still ship some code, but it is fading in larger companies.",
        definitionEs:
          "Gestiona un equipo de ingenieros: contratación, desempeño, crecimiento profesional, planificación. La mayoría de EMs apenas programan. \"Player-coach\" o \"hybrid EM\" significa que aún escriben algo de código, pero esto es cada vez menos común en empresas grandes.",
      },
    ],
  },
  {
    id: "work-mode",
    terms: [
      {
        term: "Remote / Hybrid / On-site",
        termEs: "Remote / Hybrid / On-site",
        definition:
          "Remote: you work from anywhere. Hybrid: a mix, often two to three days a week in the office. On-site (or in-office): expected at a physical office every working day. Always check the time-zone requirement, not just the label.",
        definitionEs:
          "Remote: trabajas desde donde quieras. Hybrid: una mezcla, normalmente dos o tres días por semana en la oficina. On-site (o in-office): se espera que estés en una oficina física cada día laborable. Mira siempre el requisito de huso horario, no solo la etiqueta.",
      },
      {
        term: "Distributed team",
        termEs: "Equipo distribuido",
        definition:
          "A team where members live and work in multiple cities or countries. Implies remote-friendly tooling and async communication. Different from \"remote\" — a remote employee can still be on a co-located team.",
        definitionEs:
          "Un equipo cuyos miembros viven y trabajan en varias ciudades o países. Implica herramientas y comunicación asíncrona. Distinto de \"remote\": una persona remota puede pertenecer a un equipo co-localizado.",
      },
      {
        term: "Async-first",
        termEs: "Async-first",
        definition:
          "A culture where writing things down beats jumping on calls. Decisions happen in documents and threads instead of meetings. A signal that the company takes distributed work seriously.",
        definitionEs:
          "Una cultura en la que escribir las cosas tiene más peso que hacer llamadas. Las decisiones se toman en documentos e hilos en lugar de en reuniones. Una señal de que la empresa se toma en serio el trabajo distribuido.",
      },
      {
        term: "Contract / Full-time / Perm",
        termEs: "Contract / Full-time / Perm",
        definition:
          "Full-time and permanent (\"perm\") usually mean an employee role with benefits. Contract means a fixed-term engagement, often through an agency, with higher hourly rate but no benefits or job security.",
        definitionEs:
          "Full-time y permanente (\"perm\") suelen significar un puesto de empleado con beneficios. Contract significa una relación con duración limitada, a menudo a través de una agencia, con mayor tarifa por hora pero sin beneficios ni seguridad laboral.",
      },
      {
        term: "Visa sponsorship",
        termEs: "Patrocinio de visado",
        definition:
          "The company will help you get a work visa to relocate. \"No sponsorship available\" means they will only hire candidates who already have the right to work in the country. Check this before applying internationally.",
        definitionEs:
          "La empresa te ayudará a conseguir el visado de trabajo para mudarte. \"No sponsorship available\" significa que solo contratarán a candidatos que ya tengan permiso para trabajar en el país. Compruébalo antes de aplicar al extranjero.",
      },
    ],
  },
  {
    id: "comp",
    terms: [
      {
        term: "Base salary",
        termEs: "Salario base",
        definition:
          "The fixed cash amount you earn per year, before bonus, equity, or benefits. The number recruiters usually quote first.",
        definitionEs:
          "La cantidad fija en efectivo que ganas al año, antes de bonus, equity o beneficios. Es la cifra que los recruiters suelen citar primero.",
      },
      {
        term: "OTE (On-Target Earnings)",
        termEs: "OTE (ganancias al cumplir objetivos)",
        definition:
          "Total expected yearly earnings if you hit 100% of your targets. Common in sales-adjacent roles. \"OTE $200k\" usually breaks down into a lower base plus variable commission, not a $200k guaranteed salary.",
        definitionEs:
          "Total de ganancias anuales esperadas si cumples el 100% de tus objetivos. Habitual en roles cercanos a ventas. \"OTE 200k$\" normalmente se desglosa en una base más baja más una comisión variable, no en un salario garantizado de 200k$.",
      },
      {
        term: "RSUs (Restricted Stock Units)",
        termEs: "RSUs (acciones restringidas)",
        definition:
          "Company shares granted to you over time. They are not yours until they vest. Public-company RSUs are easy to value and sell; private-company RSUs depend on a future liquidity event.",
        definitionEs:
          "Acciones de la empresa que se te conceden a lo largo del tiempo. No son tuyas hasta que se consolidan (vest). Las RSUs de una empresa cotizada son fáciles de valorar y vender; las de una empresa privada dependen de un evento de liquidez futuro.",
      },
      {
        term: "Vesting and cliff",
        termEs: "Vesting y cliff",
        definition:
          "Vesting is the schedule on which equity becomes yours, often four years. Cliff is the minimum time you must stay before any equity vests, usually one year. Leave before the cliff and you walk away with zero shares.",
        definitionEs:
          "Vesting es el calendario por el que la equity pasa a ser tuya, normalmente cuatro años. Cliff es el tiempo mínimo que debes permanecer antes de que se consolide algo, normalmente un año. Si te vas antes del cliff, te quedas con cero acciones.",
      },
      {
        term: "Equity refresh",
        termEs: "Refresco de equity",
        definition:
          "An extra grant of shares given after your initial grant starts vesting, so your total comp doesn't drop off a cliff in year four or five. Worth asking about in any role with significant equity.",
        definitionEs:
          "Una concesión adicional de acciones que se otorga después de que la inicial empieza a consolidarse, para que tu compensación total no se desplome en el año cuatro o cinco. Vale la pena preguntar por esto en cualquier puesto con equity importante.",
      },
    ],
  },
  {
    id: "requirements",
    terms: [
      {
        term: "Must-have vs Nice-to-have",
        termEs: "Must-have vs Nice-to-have",
        definition:
          "Must-haves are non-negotiable requirements; nice-to-haves are bonus skills. In practice, most companies will still consider you if you cover the must-haves and a couple of nice-to-haves — do not self-reject.",
        definitionEs:
          "Los must-haves son requisitos innegociables; los nice-to-haves son extras. En la práctica, la mayoría de empresas te considerarán igual si cumples los must-haves y un par de nice-to-haves: no te auto-descartes.",
      },
      {
        term: "Hands-on experience",
        termEs: "Experiencia hands-on",
        definition:
          "Active, direct experience writing code or operating the system, as opposed to having watched someone else do it. \"5 years of hands-on Python\" is stricter than \"5 years of exposure to Python.\"",
        definitionEs:
          "Experiencia activa y directa escribiendo código u operando el sistema, no haber visto a otra persona hacerlo. \"5 years of hands-on Python\" es más estricto que \"5 years of exposure to Python\".",
      },
      {
        term: "Proficient in / Familiarity with",
        termEs: "Proficient in / Familiarity with",
        definition:
          "\"Proficient\" implies real working knowledge — you can build something from scratch in it. \"Familiarity\" is much weaker — you have used it enough to be productive with help. The wording is a clue to how strict the requirement really is.",
        definitionEs:
          "\"Proficient\" implica conocimiento real de trabajo: puedes construir algo desde cero con ello. \"Familiarity\" es mucho más débil: lo has usado lo suficiente para ser productivo con ayuda. Las palabras son una pista de lo estricto que es el requisito.",
      },
      {
        term: "Working in an agile environment",
        termEs: "Trabajar en un entorno ágil",
        definition:
          "Code for: we run standups, sprints, and retros, and you should be comfortable with iterative delivery. Almost every modern tech company will claim this — the implementation varies wildly.",
        definitionEs:
          "Significa: hacemos standups, sprints y retros, y debes sentirte cómodo con entregas iterativas. Casi cualquier empresa tech moderna lo afirmará: la implementación varía muchísimo.",
      },
      {
        term: "CI/CD, DevOps, observability",
        termEs: "CI/CD, DevOps, observabilidad",
        definition:
          "CI/CD is automated test and deploy pipelines. DevOps means engineers also operate what they build. Observability covers logs, metrics, and traces so you can debug in production. Listed when the team owns its own infrastructure.",
        definitionEs:
          "CI/CD son pipelines automatizados de test y despliegue. DevOps significa que los ingenieros también operan lo que construyen. Observability cubre logs, métricas y trazas para poder depurar en producción. Aparece cuando el equipo gestiona su propia infraestructura.",
      },
    ],
  },
  {
    id: "hiring",
    terms: [
      {
        term: "Recruiter screen",
        termEs: "Recruiter screen",
        definition:
          "The first call with a recruiter. They confirm your background, salary expectations, and visa status. Not yet a technical interview — it is a filter to make sure the basics line up before involving engineers.",
        definitionEs:
          "La primera llamada con un recruiter. Confirman tu trayectoria, expectativas salariales y situación de visado. Aún no es una entrevista técnica: es un filtro para asegurar que lo básico encaja antes de involucrar a ingenieros.",
      },
      {
        term: "Take-home assignment",
        termEs: "Take-home (prueba para casa)",
        definition:
          "A coding project you complete on your own time, then submit and walk through with the team. Common at small companies. Pros: less stressful than live coding. Cons: can eat a weekend.",
        definitionEs:
          "Un proyecto de programación que completas en tu tiempo y luego presentas al equipo. Habitual en empresas pequeñas. Pros: menos estresante que el live coding. Contras: te puede ocupar un fin de semana.",
      },
      {
        term: "Behavioral interview",
        termEs: "Entrevista conductual",
        definition:
          "Questions about how you have handled situations: conflict, ambiguity, leadership, failure. Answers are expected in STAR format (Situation, Task, Action, Result). Almost always present at senior+ levels.",
        definitionEs:
          "Preguntas sobre cómo has gestionado situaciones: conflicto, ambigüedad, liderazgo, fracaso. Se esperan respuestas en formato STAR (Situación, Tarea, Acción, Resultado). Aparece casi siempre a partir de senior.",
      },
      {
        term: "Onsite / Loop",
        termEs: "Onsite / Loop",
        definition:
          "The final round: four to six back-to-back interviews in a single day, covering coding, system design, behavioral, and team fit. Called \"onsite\" even when done remotely.",
        definitionEs:
          "La ronda final: cuatro a seis entrevistas consecutivas en un mismo día, que cubren coding, diseño de sistemas, conductual y encaje con el equipo. Se sigue llamando \"onsite\" aunque se haga de forma remota.",
      },
      {
        term: "Levelling / Down-levelling",
        termEs: "Levelling / Down-levelling",
        definition:
          "How the company decides which title and salary band to offer you. Down-levelling means they offer you a step below what you applied for. Usually a signal that one of your interviews scored borderline.",
        definitionEs:
          "Cómo decide la empresa qué título y banda salarial ofrecerte. Down-levelling significa que te ofrecen un escalón por debajo del que solicitaste. Suele indicar que una de tus entrevistas obtuvo una puntuación en el límite.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Job Ad Vocabulary Every Developer Should Know",
    subtitle:
      "The words you keep running into on LinkedIn and tech job boards. Learn what greenfield, IC, OTE, RSUs, and vesting actually mean so the next time you read a job ad, nothing is in code.",
    date: "May 13, 2026",
    labelTip: "Definition",
    sections: [
      {
        id: "project",
        name: "Project and codebase",
        description:
          "The first thing a job ad tries to sell you on is the codebase itself. These terms tell you how much you'll be building from scratch and how much you'll be picking up after someone else.",
      },
      {
        id: "role",
        name: "Role and seniority",
        description:
          "Titles vary by company, but the underlying ladder is similar everywhere. Knowing the difference between IC, tech lead, staff, and EM helps you target the right openings and read seniority signals correctly.",
      },
      {
        id: "work-mode",
        name: "Work mode and arrangement",
        description:
          "Where, when, and how you work. The labels look similar across job ads but mean very different things in practice — pay attention to the small print on time zones, contract type, and visa sponsorship.",
      },
      {
        id: "comp",
        name: "Compensation and equity",
        description:
          "Total comp is rarely just base salary. The vocabulary around equity, vesting, and on-target earnings can make or break an offer, especially with US companies.",
      },
      {
        id: "requirements",
        name: "Requirements and skills",
        description:
          "How requirements are worded is a strong signal about how strictly the company will enforce them. Learn the difference between hands-on, proficient, and familiarity so you can read between the lines.",
      },
      {
        id: "hiring",
        name: "Hiring process",
        description:
          "Tech job ads often describe their interview loop briefly: \"recruiter screen, technical screen, onsite\". Knowing what each stage actually involves helps you prepare and avoid surprises.",
      },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Greenfield, IC, OTE, RSUs, and vesting cliff are standard terms in English-language tech job ads: not knowing them puts you at a disadvantage before the first call.",
      "OTE (On-Target Earnings) is always higher than base salary: it includes bonuses you receive only if you hit specific targets.",
      "A vesting cliff means you receive nothing until you have been at the company for a set period, usually one year.",
      "Requirements labeled 'hands-on', 'proficient', or 'familiarity with' signal very different levels of expected expertise.",
      "Async-first and IC roles have specific implications for how you work: understand them before accepting an offer.",
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Vocabulario de ofertas de empleo que todo developer debería conocer",
    subtitle:
      "Las palabras con las que te encuentras una y otra vez en LinkedIn y en portales de empleo. Aprende qué significan greenfield, IC, OTE, RSUs y vesting para que la próxima oferta no esté escrita en clave.",
    date: "13 de mayo de 2026",
    labelTip: "Definición",
    sections: [
      {
        id: "project",
        name: "Proyecto y codebase",
        description:
          "Lo primero que intenta venderte una oferta es la propia base de código. Estos términos te dicen cuánto vas a construir desde cero y cuánto vas a recoger de alguien que estuvo antes.",
      },
      {
        id: "role",
        name: "Rol y seniority",
        description:
          "Los títulos varían por empresa, pero la escalera es parecida en casi todas partes. Saber la diferencia entre IC, tech lead, staff y EM te ayuda a apuntar a las ofertas adecuadas y a leer correctamente las señales de seniority.",
      },
      {
        id: "work-mode",
        name: "Modalidad y tipo de contrato",
        description:
          "Dónde, cuándo y cómo trabajas. Las etiquetas son parecidas entre ofertas, pero en la práctica significan cosas muy distintas: presta atención a la letra pequeña sobre husos horarios, tipo de contrato y patrocinio de visado.",
      },
      {
        id: "comp",
        name: "Compensación y equity",
        description:
          "La compensación total rara vez es solo salario base. El vocabulario en torno a equity, vesting y on-target earnings puede hacer o deshacer una oferta, sobre todo con empresas estadounidenses.",
      },
      {
        id: "requirements",
        name: "Requisitos y skills",
        description:
          "Cómo están redactados los requisitos es una pista clara sobre lo estricta que será la empresa. Aprende la diferencia entre hands-on, proficient y familiarity para leer entre líneas.",
      },
      {
        id: "hiring",
        name: "Proceso de selección",
        description:
          "Las ofertas tech describen brevemente su proceso: \"recruiter screen, technical screen, onsite\". Saber qué implica cada fase te ayuda a prepararte y a evitar sorpresas.",
      },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Greenfield, IC, OTE, RSUs y vesting cliff son términos estándar en las ofertas de empleo tech en inglés: no conocerlos te pone en desventaja antes de la primera llamada.",
      "El OTE (On-Target Earnings) siempre es mayor que el salario base: incluye bonos que solo cobras si alcanzas objetivos específicos.",
      "El vesting cliff significa que no recibes nada hasta que llevas un tiempo fijo en la empresa, normalmente un año.",
      "Los requisitos etiquetados como 'hands-on', 'proficient' o 'familiarity with' señalan niveles de experiencia muy diferentes.",
      "Los roles async-first y IC tienen implicaciones específicas sobre cómo trabajas: entiéndelas antes de aceptar una oferta.",
    ],
  },
} as const;

export default function JobAdVocabularyContent() {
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
                href="/system-design-vocabulary"
                className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
              >
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                  Vocabulary
                </p>
                <p className="text-[15px] font-semibold text-neutral-900">
                  System Design Vocabulary Every Developer Should Know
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
