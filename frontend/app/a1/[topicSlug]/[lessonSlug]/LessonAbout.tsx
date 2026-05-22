import Link from "next/link";
import type { LessonExercise } from "./page";

interface LessonAboutProps {
  topicSlug: string;
  lessonSlug: string;
  topicTitle: string;
  lessonTitle: string;
  exerciseCount: number;
  exercises: LessonExercise[];
  locale: string;
}

const EXERCISE_TYPE_LABEL: Record<string, string> = {
  vocabulary: "Vocabulary",
  fill_gap: "Fill the gap",
  multiple_choice: "Multiple choice",
  reading: "Reading comprehension",
  listen_and_type: "Listening comprehension",
  listen_and_repeat: "Listen and repeat",
  listen_and_fill_gap: "Listen and fill the gap",
  listen_and_reorder: "Listen and reorder",
  reorder_words: "Reorder words",
  odd_one_out: "Odd one out",
  theory: "Grammar",
  matching: "Matching",
  read_aloud: "Read aloud (speaking)",
  write_opposite: "Write the opposite",
  write_synonym: "Write a synonym",
  error_correction: "Find the mistake",
  sentence_transformation: "Sentence transformation",
  dialog: "Dialog practice",
};

function exerciseQuestionText(ex: LessonExercise): string | null {
  const raw = ex.question || ex.content || "";
  const cleaned = raw.replace(/_+/g, "___").trim();
  if (!cleaned) return null;
  return cleaned.length > 160 ? `${cleaned.slice(0, 157)}…` : cleaned;
}

export default function LessonAbout({
  topicSlug,
  lessonSlug,
  topicTitle,
  lessonTitle,
  exerciseCount,
  exercises,
  locale,
}: LessonAboutProps) {
  const typeBreakdown = new Map<string, number>();
  for (const ex of exercises) {
    typeBreakdown.set(ex.type, (typeBreakdown.get(ex.type) ?? 0) + 1);
  }
  const typeList = Array.from(typeBreakdown.entries())
    .map(([type, count]) => ({
      label: EXERCISE_TYPE_LABEL[type] ?? type.replaceAll("_", " "),
      count,
    }))
    .sort((a, b) => b.count - a.count);

  const sampleQuestions = exercises
    .map((ex) => ({ type: ex.type, text: exerciseQuestionText(ex) }))
    .filter((s): s is { type: string; text: string } => s.text !== null)
    .slice(0, 6);

  return (
    <section
      aria-label="About this lesson"
      className="bg-[#f8f5f0] border-t border-[#f8d7cc] px-6 py-12"
    >
      <div className="mx-auto max-w-2xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px] text-neutral-400 mb-6 flex-wrap"
        >
          <Link href={`/${locale}/a1`} className="hover:text-[rgb(255,55,1)] transition-colors">
            A1 English
          </Link>
          <span>/</span>
          <Link
            href={`/${locale}/a1/${topicSlug}`}
            className="hover:text-[rgb(255,55,1)] transition-colors"
          >
            {topicTitle}
          </Link>
          <span>/</span>
          <span className="text-neutral-600 font-medium">{lessonTitle}</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900 mb-3">
          {lessonTitle}: free A1 English exercise for developers
        </h1>
        <p className="text-[15px] text-neutral-600 leading-relaxed mb-6">
          Practice <strong>{lessonTitle.toLowerCase()}</strong> in English with{" "}
          {exerciseCount} interactive {exerciseCount === 1 ? "exercise" : "exercises"} built
          around real software development conversations. Part of the{" "}
          <Link
            href={`/${locale}/a1/${topicSlug}`}
            className="text-[rgb(255,55,1)] font-semibold hover:underline"
          >
            {topicTitle}
          </Link>{" "}
          topic at CEFR level A1. No sign-up required.
        </p>

        {typeList.length > 0 && (
          <>
            <h2 className="text-[15px] font-bold text-neutral-900 mb-3">
              What you&apos;ll practice
            </h2>
            <ul className="text-[14px] text-neutral-600 mb-6 space-y-1.5">
              {typeList.map((t) => (
                <li key={t.label}>
                  <span className="font-semibold text-neutral-700">{t.label}</span>{" "}
                  <span className="text-neutral-400">
                    ({t.count} {t.count === 1 ? "exercise" : "exercises"})
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {sampleQuestions.length > 0 && (
          <>
            <h2 className="text-[15px] font-bold text-neutral-900 mb-3">
              Sample questions from this lesson
            </h2>
            <ul className="text-[14px] text-neutral-600 mb-6 space-y-2 list-disc pl-5">
              {sampleQuestions.map((q, i) => (
                <li key={i}>{q.text}</li>
              ))}
            </ul>
          </>
        )}

        <h2 className="text-[15px] font-bold text-neutral-900 mb-3">
          About CEFR level A1
        </h2>
        <p className="text-[14px] text-neutral-600 leading-relaxed mb-6">
          A1 is the entry CEFR level: short sentences, the most common vocabulary, and
          simple present-tense conversations. Lingua-e A1 lessons add the developer
          context most general-purpose courses skip, like standups, code reviews, and
          one-on-ones.{" "}
          <Link
            href={`/${locale}/cefr`}
            className="text-[rgb(255,55,1)] font-semibold hover:underline"
          >
            Learn more about CEFR levels
          </Link>
          .
        </p>

        <p className="text-[13px] text-neutral-400">
          Lesson URL:{" "}
          <code className="text-neutral-500">
            /a1/{topicSlug}/{lessonSlug}
          </code>
        </p>
      </div>
    </section>
  );
}
