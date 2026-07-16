"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang, useT } from "@/lib/i18n";
import Link from "next/link";

export default function BlogContent() {
  const T = useT();
  const { lang } = useLang();

  const POSTS = [
    {
      slug: "/cefr",
      title: T.footer.cefrLevels,
      description: T.blog.cefrDescription,
      tag: T.blog.tagGuide,
      date: "2026-04-21",
    },
    {
      slug: "/scrum",
      title: T.footer.scrumGuide,
      description: T.blog.scrumDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-04-21",
    },
    {
      slug: "/verb-tenses",
      title: T.blog.verbTensesTitle,
      description: T.blog.verbTensesDescription,
      tag: T.blog.tagGrammar,
      date: "2026-04-21",
    },
    {
      slug: "/coding-acronyms",
      title: T.blog.codingAcronymsTitle,
      description: T.blog.codingAcronymsDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-04-21",
    },
    {
      slug: "/phrasal-verbs",
      title: T.blog.phrasalVerbsTitle,
      description: T.blog.phrasalVerbsDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-04-21",
    },
    {
      slug: "/idioms",
      title: T.blog.idiomsTitle,
      description: T.blog.idiomsDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-04-21",
    },
    {
      slug: "/ai-vocabulary",
      title: T.blog.aiVocabularyTitle,
      description: T.blog.aiVocabularyDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-04-21",
    },
    {
      slug: "/talking-about-code",
      title: T.blog.talkingAboutCodeTitle,
      description: T.blog.talkingAboutCodeDescription,
      tag: T.blog.tagGuide,
      date: "2026-04-21",
    },
    {
      slug: "/coding-interviews",
      title: T.blog.codingInterviewsTitle,
      description: T.blog.codingInterviewsDescription,
      tag: T.blog.tagGuide,
      date: "2026-04-30",
    },
    {
      slug: "/system-design-vocabulary",
      title: T.blog.systemDesignVocabularyTitle,
      description: T.blog.systemDesignVocabularyDescription,
      tag: T.blog.tagGuide,
      date: "2026-04-30",
    },
    {
      slug: "/job-ad-vocabulary",
      title: T.blog.jobAdVocabularyTitle,
      description: T.blog.jobAdVocabularyDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-05-13",
    },
    {
      slug: "/english-for-developers",
      title: T.blog.englishForDevelopersTitle,
      description: T.blog.englishForDevelopersDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-09",
    },
    {
      slug: "/codigos-en-ingles",
      title: T.blog.codigosEnInglesTitle,
      description: T.blog.codigosEnInglesDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-06-10",
    },
    {
      slug: "/cefr-for-developers",
      title: T.blog.cefrForDevelopersTitle,
      description: T.blog.cefrForDevelopersDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-11",
    },
    {
      slug: "/code-review-comments",
      title: T.blog.codeReviewCommentsTitle,
      description: T.blog.codeReviewCommentsDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-13",
    },
    {
      slug: "/emails-in-english",
      title: T.blog.emailsInEnglishTitle,
      description: T.blog.emailsInEnglishDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-14",
    },
    {
      slug: "/standup-phrases",
      title: T.blog.standupPhrasesTitle,
      description: T.blog.standupPhrasesDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-06-12",
    },
    {
      slug: "/solid-principles",
      title: T.blog.solidPrinciplesTitle,
      description: T.blog.solidPrinciplesDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-15",
    },
    {
      slug: "/ingles-para-programadores",
      title: T.blog.inglesProgramadoresTitle,
      description: T.blog.inglesProgramadoresDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-16",
    },
    {
      slug: "/como-explicar-un-bug",
      title: T.blog.comoExplicarUnBugTitle,
      description: T.blog.comoExplicarUnBugDescription,
      tag: T.blog.tagGuide,
      date: "2026-05-20",
    },
    {
      slug: "/one-on-one-en-ingles",
      title: T.blog.oneOnOneEnInglesTitle,
      description: T.blog.oneOnOneEnInglesDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-16",
    },
    {
      slug: "/duolingo-ingles-tecnico",
      title: T.blog.duolingoInglesTecnicoTitle,
      description: T.blog.duolingoInglesTecnicoDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-17",
    },
    {
      slug: "/negotiating-deadlines-in-english",
      title: T.blog.negotiatingDeadlinesTitle,
      description: T.blog.negotiatingDeadlinesDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-18",
    },
    {
      slug: "/behavioral-interview-questions",
      title: T.blog.behavioralInterviewQuestionsTitle,
      description: T.blog.behavioralInterviewQuestionsDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-19",
    },
    {
      slug: "/technical-interview-questions",
      title: T.blog.technicalInterviewQuestionsTitle,
      description: T.blog.technicalInterviewQuestionsDescription,
      tag: T.blog.tagGuide,
      date: "2026-06-20",
    },
    {
      slug: "/ingles-para-el-standup",
      title: T.blog.inglesParaElStandupTitle,
      description: T.blog.inglesParaElStandupDescription,
      tag: T.blog.tagGuide,
      date: "2026-07-15",
    },
    {
      slug: "/emails-de-trabajo-de-programadores-en-ingles",
      title: T.blog.emailsDeTrabajoTitle,
      description: T.blog.emailsDeTrabajoDescription,
      tag: T.blog.tagGuide,
      date: "2026-07-15",
    },
    {
      slug: "/expresiones-tecnicas-programacion-en-ingles",
      title: T.blog.expresionesTecnicasTitle,
      description: T.blog.expresionesTecnicasDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-07-15",
    },
    {
      slug: "/entrevistas-tecnicas-programacion-en-ingles",
      title: T.blog.entrevistasTecnicasTitle,
      description: T.blog.entrevistasTecnicasDescription,
      tag: T.blog.tagGuide,
      date: "2026-07-15",
    },
    {
      slug: "/ingles-tecnico-para-programadores",
      title: T.blog.inglesTecnicoProgramadoresTitle,
      description: T.blog.inglesTecnicoProgramadoresDescription,
      tag: T.blog.tagVocabulary,
      date: "2026-07-16",
    },
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{T.blog.heading}</h1>
          <p className="text-lg text-gray-500 mb-12">{T.blog.subheading}</p>

          <ul className="space-y-8">
            {POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={post.slug}
                  className="group block border border-gray-100 rounded-2xl p-7 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] bg-orange-50 px-3 py-1 rounded-full">
                      {post.tag}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(post.date + "T00:00:00").toLocaleDateString(lang === "es" ? "es-ES" : "en-US", { year: "numeric", month: "long", day: "numeric" })}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 group-hover:text-[rgb(255,55,1)] transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed">{post.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
