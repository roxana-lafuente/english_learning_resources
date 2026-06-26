"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type Term = {
  term: string;
  definition: string;
  example: string;
};

type Category = {
  id: string;
  terms: Term[];
};

// All definitions and examples are in English — they are the learning content.
const CATEGORIES: Category[] = [
  {
    id: "understanding-models",
    terms: [
      {
        term: "LLM (Large Language Model)",
        definition:
          "A type of AI model trained on large amounts of text data to understand and generate language. GPT-4, Claude, and Gemini are all LLMs.",
        example:
          "We're integrating an LLM into the support tool so it can draft replies from past ticket data.",
      },
      {
        term: "token",
        definition:
          "The basic unit an LLM processes. A token is roughly a word or word fragment. Models have limits on how many tokens they can handle at once.",
        example:
          "The response was cut off because we hit the token limit. We need to shorten the prompt.",
      },
      {
        term: "context window",
        definition:
          "The maximum amount of text (measured in tokens) a model can read and remember during a single interaction. Text outside the window is not seen by the model.",
        example:
          "The document is too long to fit in the context window. We'll need to chunk it before sending.",
      },
      {
        term: "parameter",
        definition:
          "A learned numerical value inside a model. More parameters generally means more capacity to learn, though not always better performance. Model sizes like '7B' or '70B' refer to billions of parameters.",
        example:
          "We're experimenting with a smaller 7B parameter model for the on-device use case — latency matters more than accuracy here.",
      },
      {
        term: "training",
        definition:
          "The process of teaching a model by exposing it to large amounts of data and adjusting its internal parameters to minimize errors.",
        example:
          "Pre-training a model from scratch is expensive. Most teams start from an existing checkpoint instead.",
      },
      {
        term: "fine-tuning",
        definition:
          "Further training a pre-trained model on a smaller, specific dataset to improve its performance on a particular task or domain.",
        example:
          "We fine-tuned the base model on three months of customer support tickets. The responses are much more on-brand now.",
      },
      {
        term: "foundation model",
        definition:
          "A large model trained on broad, general data that can be adapted for many downstream tasks. Most commercial LLMs are foundation models.",
        example:
          "We're building on top of a foundation model rather than training from scratch — that would take months and millions of dollars.",
      },
      {
        term: "multimodal",
        definition:
          "Describes a model that can process more than one type of input or output, such as text, images, audio, or video.",
        example:
          "We switched to a multimodal model so users can upload a screenshot and ask questions about it.",
      },
    ],
  },
  {
    id: "prompting-and-generation",
    terms: [
      {
        term: "prompt",
        definition:
          "The input you send to a model — a question, instruction, or piece of text — to get a response.",
        example:
          "The output was way off. I think the prompt needs to be more specific about the expected format.",
      },
      {
        term: "system prompt",
        definition:
          "Instructions given to a model before the conversation starts, used to set its behavior, tone, or constraints. Users usually do not see it.",
        example:
          "We set a system prompt that tells the model to always respond in the user's language and never discuss competitors.",
      },
      {
        term: "temperature",
        definition:
          "A setting between 0 and 1 (sometimes higher) that controls how random or creative a model's output is. Low temperature produces more predictable output; high temperature produces more varied output.",
        example:
          "For the code generation feature we're using temperature 0 — we want consistent, deterministic output.",
      },
      {
        term: "hallucination",
        definition:
          "When a model generates text that is confident and fluent but factually incorrect or completely made up.",
        example:
          "The model hallucinated a function that doesn't exist in the SDK. Always verify AI-generated code before shipping.",
      },
      {
        term: "few-shot prompting",
        definition:
          "A technique where you include a few examples of the desired input-output format in the prompt to guide the model's response.",
        example:
          "I used few-shot prompting with three example summaries and the output quality improved significantly.",
      },
      {
        term: "zero-shot",
        definition:
          "Asking a model to perform a task with no examples in the prompt, relying entirely on its pre-trained knowledge.",
        example:
          "Surprisingly, the zero-shot classification worked well enough that we didn't need to fine-tune.",
      },
      {
        term: "inference",
        definition:
          "The process of running a trained model to generate output from new input. This is what happens every time you call the API.",
        example:
          "Inference latency is our biggest bottleneck right now. We're caching common responses to reduce API calls.",
      },
      {
        term: "grounding",
        definition:
          "Connecting a model's output to verified, real-world data to reduce hallucinations and improve accuracy.",
        example:
          "We added grounding by pulling relevant docs from our database before every request. Hallucinations dropped noticeably.",
      },
    ],
  },
  {
    id: "building-with-ai",
    terms: [
      {
        term: "RAG (Retrieval-Augmented Generation)",
        definition:
          "A technique that combines a search step with generation: relevant documents are retrieved from a database and added to the prompt so the model can answer based on real data.",
        example:
          "We implemented RAG so the assistant can answer questions about our internal documentation without retraining the model.",
      },
      {
        term: "embedding",
        definition:
          "A numerical representation of text (or images or audio) as a list of numbers, called a vector. Similar content produces similar embeddings, making them useful for search and comparison.",
        example:
          "We generate embeddings for every support ticket and store them so we can find semantically similar past issues.",
      },
      {
        term: "vector database",
        definition:
          "A database optimized for storing and searching embeddings by similarity rather than exact matches.",
        example:
          "We're using a vector database to power the semantic search — users can find docs even if they don't use the exact keyword.",
      },
      {
        term: "agent",
        definition:
          "An AI system that can take a sequence of actions — such as calling tools, browsing the web, or writing files — to complete a goal, rather than just generating a single response.",
        example:
          "We built an agent that reads the error log, searches the codebase, and opens a draft PR with a fix.",
      },
      {
        term: "tool use (function calling)",
        definition:
          "A model capability that allows it to call external functions or APIs during generation, such as looking up data or running code.",
        example:
          "We enabled tool use so the assistant can query our database directly instead of relying on information from the prompt.",
      },
      {
        term: "guardrails",
        definition:
          "Rules, filters, or checks applied to model input or output to prevent harmful, off-topic, or policy-violating responses.",
        example:
          "We added guardrails to block any response that mentions a competitor's product by name.",
      },
      {
        term: "latency",
        definition:
          "The time it takes for a model to produce a response after receiving a request. A key performance metric for AI-powered features.",
        example:
          "Latency is too high for a real-time chat feature. We're looking at smaller models and streaming responses.",
      },
      {
        term: "agentic",
        definition:
          "Describes AI systems or workflows where the model operates autonomously over multiple steps, making decisions and taking actions without a human approving each one.",
        example:
          "The agentic pipeline handles the whole release notes workflow: it reads the diff, groups changes, and drafts the document.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "AI Vocabulary Every Developer Should Know",
    subtitle:
      "AI has introduced a wave of new terminology that now appears in job descriptions, technical interviews, architecture discussions, and everyday team conversations. This guide explains the most important terms clearly, with real examples from software development work.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "LLM (Large Language Model) is the category that includes GPT-4, Claude, and Gemini.",
      "Hallucination means the model generates confident but factually incorrect content. Always verify AI-generated code.",
      "RAG (Retrieval-Augmented Generation) reduces hallucinations by grounding answers in real documents.",
      "The context window is the maximum text a model can read at once. Text outside it is invisible to the model.",
      "Fine-tuning changes the model permanently; RAG adds context at runtime without modifying the model.",
    ],
    categories: [
      {
        id: "understanding-models",
        name: "Understanding models",
        description:
          "The foundational terms you need to discuss what AI models are, how they are built, and what makes them different from one another.",
      },
      {
        id: "prompting-and-generation",
        name: "Prompting and generation",
        description:
          "Vocabulary for working with a model's input and output: how to instruct it, what can go wrong, and how to control its behavior.",
      },
      {
        id: "building-with-ai",
        name: "Building with AI",
        description:
          "The technical concepts that come up when integrating AI capabilities into a product or workflow.",
      },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Vocabulario de IA que todo developer debería conocer",
    subtitle:
      "La IA ha introducido una ola de terminología nueva que ahora aparece en descripciones de trabajo, entrevistas técnicas, discusiones de arquitectura y conversaciones cotidianas del equipo. Esta guía explica los términos más importantes con claridad y con ejemplos reales del trabajo de desarrollo de software.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "LLM (Large Language Model) es la categoría que incluye GPT-4, Claude y Gemini.",
      "Hallucination significa que el modelo genera contenido con confianza pero factualmente incorrecto. Verifica siempre el código generado por IA.",
      "RAG (Retrieval-Augmented Generation) reduce las alucinaciones fundamentando las respuestas en documentos reales.",
      "La ventana de contexto es el máximo texto que un modelo puede leer a la vez. El texto fuera de ella es invisible para el modelo.",
      "El fine-tuning cambia el modelo de forma permanente; RAG añade contexto en tiempo de ejecución sin modificar el modelo.",
    ],
    categories: [
      {
        id: "understanding-models",
        name: "Entender los modelos",
        description:
          "Los términos fundamentales que necesitas para hablar sobre qué son los modelos de IA, cómo se construyen y qué los diferencia entre sí.",
      },
      {
        id: "prompting-and-generation",
        name: "Prompting y generación",
        description:
          "Vocabulario para trabajar con la entrada y salida de un modelo: cómo instruirlo, qué puede salir mal y cómo controlar su comportamiento.",
      },
      {
        id: "building-with-ai",
        name: "Construir con IA",
        description:
          "Los conceptos técnicos que surgen al integrar capacidades de IA en un producto o flujo de trabajo.",
      },
    ],
  },
} as const;

export default function AIVocabularyContent() {
  const { lang } = useLang();
  const C = content[lang];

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
            <p className="text-[14px] text-neutral-500 mb-6">April 21, 2026</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 !mt-0 !mb-0">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-neutral-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {C.categories.map((cat, i) => {
            const shared = CATEGORIES[i];
            return (
              <section key={cat.id} id={cat.id}>
                <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-3">
                  {cat.name}
                </h2>
                <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
                  {cat.description}
                </p>

                <div className="space-y-6">
                  {shared.terms.map((item) => (
                    <div
                      key={item.term}
                      className="border border-gray-100 rounded-2xl p-6"
                    >
                      <p className="text-[18px] font-extrabold text-[#1a1a1a] mb-3">
                        {item.term}
                      </p>
                      <p className="text-[15px] text-neutral-700 mb-4">
                        {item.definition}
                      </p>
                      <p className="text-[15px] text-neutral-500 italic border-l-4 border-[rgb(255,55,1)] pl-4">
                        &ldquo;{item.example}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="rounded-2xl bg-neutral-800 border border-neutral-700 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16">
            <div className="flex-1">
              <p className="text-[15px] font-bold text-white mb-1">Practice this vocabulary for free</p>
              <p className="text-[14px] text-neutral-400">Interactive exercises with real developer scenarios. No account required.</p>
            </div>
            <Link href="/practice" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Start free practice →
            </Link>
          </div>

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/coding-acronyms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Coding Acronyms Every Developer Should Know</p>
              </Link>
              <Link href="/talking-about-code" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-neutral-900">How to Talk About Code in English</p>
              </Link>
              <Link href="/idioms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">English Idioms Used in Tech Teams</p>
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
