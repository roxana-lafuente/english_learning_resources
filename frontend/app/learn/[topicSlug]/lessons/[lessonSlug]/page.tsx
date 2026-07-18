"use client";

import Header from "@/components/layout/Header";
import LessonCelebration from "@/components/LessonCelebration";
import LevelUpModal from "@/components/LevelUpModal";
import { useAnonSessionId } from "@/lib/anon-session";
import { useLang, useExerciseT, useSkipListening } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { playCorrectSound, playIncorrectSound, playExerciseAudio } from "@/lib/audio";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ExerciseType = "fill_gap" | "multiple_choice" | "reading" | "listen_and_type" | "reorder_words" | "odd_one_out" | "theory" | "vocabulary" | "matching" | "listen_and_repeat" | "listen_and_fill_gap" | "listen_and_reorder" | "read_aloud" | "write_opposite" | "write_synonym" | "error_correction" | "sentence_transformation" | "dialog";

interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  content?: string;
  audio_url?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
  hint?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  translation?: Record<string, any>;
}

interface Feedback {
  is_correct: boolean;
  correct_answer: string;
  explanation?: string;
  hint?: string;
  is_skipped?: boolean;
}

// ---------------------------------------------------------------------------
// UI string translations
// ---------------------------------------------------------------------------

const UI_STRINGS: Record<string, Record<string, string>> = {
  select_all_that_apply: {
    es: "Selecciona todas las correctas",
    it: "Seleziona tutte le risposte corrette",
  },
  synonym_hint: {
    es: "Un sinónimo es una palabra que significa lo mismo, o casi lo mismo, que otra palabra.",
  },
  antonym_hint: {
    en: "An antonym is a word that means the opposite of another word.",
    es: "Un antónimo es una palabra que significa lo contrario de otra palabra.",
  },
  was_this_helpful: {
    es: "¿Fue útil este ejercicio?",
  },
};

function uiString(key: string, language: string | null): string {
  if (!language) return "";
  return UI_STRINGS[key]?.[language] ?? "";
}

const LISTENING_SPEAKING_TYPES = new Set([
  "listen_and_type",
  "listen_and_repeat",
  "listen_and_fill_gap",
  "listen_and_reorder",
  "read_aloud",
]);

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function LessonPage() {
  const { data: session, status } = useSession();
  const anonId = useAnonSessionId();
  const { lang } = useLang();
  const [skipListening] = useSkipListening();
  const router = useRouter();
  // Resolved once the lesson loads; drives all bilingual exercise text.
  const [topicLevel, setTopicLevel] = useState<string | null>(null);
  const exT = useExerciseT(topicLevel);
  const params = useParams();
  const { topicSlug, lessonSlug } = params as { topicSlug: string; lessonSlug: string };

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [language, setLanguage] = useState<string | null>(null);
  const [lessonTotal, setLessonTotal] = useState(0);
  const [exercisesAttempted, setExercisesAttempted] = useState(0);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [reorderAvailable, setReorderAvailable] = useState<string[]>([]);
  const [reorderSelected, setReorderSelected] = useState<string[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<{ key: string; text: string }[]>([]);
  const [matchingLeft, setMatchingLeft] = useState<string[]>([]);
  const [matchingRight, setMatchingRight] = useState<string[]>([]);
  const [matchingLeftSelected, setMatchingLeftSelected] = useState<string | null>(null);
  const [matchingRightSelected, setMatchingRightSelected] = useState<string | null>(null);
  const [matchingMatches, setMatchingMatches] = useState<[string, string][]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const [newLevel, setNewLevel] = useState<string | null>(null);
  const [ttsVoices, setTtsVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [exerciseVoted, setExerciseVoted] = useState(false);
  const [heardText, setHeardText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevels, setAudioLevels] = useState<number[]>(new Array(24).fill(0));
  const [micError, setMicError] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const recordingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transcriptRef = useRef("");
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  // Suppress keyboard shortcuts briefly after the window regains focus so that
  // stray events fired during Cmd+Tab / Alt+Tab do not advance the exercise.
  const justFocusedRef = useRef(false);
  // Track whether the window was blurred so we only suppress on focus-regain,
  // not on the initial page-load focus event.
  const wasBlurredRef = useRef(false);

  // Redirect old full slugs to clean display slugs.
  useEffect(() => {
    const cleanTopic = topicSlug.replace(/-[abc][12]$/i, "");
    const levelSuffixes = ["a1", "a2", "b1", "b2", "c1", "c2"];
    let cleanLesson = lessonSlug;
    for (const lvl of levelSuffixes) {
      const prefix = `${cleanTopic}-${lvl}-`;
      if (lessonSlug.startsWith(prefix)) {
        cleanLesson = lessonSlug.slice(prefix.length);
        break;
      }
    }
    if (cleanTopic !== topicSlug || cleanLesson !== lessonSlug) {
      router.replace(`/learn/${cleanTopic}/lessons/${cleanLesson}`);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const load = () => {
      const all = speechSynthesis.getVoices();
      const english = all.filter((v) => v.lang.startsWith("en"));
      if (english.length > 0) setTtsVoices(english);
    };
    load();
    speechSynthesis.onvoiceschanged = load;
    return () => { speechSynthesis.onvoiceschanged = null; };
  }, []);

  const pickVoice = (index: number): SpeechSynthesisVoice | null => {
    if (ttsVoices.length === 0) return null;
    const preferred = ttsVoices.filter((v) =>
      v.name.includes("Enhanced") || v.name.includes("Premium") || v.name.includes("Google")
    );
    const pool = preferred.length > 0 ? preferred : ttsVoices;
    const femaleHints = ["female", "samantha", "victoria", "karen", "moira", "fiona", "ava", "allison", "susan", "zoe"];
    const maleHints = ["male", "alex", "daniel", "fred", "tom", "oliver", "rishi", "aaron", "gordon", "arthur"];
    const female = pool.filter((v) => femaleHints.some((k) => v.name.toLowerCase().includes(k)));
    const male = pool.filter((v) => maleHints.some((k) => v.name.toLowerCase().includes(k)));
    if (index % 2 === 0 && female.length > 0) return female[0];
    if (index % 2 === 1 && male.length > 0) return male[0];
    return pool[index % pool.length];
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/topics/${topicSlug}/lessons/${lessonSlug}/exercises`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load exercises");
        return r.json();
      })
      .then((data) => {
        const filtered = skipListening
          ? (data.exercises as Exercise[]).filter((e) => !LISTENING_SPEAKING_TYPES.has(e.type))
          : data.exercises;
        setExercises(filtered);
        setLanguage(data.language ?? null);
        setTopicLevel(data.level ?? null);
        setLessonTotal(data.total ?? data.exercises.length);
        setExercisesAttempted(data.exercises_attempted ?? 0);
        setLessonComplete(data.lesson_complete ?? false);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [status, session?.accessToken, router, lessonSlug, skipListening]);

  useEffect(() => {
    if (!exercises[currentIndex]) return;
    const ex = exercises[currentIndex];
    if (ex.type === "reorder_words" || ex.type === "listen_and_reorder") {
      const fromOptions = (ex.options as { words?: string[] } | undefined)?.words;
      const words = fromOptions ?? (ex.content ? ex.content.split(" ") : []);
      setReorderAvailable(process.env.NODE_ENV === "test" ? [...words] : [...words].sort(() => Math.random() - 0.5));
      setReorderSelected([]);
      setUserAnswer("");
    } else if (ex.type === "multiple_choice") {
      const rawOpts = Array.isArray(ex.options)
        ? (ex.options as string[]).map((text, i) => ({ key: String.fromCharCode(97 + i), text }))
        : (ex.options as { options: { key: string; text: string }[] } | null)?.options ?? [];
      const ordered =
        process.env.NODE_ENV === "test"
          ? [...rawOpts]
          : [...rawOpts].sort(() => Math.random() - 0.5);
      setShuffledOptions(ordered.map((opt, i) => ({ ...opt, key: String.fromCharCode(97 + i) })));
    } else if (ex.type === "matching") {
      const pairs = (ex.options as { pairs: { left: string; right: string }[] } | undefined)?.pairs ?? [];
      const leftItems = pairs.map((p) => p.left);
      const rightItems = Array.from(new Set(pairs.map((p) => p.right)));
      
      setMatchingLeft(process.env.NODE_ENV === "test" ? [...leftItems] : [...leftItems].sort(() => Math.random() - 0.5));
      setMatchingRight(process.env.NODE_ENV === "test" ? [...rightItems] : [...rightItems].sort(() => Math.random() - 0.5));
      setMatchingLeftSelected(null);
      setMatchingRightSelected(null);
      setMatchingMatches([]);
      setUserAnswer("");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, exercises[currentIndex]?.id]);

  useEffect(() => {
    const onBlur = () => { wasBlurredRef.current = true; };
    const onFocus = () => {
      if (wasBlurredRef.current) {
        justFocusedRef.current = true;
        setTimeout(() => { justFocusedRef.current = false; }, 500);
      }
      wasBlurredRef.current = false;
    };
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isFinished) return;
      if (justFocusedRef.current) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const ex = exercises[currentIndex];
      if (!ex) return;

      if (e.key === "Enter") {
        if (ex.type === "theory" || ex.type === "vocabulary") {
          handleGotIt();
        } else if (feedback) {
          handleNext();
        } else if (userAnswer && !submitting) {
          submitAnswer(userAnswer);
        }
        return;
      }

      // a/b/c shortcuts for multiple choice, odd one out, and dialog
      if ((ex.type === "multiple_choice" || ex.type === "odd_one_out" || ex.type === "dialog") && !feedback) {
        const pressed = e.key.toLowerCase();
        const opts = ex.type === "multiple_choice"
          ? shuffledOptions
          : (Array.isArray(ex.options)
              ? (ex.options as string[]).map((text, i) => ({ key: String.fromCharCode(97 + i), text }))
              : (ex.options as { options: { key: string; text: string }[] } | null)?.options ?? []);
        const match = opts.find((o) => o.key.toLowerCase() === pressed);
        if (match) {
          setUserAnswer(match.text);
          submitAnswer(match.text);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, exercises, feedback, submitting, isFinished, userAnswer, shuffledOptions]);

  const stopRecording = ({ clearText = true }: { clearText?: boolean } = {}) => {
    if (recordingTimerRef.current) {
      clearTimeout(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      if (clearText) {
        transcriptRef.current = "";
        setHeardText("");
      }
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setAudioLevels(new Array(24).fill(0));
    setIsRecording(false);
  };

  const handleStartRecording = () => {
    if (!!feedback) return;

    // Second tap: stop recording. Wait 1 s before stopping so the engine has
    // time to finalize the last speech segment before we call stop().
    if (isRecording) {
      setTimeout(() => stopRecording({ clearText: false }), 1000);
      return;
    }

    setMicError(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Speech recognition is not supported in this browser. Try Chrome.");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition: any = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    transcriptRef.current = "";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      // Guard: if this recognition instance was stopped (e.g. user advanced to
      // the next exercise), discard the result so it doesn't bleed into the
      // next exercise's answer field.
      if (recognitionRef.current !== recognition) return;
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const segment = event.results[i][0].transcript as string;
        if (event.results[i].isFinal) {
          transcriptRef.current = transcriptRef.current
            ? `${transcriptRef.current} ${segment}`
            : segment;
        } else {
          interim += segment;
        }
      }
      // Show final transcript + any in-progress interim text
      setHeardText(transcriptRef.current ? `${transcriptRef.current} ${interim}`.trim() : interim);
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setIsRecording(false);
    };
    recognition.onerror = (e: { error: string }) => {
      recognitionRef.current = null;
      setIsRecording(false);
      if (e.error === "not-allowed") {
        setMicError("Microphone access was denied. Please allow it in your browser settings.");
      } else if (e.error === "network") {
        setMicError("Speech recognition requires an internet connection.");
      } else if (e.error === "no-speech") {
        setMicError("No speech detected. Please try again.");
      }
    };
    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);

    // Start audio visualization — skip on mobile to avoid mic contention with SpeechRecognition
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      navigator.mediaDevices?.getUserMedia({ audio: true }).then((stream) => {
        mediaStreamRef.current = stream;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        analyserRef.current = analyser;
        const data = new Uint8Array(analyser.frequencyBinCount);
        const BARS = 24;
        const step = Math.max(1, Math.floor(data.length / BARS));
        const tick = () => {
          analyser.getByteFrequencyData(data);
          const levels = Array.from({ length: BARS }, (_, i) => data[i * step] / 255);
          setAudioLevels(levels);
          animFrameRef.current = requestAnimationFrame(tick);
        };
        tick();
      }).catch(() => {
        // Visualization unavailable; recording via SpeechRecognition still works
      });
    }

    // Auto-stop after 5 seconds if the user does not tap again.
    // Don't clear the transcript — the user should still see what was heard.
    recordingTimerRef.current = setTimeout(() => {
      stopRecording({ clearText: false });
    }, 5000);
  };

  const handleMatchingClick = (side: "left" | "right", value: string) => {
    if (feedback) return;

    if (side === "left") {
      if (matchingMatches.some((m) => m[0] === value)) return;
      setMatchingLeftSelected(matchingLeftSelected === value ? null : value);
    } else {
      setMatchingRightSelected(matchingRightSelected === value ? null : value);
    }
  };

  useEffect(() => {
    // If left was cleared while right is still selected (e.g. re-initialisation),
    // clear the orphaned right selection immediately.
    if (!matchingLeftSelected && matchingRightSelected) {
      setMatchingRightSelected(null);
      return;
    }

    if (matchingLeftSelected && matchingRightSelected) {
      const ex = exercises[currentIndex];
      const pairs = (ex.options as { pairs: { left: string; right: string }[] }).pairs;
      const isMatch = pairs.some((p) => p.left === matchingLeftSelected && p.right === matchingRightSelected);

      if (isMatch) {
        const newMatches: [string, string][] = [...matchingMatches, [matchingLeftSelected, matchingRightSelected]];
        setMatchingMatches(newMatches);
        setMatchingLeftSelected(null);
        setMatchingRightSelected(null);

        if (newMatches.length === pairs.length) {
          setUserAnswer("matched");
        }
      } else {
        // Not a match, reset both
        const timer = setTimeout(() => {
          setMatchingLeftSelected(null);
          setMatchingRightSelected(null);
        }, 300);
        return () => clearTimeout(timer);
      }
    }
  }, [matchingLeftSelected, matchingRightSelected, matchingMatches, currentIndex, exercises]);

  const handleReorderPick = (word: string, idx: number) => {
    if (feedback) return;
    const newAvailable = reorderAvailable.filter((_, i) => i !== idx);
    const newSelected = [...reorderSelected, word];
    setReorderAvailable(newAvailable);
    setReorderSelected(newSelected);
    setUserAnswer(newSelected.join(" "));
  };

  const handleReorderRemove = (word: string, idx: number) => {
    if (feedback) return;
    const newSelected = reorderSelected.filter((_, i) => i !== idx);
    setReorderAvailable([...reorderAvailable, word]);
    setReorderSelected(newSelected);
    setUserAnswer(newSelected.join(" "));
  };

  const handleGotIt = async () => {
    if (submitting) return;
    // Play the correct chime for theory/vocabulary. The completion sound is
    // handled by LessonCelebration on the finish screen.
    if (currentIndex < exercises.length - 1) playCorrectSound();
    setSubmitting(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    const currentExercise = exercises[currentIndex];
    try {
      await apiFetch(`${apiUrl}/api/v1/exercises/${currentExercise.id}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ user_answer: "understood" }),
      });
    } catch {
      // best-effort — advance regardless
    } finally {
      setSubmitting(false);
    }
    setCorrectCount((n) => n + 1);
    setFeedback(null);
    setUserAnswer("");
    setHeardText("");
    setReorderAvailable([]);
    setReorderSelected([]);
    setMatchingLeftSelected(null);
    setMatchingRightSelected(null);
    setMatchingMatches([]);
    setExerciseVoted(false);
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      await completeLesson();
      setIsFinished(true);
    }
  };

  const toggleReadingOption = (key: string) => {
    if (feedback) return;
    const currentKeys = userAnswer ? userAnswer.split(",").map(k => k.trim()).filter(Boolean) : [];
    const newKeys = currentKeys.includes(key)
      ? currentKeys.filter(k => k !== key)
      : [...currentKeys, key];
    setUserAnswer(newKeys.join(","));
  };

  const submitAnswer = async (answer: string) => {
    if (!answer || submitting) return;
    setSubmitting(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    const currentExercise = exercises[currentIndex];
    try {
      const res = await apiFetch(`${apiUrl}/api/v1/exercises/${currentExercise.id}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ user_answer: answer }),
      });
      if (!res.ok) throw new Error("Failed to submit answer");
      const data: Feedback = await res.json();
      if (data.is_correct) playCorrectSound(); else playIncorrectSound();
      setFeedback(data);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ex = exercises[currentIndex];
    const isMic = ex?.type === "listen_and_repeat" || ex?.type === "read_aloud";
    await submitAnswer(isMic ? heardText : userAnswer);
  };

  const completeLesson = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    try {
      const res = await apiFetch(
        `${apiUrl}/api/v1/topics/${topicSlug}/lessons/${lessonSlug}/complete`,
        { method: "POST", headers: { Authorization: `Bearer ${session?.accessToken}` } },
      );
      if (res.ok) {
        const data = await res.json();
        if (data.leveled_up && data.new_level) {
          setLeveledUp(true);
          setNewLevel(data.new_level);
        }
      }
    } catch {
      // best-effort
    }
    const token = (session as { accessToken?: string } | null)?.accessToken;
    fetch(`${apiUrl}/api/v1/experiments/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        event_type: "lesson_complete",
        anon_id: token ? null : (anonId || null),
      }),
    }).catch(() => {});
  };

  const handleSkip = () => {
    handleNext();
  };

  const handleNext = async () => {
    if (feedback?.is_correct) setCorrectCount((n) => n + 1);
    setFeedback(null);
    setUserAnswer("");
    setHeardText("");
    setReorderAvailable([]);
    setReorderSelected([]);
    setMatchingLeftSelected(null);
    setMatchingRightSelected(null);
    setMatchingMatches([]);
    setExerciseVoted(false);
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      await completeLesson();
      setIsFinished(true);
    }
  };

  const voteOnExercise = (thumbsUp: boolean) => {
    if (exerciseVoted) return;
    setExerciseVoted(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session?.accessToken ? { Authorization: `Bearer ${session.accessToken}` } : {}),
      },
      body: JSON.stringify({
        rating: thumbsUp ? 5 : 1,
        source: "exercise",
        exercise_id: currentExercise?.id ?? null,
      }),
    }).catch(() => {});
  };

  const ExerciseThumbs = () =>
    exerciseVoted ? null : (
      <div className="flex items-center justify-center gap-2 mt-4">
        <span className="text-[13px] text-neutral-800 font-medium mr-1">{uiString("was_this_helpful", lang) || "Was this helpful?"}</span>
        <button
          type="button"
          onClick={() => voteOnExercise(true)}
          className="p-1.5 rounded-lg text-neutral-800 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
          aria-label="Thumbs up"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => voteOnExercise(false)}
          className="p-1.5 rounded-lg text-neutral-800 hover:text-red-500 hover:bg-red-50 transition-colors"
          aria-label="Thumbs down"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
            <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
          </svg>
        </button>
      </div>
    );

  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*\*.*?\*\*\*|\*\*.*?\*\*|\*.*?\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("***") && part.endsWith("***")) {
        return <strong key={i}><em>{part.slice(3, -3)}</em></strong>;
      } else if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      } else if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={i}>{part.slice(1, -1)}</em>;
      } else if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={i} className="bg-neutral-100 px-1 rounded text-[0.85em] font-mono">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  const renderFormattedText = (text: string, skipTables = false) => {
    if (!text) return null;
    const paragraphs = text.split(/\n\n+/);
    const parseCells = (line: string) => {
      const cells: string[] = [];
      let current = "";
      let inCode = false;
      for (const ch of line) {
        if (ch === "`") inCode = !inCode;
        if (ch === "|" && !inCode) { cells.push(current); current = ""; }
        else current += ch;
      }
      cells.push(current);
      return cells.slice(1, -1).map((c) => c.trim());
    };
    return (
      <>
        {paragraphs.map((para, i) => {
          const lines = para.split("\n").map((l) => l.trim()).filter((l) => l.startsWith("|"));
          if (lines.length >= 2) {
            if (skipTables) return null;
            const rows = lines.filter((l) => !/^\|[-: |]+\|$/.test(l));
            const [headerRow, ...bodyRows] = rows;
            const headers = parseCells(headerRow);
            return (
              <div key={i} className={i > 0 ? "mt-3 overflow-x-auto" : "overflow-x-auto"}>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr>
                      {headers.map((h, j) => (
                        <th key={j} className="text-left font-semibold py-1.5 px-3 border-b border-neutral-200">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bodyRows.map((row, j) => (
                      <tr key={j} className={j % 2 === 0 ? "bg-neutral-50" : ""}>
                        {parseCells(row).map((cell, k) => (
                          <td key={k} className="py-1.5 px-3 border-b border-neutral-100">
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          return (
            <p key={i} className={i > 0 ? "mt-3" : ""}>
              {renderInline(para)}
            </p>
          );
        })}
      </>
    );
  };

  if (status === "loading" || loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
        <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-6">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Link href={`/learn/${topicSlug}`} className="text-[rgb(255,55,1)] font-semibold hover:underline">
            ← Back to topic
          </Link>
        </div>
      </main>
    );
  }

  if (exercises.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-10 border-2 border-[#f8d7cc] text-center">
            <h1 className="text-xl font-bold text-neutral-900 mb-3">
              No exercises for your level
            </h1>
            <p className="text-neutral-600 mb-6 text-[15px] leading-relaxed">
              This lesson has no exercises yet. Continue with another lesson or go back to the topic.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/onboarding"
                className="block w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-3 text-[15px] font-bold text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Update my level
              </Link>
              <Link
                href={`/learn/${topicSlug}`}
                className="block w-full rounded-xl border-2 border-neutral-200 px-6 py-3 text-[15px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all duration-200"
              >
                Back to topic
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (isFinished) {
    const batchSize = exercises.length;
    const newAttempted = lessonComplete
      ? exercisesAttempted
      : Math.min(exercisesAttempted + batchSize, lessonTotal);
    const nowComplete = !lessonComplete && lessonTotal > 0 && newAttempted >= lessonTotal;
    const overallPct = lessonTotal > 0 ? Math.round((newAttempted / lessonTotal) * 100) : 0;

    const handleNextBatch = () => {
      setIsFinished(false);
      setCurrentIndex(0);
      setCorrectCount(0);
      setFeedback(null);
      setUserAnswer("");
      setReorderAvailable([]);
      setReorderSelected([]);
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
      apiFetch(`${apiUrl}/api/v1/topics/${topicSlug}/lessons/${lessonSlug}/exercises`, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      })
        .then((r) => { if (!r.ok) throw new Error("Failed to load exercises"); return r.json(); })
        .then((data) => {
          const filtered = skipListening
            ? (data.exercises as Exercise[]).filter((e) => !LISTENING_SPEAKING_TYPES.has(e.type))
            : data.exercises;
          setExercises(filtered);
          setLanguage(data.language ?? null);
          setLessonTotal(data.total ?? data.exercises.length);
          setExercisesAttempted(data.exercises_attempted ?? 0);
          setLessonComplete(data.lesson_complete ?? false);
        })
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    };

    return (
      <>
        <Header />
        <LessonCelebration sound={true} />
        <main className="bg-[#f8f5f0] px-6 py-10 md:min-h-screen md:flex md:items-center md:justify-center">
          <div className="max-w-md w-full mx-auto bg-white rounded-3xl p-6 md:p-10 border-2 border-[#f8d7cc] text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${nowComplete ? "bg-emerald-100" : "bg-[rgb(255,239,234)]"}`}>
              {nowComplete ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-10 h-10 text-emerald-600">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-10 h-10 text-[rgb(255,55,1)]">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>

            <h1 className="text-3xl font-extrabold text-neutral-900 mb-2">
              {nowComplete ? "Lesson complete!" : lessonComplete ? "Practice done!" : "Session done!"}
            </h1>

            {/* Batch score dots */}
            <div className="flex items-center justify-center gap-2 mb-3">
              {Array.from({ length: batchSize }).map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    i < correctCount ? "bg-emerald-500 text-white" : "bg-neutral-100 text-neutral-400"
                  }`}
                >
                  {i < correctCount ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  )}
                </div>
              ))}
            </div>

            <p className="text-neutral-500 mb-6">
              {batchSize > 0 ? Math.round((correctCount / batchSize) * 100) : 0}% accuracy this session
            </p>

            {/* Overall lesson progress */}
            {!lessonComplete && lessonTotal > 0 && (
              <div className="mb-8 w-3/4 mx-auto text-center">
                <div className="flex justify-between text-[13px] text-neutral-400 mb-1.5">
                  <span>Lesson progress</span>
                  <span>{overallPct}%</span>
                </div>
                <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${nowComplete ? "bg-emerald-500" : "bg-[rgb(255,55,1)]"}`}
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {!nowComplete && (
                <button
                  onClick={handleNextBatch}
                  className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200"
                >
                  {lessonComplete ? "Practice more" : "Keep going"}
                </button>
              )}
              <Link
                href={`/learn/${topicSlug}`}
                className={`block w-full rounded-xl px-6 py-4 text-[17px] font-semibold transition-all duration-200 ${
                  nowComplete
                    ? "bg-[rgb(255,55,1)] text-white shadow-sm hover:scale-[1.05] active:scale-[0.95]"
                    : "border-2 border-neutral-200 text-neutral-600 hover:border-neutral-300"
                }`}
              >
                {nowComplete ? "Continue learning" : "Back to lessons"}
              </Link>
            </div>
          </div>
        </main>
        {leveledUp && newLevel && (
          <LevelUpModal newLevel={newLevel} onClose={() => setLeveledUp(false)} />
        )}
      </>
    );
  }

  const currentExercise = exercises[currentIndex];
  if (!currentExercise) return null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] py-6 md:py-14 px-6">
        <div className="mx-auto max-w-2xl">
          {/* Progress bars */}
          <div className="mb-6 md:mb-10 flex flex-col gap-3 w-3/4 mx-auto">
            {/* Session progress */}
            <div>
              <div className="flex justify-between items-center mb-1.5 text-sm font-semibold text-neutral-400">
                <span>Exercise {currentIndex + 1} of {exercises.length}</span>
              </div>
              <div className="w-full h-1.5 bg-white rounded-full border border-[#f8d7cc] overflow-hidden">
                <div
                  className="h-full bg-[rgb(255,55,1)] transition-all duration-500"
                  style={{ width: `${(currentIndex / exercises.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-[#f8d7cc] shadow-sm">
            <div className="mb-4 md:mb-8">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                currentExercise.type === "theory" || currentExercise.type === "vocabulary"
                  ? "bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                  : "bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
              }`}>
                {currentExercise.type === "listen_and_type" ? exT.badgeListeningComprehension
                  : currentExercise.type === "fill_gap" ? exT.badgeFillTheGap
                  : currentExercise.type === "reading" ? exT.badgeReadingComprehension
                  : currentExercise.type === "theory" ? exT.badgeGrammar
                  : currentExercise.type === "vocabulary" ? exT.badgeVocabulary
                  : currentExercise.type === "write_synonym" ? exT.badgeSynonyms
                  : currentExercise.type === "write_opposite" ? exT.badgeAntonyms
                  : currentExercise.type === "read_aloud" ? exT.badgeSpeaking
                  : currentExercise.type === "error_correction" ? exT.badgeFindTheMistake
                  : currentExercise.type === "multiple_choice" ? exT.badgeMultipleChoice
                  : currentExercise.type === "reorder_words" ? exT.badgeReorderWords
                  : currentExercise.type === "odd_one_out" ? exT.badgeOddOneOut
                  : currentExercise.type === "matching" ? exT.badgeMatching
                  : currentExercise.type === "listen_and_repeat" ? exT.badgeListenAndRepeat
                  : currentExercise.type === "listen_and_fill_gap" ? exT.badgeListenAndFillGap
                  : currentExercise.type === "listen_and_reorder" ? exT.badgeListenAndReorder
                  : currentExercise.type === "sentence_transformation" ? exT.badgeSentenceTransformation
                  : currentExercise.type === "dialog" ? exT.badgeDialog
                  : (currentExercise.type as string).replaceAll("_", " ")}
              </span>
              {currentExercise.type !== "vocabulary" && currentExercise.type !== "listen_and_fill_gap" && currentExercise.type !== "listen_and_reorder" && currentExercise.type !== "fill_gap" && currentExercise.type !== "reorder_words" && currentExercise.type !== "listen_and_repeat" && currentExercise.type !== "listen_and_type" && currentExercise.type !== "dialog" && (
                <h2 className="text-2xl font-bold text-neutral-900 leading-tight">
                  {currentExercise.type === "multiple_choice"
                    ? currentExercise.question.split(/(_+)/).map((part, i) =>
                        /^_+$/.test(part)
                          ? <span key={i} className="inline-block border-b-2 border-neutral-700 min-w-[80px] mx-1 align-bottom" />
                          : part
                      )
                    : currentExercise.question}
                </h2>
              )}
              {currentExercise.type === "listen_and_type" && (
                <h2 className="text-2xl font-bold text-neutral-900 leading-tight">
                  {exT.instructionListenAndType}
                </h2>
              )}
              {currentExercise.type === "listen_and_repeat" && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const text = (currentExercise.question ?? "").toLowerCase();
                      playExerciseAudio(currentExercise.audio_url, text, pickVoice(currentIndex));
                    }}
                    className="shrink-0 w-14 h-14 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                  <h2 className="text-2xl font-bold text-neutral-900 leading-tight">
                    {exT.instructionListenAndRepeat}
                  </h2>
                </div>
              )}
              {currentExercise.type === "error_correction" && (
                <p className="text-[15px] text-neutral-500 mt-2">
                  {exT.instructionErrorCorrection}
                </p>
              )}
              {currentExercise.type === "multiple_choice" && currentExercise.translation?.question && lang === "es" && (
                <p className="text-[15px] text-neutral-500 italic mt-2">
                  {currentExercise.translation.question.split(/(_+)/).map((part: string, i: number) =>
                    /^_+$/.test(part)
                      ? <span key={i} className="inline-block border-b-2 border-neutral-400 min-w-[80px] mx-1 align-bottom" />
                      : part
                  )}
                </p>
              )}
              {(currentExercise.type === "reading" || currentExercise.type === "theory" || currentExercise.type === "matching") && currentExercise.translation?.question && lang === "es" && (
                <p className="text-[15px] text-neutral-500 italic mt-2">
                  {currentExercise.translation.question}
                </p>
              )}
              {currentExercise.type === "write_synonym" && (
                <p className="text-sm text-neutral-500 mt-2">
                  {(language !== null ? uiString("synonym_hint", lang) : "") || "A synonym is a word that means the same, or nearly the same, as another word."}
                </p>
              )}
              {currentExercise.type === "write_opposite" && (
                <p className="text-sm text-neutral-500 mt-2">
                  {(language !== null ? uiString("antonym_hint", lang) : "") || uiString("antonym_hint", "en")}
                </p>
              )}
              {currentExercise.type === "reading" && (
                <p className="text-sm font-medium text-neutral-500 mt-2 italic">
                  {(language !== null ? uiString("select_all_that_apply", lang) : "") || "Select all that apply"}
                </p>
              )}
            </div>

            {(currentExercise.type === "theory" || currentExercise.type === "vocabulary") ? (
              <>
                {currentExercise.type === "theory" ? (
                  <div className="space-y-6">
                    {currentExercise.content && (
                      <div className="text-[17px] text-neutral-700 leading-relaxed">
                        {renderFormattedText(currentExercise.content)}
                      </div>
                    )}
                    {lang === "es" && currentExercise.translation?.content && (
                      <div className="text-[15px] text-neutral-500 italic leading-relaxed mt-4 border-l-4 border-neutral-100 pl-4">
                        {renderFormattedText(currentExercise.translation.content, true)}
                      </div>
                    )}

                    {(lang === "es" ? (currentExercise.translation?.table || currentExercise.options?.table) : currentExercise.options?.table) && (
                      <div className="overflow-hidden rounded-xl border border-[#f8d7cc] bg-white">
                        <table className="w-full text-left border-collapse">
                          <tbody className="divide-y divide-[#f8d7cc]">
                            {(lang === "es" ? (currentExercise.translation?.table || currentExercise.options?.table) : currentExercise.options?.table).map((row: string[], i: number) => (
                              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[rgb(255,248,246)]"}>
                                {row.map((cell: string, j: number) => (
                                  <td
                                    key={j}
                                    className={`px-5 py-3 ${j < row.length - 1 ? "border-r border-[#f8d7cc]" : ""} ${j === 0 ? "font-bold text-neutral-900" : "text-[rgb(255,55,1)] font-bold"}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {(lang === "es" ? (currentExercise.translation?.examples || currentExercise.options?.examples) : currentExercise.options?.examples) && (
                      <div className="space-y-3">
                        <p className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Examples</p>
                        {(lang === "es" ? (currentExercise.translation?.examples || currentExercise.options?.examples) : currentExercise.options?.examples).map((ex: { sentence: string; note?: string }, i: number) => (
                          <div key={i} className="rounded-xl bg-[rgb(255,239,234)] border border-[#f8d7cc] px-5 py-4">
                            <p className="text-[16px] font-semibold text-neutral-900">
                              &ldquo;{ex.sentence}&rdquo;
                            </p>
                            {ex.note && <p className="text-[13px] text-[rgb(255,55,1)] font-medium mt-1">{ex.note}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[rgb(255,239,234)] border border-[#f8d7cc] px-6 py-6">
                      <div className="flex items-center gap-3 mb-1">
                        <button
                          type="button"
                          onClick={() => {
                            playExerciseAudio(currentExercise.audio_url, currentExercise.question.toLowerCase(), pickVoice(currentIndex));
                          }}
                          className="w-9 h-9 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200 shrink-0"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                        <span className="text-[26px] md:text-[32px] font-extrabold text-neutral-900 leading-tight">
                          {currentExercise.question.charAt(0).toUpperCase() + currentExercise.question.slice(1)}
                        </span>
                        <span className="text-[13px] font-semibold text-[rgb(255,55,1)] bg-[rgb(255,239,234)] px-2.5 py-1 rounded-full">
                          {(currentExercise.options as { word_type?: string } | null)?.word_type}
                        </span>
                      </div>
                      {lang === "es" && currentExercise.translation?.word && (
                        <p className="text-[20px] font-semibold text-neutral-500 italic mb-4">
                          {currentExercise.translation.word.charAt(0).toUpperCase() + currentExercise.translation.word.slice(1).toLowerCase()}
                        </p>
                      )}
                      {lang === "es" && currentExercise.translation?.meaning ? (
                        <div className="mb-4">
                          <p className="text-[16px] text-neutral-900 font-medium leading-relaxed">
                            {currentExercise.translation.meaning
                              .split(new RegExp(`(\\b${currentExercise.question}\\b)`, "gi"))
                              .map((part: string, i: number) =>
                                part.toLowerCase() === currentExercise.question.toLowerCase()
                                  ? <strong key={i}><em>{part}</em></strong>
                                  : part
                              )}
                          </p>
                          <p className="text-[14px] text-neutral-500 leading-relaxed mt-1">
                            {(currentExercise.options as { meaning?: string } | null)?.meaning}
                          </p>
                        </div>
                      ) : (
                        <p className="text-[16px] text-neutral-700 leading-relaxed mb-4">
                          {(currentExercise.options as { meaning?: string } | null)?.meaning}
                        </p>
                      )}
                      <div className="border-t border-[#f8d7cc] pt-4">
                        <p className="text-[13px] font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-1">Example</p>
                        <p className="text-[15px] text-neutral-700 italic">
                          &ldquo;{(currentExercise.options as { example?: string } | null)?.example}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleGotIt}
                  disabled={submitting}
                  className="mt-8 w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50"
                >
                  {submitting ? "Saving…" : currentIndex < exercises.length - 1 ? "Next" : "Finish"}
                </button>
                <ExerciseThumbs />
              </>
            ) : null}

            {currentExercise.type === "listen_and_type" && (
              <div className="mb-8 p-4 bg-neutral-50 rounded-xl flex items-center gap-4">
                <button 
                  type="button"
                  onClick={() => {
                    if (!currentExercise.content) return;
                    playExerciseAudio(currentExercise.audio_url, currentExercise.content.toLowerCase(), pickVoice(currentIndex));
                  }}
                  className="w-12 h-12 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200"
                >
                   <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span className="text-sm font-medium text-neutral-500">{exT.instructionClickToListen}</span>
              </div>
            )}

            {currentExercise.type === "listen_and_repeat" && (
              <div className="mb-8 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartRecording}
                  disabled={!!feedback}
                  className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 ${
                    isRecording ? "bg-red-500" : "bg-[rgb(255,55,1)] hover:scale-110 active:scale-90"
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="white" width={24} height={24}>
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
                  </svg>
                </button>
                {isRecording && <RecordingBanner audioLevels={audioLevels} />}
                {micError && (
                  <p className="text-sm text-red-500 text-center">{micError}</p>
                )}
                {heardText && (
                  <p className="text-[15px] text-neutral-500">
                    Heard: <span className="font-medium text-neutral-800">{heardText}</span>
                  </p>
                )}
              </div>
            )}

            {currentExercise.type === "read_aloud" && currentExercise.content && (
              <div className="mb-8 flex flex-col gap-3">
                <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleStartRecording}
                    disabled={!!feedback}
                    className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 ${
                      isRecording ? "bg-red-500" : "bg-[rgb(255,55,1)] hover:scale-110 active:scale-90"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="white" width={22} height={22}>
                      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
                    </svg>
                  </button>
                  <span className="text-xl font-semibold text-neutral-800">{currentExercise.content}</span>
                </div>
                {isRecording && <RecordingBanner audioLevels={audioLevels} />}
                {micError && (
                  <p className="text-sm text-red-500">{micError}</p>
                )}
                {heardText && (
                  <p className="text-[15px] text-neutral-500">
                    Heard: <span className="font-medium text-neutral-800">{heardText}</span>
                  </p>
                )}
              </div>
            )}

            {currentExercise.type === "listen_and_fill_gap" && currentExercise.content && (
              <div className="flex items-center gap-4" style={{ marginBottom: "15px" }}>
                <button
                  type="button"
                  onClick={() => {
                    playExerciseAudio(currentExercise.audio_url, currentExercise.content!.toLowerCase(), pickVoice(currentIndex));
                  }}
                  className="shrink-0 w-12 h-12 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span className="text-2xl font-bold text-neutral-900">{exT.instructionFillTheGap}</span>
              </div>
            )}

            {currentExercise.type === "listen_and_reorder" && currentExercise.content && (
              <div className="mb-8 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    playExerciseAudio(currentExercise.audio_url, currentExercise.content!.toLowerCase(), pickVoice(currentIndex));
                  }}
                  className="shrink-0 w-12 h-12 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <h2 className="text-2xl font-bold text-neutral-900 leading-tight">
                  {exT.instructionPutWordsInOrder}
                </h2>
              </div>
            )}

            {currentExercise.type === "reading" && currentExercise.content && (
              <div className="mb-8 p-5 bg-neutral-50 rounded-xl border border-neutral-200 text-[17px] text-neutral-800 leading-relaxed">
                {renderFormattedText(currentExercise.content)}
              </div>
            )}

            {currentExercise.type === "dialog" && (() => {
              const dlg = currentExercise.options as {
                speakers: string[];
                lines: { speaker: string; text: string }[];
                options: { key: string; text: string }[];
              } | null;
              if (!dlg) return null;
              const SPEAKER_COLORS = [
                { bg: "bg-[#fff3ef]", border: "border-[#f8d7cc]", name: "text-[rgb(255,55,1)]", bubble: "bg-[#f8d7cc]" },
                { bg: "bg-yellow-50", border: "border-yellow-200", name: "text-yellow-700", bubble: "bg-yellow-200" },
                { bg: "bg-orange-50", border: "border-orange-200", name: "text-orange-700", bubble: "bg-orange-200" },
                { bg: "bg-stone-50", border: "border-stone-200", name: "text-stone-600", bubble: "bg-stone-200" },
              ];
              const speakerIndex = (speaker: string) =>
                (dlg.speakers ?? []).indexOf(speaker) % SPEAKER_COLORS.length;
              return (
                <div className="mb-6">
                  {/* Dialog lines */}
                  <div className="space-y-2 mb-6 p-4 bg-[#f8f5f0] rounded-xl border border-[#f8d7cc]">
                    {(dlg.lines ?? []).map((line, i) => {
                      const idx = speakerIndex(line.speaker);
                      const c = SPEAKER_COLORS[idx >= 0 ? idx : 0];
                      return (
                        <div key={i} className={`flex gap-3 p-3 rounded-xl border ${c.bg} ${c.border}`}>
                          <span className={`text-[13px] font-bold shrink-0 w-20 pt-0.5 ${c.name}`}>{line.speaker}:</span>
                          <span className="text-[16px] text-neutral-800">&ldquo;{line.text}&rdquo;</span>
                        </div>
                      );
                    })}
                  </div>
                  {/* Question */}
                  <h2 className="text-2xl font-bold text-neutral-900 leading-tight mb-2">
                    {currentExercise.question}
                  </h2>
                  {currentExercise.translation?.question && lang === "es" && (
                    <p className="text-[15px] text-neutral-500 italic mb-4">{currentExercise.translation.question}</p>
                  )}
                </div>
              );
            })()}

            {currentExercise.type !== "theory" && currentExercise.type !== "vocabulary" && <form onSubmit={handleSubmit}>
              <div className="mb-8">
                {currentExercise.type === "multiple_choice" || currentExercise.type === "odd_one_out" || currentExercise.type === "reading" || currentExercise.type === "dialog" ? (
                  <div className="grid gap-3">
                    {(currentExercise.type === "multiple_choice"
                      ? shuffledOptions
                      : Array.isArray(currentExercise.options)
                        ? (currentExercise.options as string[]).map((text, i) => ({ key: String.fromCharCode(97 + i), text }))
                        : (currentExercise.options as { options: { key: string; text: string }[] })?.options ?? []
                    ).map((opt: { key: string; text: string }) => {
                      const isReading = currentExercise.type === "reading";
                      const isDialog = currentExercise.type === "dialog";
                      const submitValue = (currentExercise.type === "odd_one_out" || currentExercise.type === "multiple_choice" || isDialog) ? opt.text : opt.key;

                      const isSelected = isReading
                        ? (userAnswer ? userAnswer.split(",").includes(opt.key) : false)
                        : userAnswer === submitValue;

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => {
                            if (feedback) return;
                            if (isReading) {
                              toggleReadingOption(opt.key);
                            } else {
                              setUserAnswer(submitValue);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                            isSelected
                              ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]"
                              : "border-neutral-100 hover:border-[#f8d7cc]"
                          } ${feedback ? "opacity-60 cursor-default" : ""}`}
                        >
                          <div className="flex items-center gap-4">
                            <div aria-hidden="true" className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                              isSelected ? "bg-[rgb(255,55,1)] text-white" : "bg-neutral-100 text-neutral-500"
                            }`}>
                              {isReading ? (
                                isSelected ? (
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="w-5 h-5">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <span className="w-4 h-4 rounded border-2 border-neutral-300" />
                                )
                              ) : (
                                opt.key.toUpperCase()
                              )}
                            </div>
                            <span className="text-[17px] font-medium text-neutral-800">{opt.text}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : currentExercise.type === "matching" ? (
                  <div className="grid grid-cols-2 gap-8">
                    <div className="flex flex-col gap-3">
                      {matchingLeft.map((val) => {
                        const isMatched = matchingMatches.some(m => m[0] === val);
                        const isSelected = matchingLeftSelected === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleMatchingClick("left", val)}
                            disabled={isMatched || !!feedback}
                            className={`p-4 rounded-xl border-2 font-semibold text-[17px] transition-all ${
                              isMatched
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60"
                                : isSelected
                                ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                                : "border-neutral-100 bg-white hover:border-[#f8d7cc]"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-col gap-3">
                      {matchingRight.map((val) => {
                        // Right side matched if all its pairs are matched
                        const pairs = (currentExercise.options as { pairs: { left: string; right: string }[] }).pairs;
                        const totalNeeded = pairs.filter((p) => p.right === val).length;
                        const currentMatchesCount = matchingMatches.filter(m => m[1] === val).length;
                        const isFullyMatched = currentMatchesCount >= totalNeeded;
                        
                        const isSelected = matchingRightSelected === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleMatchingClick("right", val)}
                            disabled={!!feedback}
                            className={`p-4 rounded-xl border-2 font-semibold text-[17px] transition-all ${
                              isFullyMatched
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60"
                                : isSelected
                                ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                                : "border-neutral-100 bg-white hover:border-[#f8d7cc]"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : currentExercise.type === "reorder_words" || currentExercise.type === "listen_and_reorder" ? (
                  <div className="space-y-4">
                    {currentExercise.type === "reorder_words" && (
                      <h2 className="text-2xl font-bold text-neutral-900 leading-tight mb-2">
                        {exT.instructionPutWordsInOrder}
                      </h2>
                    )}
                    {/* Available word tiles */}
                    <div className="flex flex-wrap gap-3">
                      {reorderAvailable.map((word, idx) => (
                        <button
                          key={`avail-${idx}`}
                          type="button"
                          onClick={() => handleReorderPick(word, idx)}
                          className={`px-4 py-2 rounded-xl border-2 border-neutral-200 bg-white text-neutral-800 font-semibold text-lg transition-all hover:border-[rgb(255,55,1)] hover:scale-105 active:scale-95 ${feedback ? "cursor-default pointer-events-none opacity-50" : ""}`}
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                    {/* Answer area */}
                    <div className="min-h-[72px] p-3 rounded-xl border-2 border-neutral-100 bg-neutral-50 flex flex-wrap gap-2 items-center">
                      {reorderSelected.length === 0 ? (
                        <span className="text-neutral-400 text-sm">{exT.instructionTapToBuildSentence}</span>
                      ) : (
                        reorderSelected.map((word, idx) => (
                          <button
                            key={`sel-${idx}`}
                            type="button"
                            onClick={() => handleReorderRemove(word, idx)}
                            className={`px-4 py-2 rounded-xl border-2 border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-semibold text-lg transition-all hover:scale-105 active:scale-95 ${feedback ? "cursor-default pointer-events-none" : ""}`}
                          >
                            {word}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                ) : currentExercise.type === "listen_and_repeat" ? null
                : currentExercise.type === "read_aloud" ? null
                : currentExercise.type === "fill_gap" || currentExercise.type === "listen_and_fill_gap" ? (
                  <div className="flex flex-col" style={{ gap: "15px" }}>
                    {currentExercise.type === "fill_gap" && (
                      <h2 className="text-2xl font-bold text-neutral-900 leading-tight">
                        {exT.instructionFillTheGap}
                      </h2>
                    )}
                    <p className="text-lg text-neutral-700" style={{ marginTop: "0" }}>
                      {currentExercise.question.split(/(_+)/).map((part, i) =>
                        /^_+$/.test(part)
                          ? <span key={i} className="inline-block border-b border-neutral-500 min-w-[60px] mx-0.5 align-bottom" />
                          : part
                      )}
                    </p>
                    <input
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      disabled={!!feedback}
                      placeholder={exT.instructionTypeAnswer}
                      autoFocus
                      className="w-full p-4 rounded-xl border-2 border-neutral-100 focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {currentExercise.type === "sentence_transformation" && currentExercise.content && (
                      <p className="text-[17px] text-neutral-700 italic -mt-2">&ldquo;{currentExercise.content}&rdquo;</p>
                    )}
                    <input
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      disabled={!!feedback}
                      placeholder={exT.instructionTypeAnswer}
                      className="w-full p-4 rounded-xl border-2 border-neutral-100 focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
                      autoFocus
                    />
                  </div>
                )}
              </div>

              {!feedback ? (
                <>
                  <button
                    type="submit"
                    disabled={!((currentExercise.type === "listen_and_repeat" || currentExercise.type === "read_aloud") ? heardText : userAnswer) || submitting}
                    className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {submitting ? "Checking..." : "Check answer"}
                  </button>
                  {LISTENING_SPEAKING_TYPES.has(currentExercise.type) && (
                    <button
                      type="button"
                      onClick={handleSkip}
                      className="w-full rounded-xl border-2 border-neutral-200 px-6 py-3 text-[15px] font-semibold text-neutral-500 hover:border-neutral-300 hover:text-neutral-700 transition-all duration-200 mt-[5px]"
                    >
                      Skip
                    </button>
                  )}
                </>
              ) : (
                <>
                  <div className={`p-6 rounded-2xl mb-2 ${feedback.is_skipped ? "bg-neutral-50 border-2 border-neutral-200" : feedback.is_correct ? "bg-emerald-50 border-2 border-emerald-100" : "bg-red-50 border-2 border-red-100"}`}>
                    {feedback.is_skipped ? (
                      <h3 className="text-lg font-bold text-neutral-500">Skipped</h3>
                    ) : (
                      <>
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${feedback.is_correct ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"}`}>
                            {feedback.is_correct ? (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-6 h-6">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            ) : (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-6 h-6">
                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <h3 className={`text-lg font-bold ${feedback.is_correct ? "text-emerald-800" : "text-red-800"}`}>
                              {feedback.is_correct ? "Correct!" : "Not quite right"}
                            </h3>
                            {!feedback.is_correct && (
                              <p className="text-red-700 font-medium mt-1">
                                Correct answer: <span className="font-bold">{feedback.correct_answer}</span>
                              </p>
                            )}
                          </div>
                        </div>
                        {feedback.explanation && (
                          <div className="bg-white/50 p-4 rounded-xl text-sm leading-relaxed text-neutral-700">
                            <span className="font-bold block mb-1">Explanation:</span>
                            {feedback.explanation}
                          </div>
                        )}
                        {!feedback.is_correct && feedback.hint && (
                          <div className="bg-white/50 p-4 rounded-xl text-sm leading-relaxed text-neutral-700 mt-2">
                            <span className="font-bold block mb-1">Hint:</span>
                            {feedback.hint}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <p className="text-center text-sm text-neutral-400 mb-4">
                    Exercise {currentIndex + 1} of {exercises.length}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white hover:scale-[1.05] active:scale-[0.95] transition-all duration-200"
                  >
                    {currentIndex < exercises.length - 1 ? "Next" : "Finish"}
                  </button>
                </>
              )}
              <ExerciseThumbs />
            </form>}
          </div>
        </div>
      </main>
    </>
  );
}

function RecordingBanner({ audioLevels }: { audioLevels: number[] }) {
  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-sm font-medium text-red-500">Recording...</span>
      </div>
      <div className="flex items-end gap-[3px] h-10">
        {audioLevels.map((level, i) => (
          <div
            key={i}
            className="w-[3px] bg-red-400 rounded-full transition-all duration-75"
            style={{ height: `${Math.max(4, Math.round(level * 40))}px` }}
          />
        ))}
      </div>
    </div>
  );
}
