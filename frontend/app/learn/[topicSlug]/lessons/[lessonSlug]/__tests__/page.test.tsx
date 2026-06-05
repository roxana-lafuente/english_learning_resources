import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useEffect } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import LessonPage from "../page";

// Renders LessonPage inside LanguageProvider with an optional forced lang.
function renderWithLang(lang?: Lang) {
  function LangSetter({ children }: { children: React.ReactNode }) {
    const { setLang } = useLang();
    useEffect(() => {
      if (lang) setLang(lang);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps
    return <>{children}</>;
  }

  return render(
    <LanguageProvider>
      <LangSetter>
        <LessonPage />
      </LangSetter>
    </LanguageProvider>
  );
}

// ---------------------------------------------------------------------------
// Module mocks
// ---------------------------------------------------------------------------

// The stable session object must live INSIDE the factory: vi.mock is hoisted
// before module-level const declarations, so outer variables are undefined
// when the factory executes.
vi.mock("next-auth/react", () => {
  // Stable reference so useEffect([..., session, ...]) does not re-run every render
  const stableSession = { accessToken: "test-token", user: { name: "Test User" } };
  return {
    useSession: () => ({ data: stableSession, status: "authenticated" }),
    signOut: vi.fn(),
  };
});

vi.mock("next/navigation", () => {
  // Stable reference so useEffect([..., router, ...]) does not re-run every render
  const stableRouter = { replace: vi.fn(), push: vi.fn() };
  return {
    useParams: () => ({ topicSlug: "topic-1", lessonSlug: "lesson-1" }),
    useRouter: () => stableRouter,
    usePathname: () => "/learn/topic-1/lessons/lesson-1",
  };
});

// Stub the Header to keep tests focused on exercise behaviour and avoid
// next/image prop issues (React 19 throws on unknown boolean DOM attributes).
vi.mock("@/components/layout/Header", () => ({ default: () => null }));

// canvas-confetti starts a requestAnimationFrame loop that outlives the test
// and crashes jsdom when the canvas is removed. Stub it out completely.
vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

// ---------------------------------------------------------------------------
// Per-test setup
// ---------------------------------------------------------------------------

let fetchMock: ReturnType<typeof vi.fn>;
let mockSpeak: ReturnType<typeof vi.fn>;
let mockCancel: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn();
  global.fetch = fetchMock as unknown as typeof fetch;

  // Replace the global stub's speak/cancel with fresh spies each test
  mockSpeak = vi.fn();
  mockCancel = vi.fn();
  Object.assign(globalThis.speechSynthesis, { speak: mockSpeak, cancel: mockCancel });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const LESSON_ID = "lesson-1";

function makeExercise(overrides: object) {
  return {
    id: "ex-1",
    lesson_id: LESSON_ID,
    hint: "A hint",
    ...overrides,
  };
}

function mockFetch(exercise: object, submitResponse?: object) {
  const defaultSubmit = {
    is_correct: true,
    correct_answer: "going",
    explanation: "Present continuous for ongoing actions.",
    hint: null,
  };
  fetchMock
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ exercises: [exercise], total: 1 }),
    } as Response)
    .mockResolvedValueOnce({
      ok: true,
      json: async () => submitResponse ?? defaultSubmit,
    } as Response);
}


// ---------------------------------------------------------------------------
// Empty lesson (e.g. CEFR band has no exercises yet)
// ---------------------------------------------------------------------------

describe("empty exercise list", () => {
  it("shows a message and links when the API returns no exercises", async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ exercises: [], total: 0 }),
    } as Response);
    render(<LessonPage />);
    expect(
      await screen.findByRole("heading", { name: /no exercises for your level/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /update my level/i })).toHaveAttribute("href", "/onboarding");
    expect(screen.getByRole("link", { name: /back to topic/i })).toHaveAttribute("href", "/learn/topic-1");
  });
});

// ---------------------------------------------------------------------------
// fill_gap
// ---------------------------------------------------------------------------

describe("fill_gap exercise", () => {
  const exercise = makeExercise({
    type: "fill_gap",
    question: "She is ___ to the office.",
  });

  it("renders a text input", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByPlaceholderText(/type your answer/i)).toBeInTheDocument();
  });

  it("renders a visual blank for the gap in the question", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByText(/she is/i);
    expect(screen.getByText(/to the office/i)).toBeInTheDocument();
  });

  it("check answer button is disabled when input is empty", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByPlaceholderText(/type your answer/i);
    expect(screen.getByRole("button", { name: /check answer/i })).toBeDisabled();
  });

  it("check answer button enables after typing", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "going");
    expect(screen.getByRole("button", { name: /check answer/i })).toBeEnabled();
  });

  it("shows Correct! feedback on a correct answer", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "going", explanation: null, hint: null });
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "going");
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
  });

  it("shows Not quite right and correct answer on a wrong answer", async () => {
    mockFetch(exercise, { is_correct: false, correct_answer: "going", explanation: null, hint: "Think continuous." });
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "gone");
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/not quite right/i)).toBeInTheDocument();
    expect(screen.getByText("going")).toBeInTheDocument();
  });

  it("shows explanation when provided", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "going", explanation: "Use present continuous.", hint: null });
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "going");
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/use present continuous/i)).toBeInTheDocument();
  });

  it("disables the input after submitting", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "going");
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    await screen.findByText(/correct!/i);
    expect(input).toBeDisabled();
  });
});

// ---------------------------------------------------------------------------
// multiple_choice
// ---------------------------------------------------------------------------

describe("multiple_choice exercise", () => {
  const exercise = makeExercise({
    type: "multiple_choice",
    question: "Which word means 'to fix a bug'?",
    options: {
      options: [
        { key: "a", text: "deploy" },
        { key: "b", text: "patch" },
        { key: "c", text: "merge" },
      ],
    },
  });

  it("renders all option buttons", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByRole("button", { name: /deploy/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /patch/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /merge/i })).toBeInTheDocument();
  });

  it("check answer button is disabled until an option is selected", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByRole("button", { name: /patch/i });
    expect(screen.getByRole("button", { name: /check answer/i })).toBeDisabled();
  });

  it("enables check answer after selecting an option", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /patch/i }));
    expect(screen.getByRole("button", { name: /check answer/i })).toBeEnabled();
  });

  it("shows Correct! when correct option submitted", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "b", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /patch/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
  });

  it("shows Not quite right when wrong option submitted", async () => {
    mockFetch(exercise, { is_correct: false, correct_answer: "b", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /deploy/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/not quite right/i)).toBeInTheDocument();
  });

  it("submits the option text, not the option key", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "b", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /patch/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    const submitCall = fetchMock.mock.calls[1];
    const body = JSON.parse(submitCall[1]?.body as string);
    expect(body.user_answer).toBe("patch");
  });
});

// ---------------------------------------------------------------------------
// reading
// ---------------------------------------------------------------------------

describe("reading exercise", () => {
  const exercise = makeExercise({
    type: "reading",
    question: "What does the team discuss in a daily standup?",
    content: "In a daily standup, the team discusses progress, plans, and blockers.",
    options: {
      options: [
        { key: "a", text: "progress" },
        { key: "b", text: "plans" },
        { key: "c", text: "blockers" },
        { key: "d", text: "lunch" },
      ],
    },
  });

  it("renders the question text", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByText(/what does the team discuss/i)).toBeInTheDocument();
  });

  it("renders all option buttons", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByRole("button", { name: /progress/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /plans/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /blockers/i })).toBeInTheDocument();
  });

  it("renders 'Select all that apply' hint", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByText(/select all that apply/i)).toBeInTheDocument();
  });

  it("shows Correct! on selecting multiple correct options", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "a,b,c", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /progress/i }));
    await userEvent.click(screen.getByRole("button", { name: /plans/i }));
    await userEvent.click(screen.getByRole("button", { name: /blockers/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
    
    const submitCall = fetchMock.mock.calls[1];
    const body = JSON.parse(submitCall[1]?.body as string);
    const keys = body.user_answer.split(",");
    expect(keys).toContain("a");
    expect(keys).toContain("b");
    expect(keys).toContain("c");
    expect(keys).toHaveLength(3);
  });

  it("allows toggling options", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    const progressBtn = await screen.findByRole("button", { name: /progress/i });
    await userEvent.click(progressBtn);
    await userEvent.click(progressBtn); // Toggle off
    expect(screen.getByRole("button", { name: /check answer/i })).toBeDisabled();
  });
});

// ---------------------------------------------------------------------------
// listen_and_type
// ---------------------------------------------------------------------------

describe("listen_and_type exercise", () => {
  const exercise = makeExercise({
    type: "listen_and_type",
    question: "Type what you hear.",
    content: "The pull request is ready for review",
  });

  it("renders the play button", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByText(/click to listen/i);
    // The play button is the only non-submit button at this point
    const playBtn = screen.getByRole("button", { name: "" });
    expect(playBtn).toBeInTheDocument();
  });

  it("renders a text input for transcription", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByPlaceholderText(/type your answer/i)).toBeInTheDocument();
  });

  it("renders 'Click to listen to the phrase' label", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByText(/click to listen to the phrase/i)).toBeInTheDocument();
  });

  it("calls speechSynthesis.speak when play button is clicked", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByText(/click to listen to the phrase/i);
    const playBtn = screen.getByRole("button", { name: "" });
    await userEvent.click(playBtn);
    expect(mockCancel).toHaveBeenCalled();
    expect(mockSpeak).toHaveBeenCalled();
  });

  it("shows Correct! on a correct transcription", async () => {
    mockFetch(exercise, {
      is_correct: true,
      correct_answer: "The pull request is ready for review",
      explanation: null,
      hint: null,
    });
    render(<LessonPage />);
    const input = await screen.findByPlaceholderText(/type your answer/i);
    await userEvent.type(input, "The pull request is ready for review");
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// reorder_words
// ---------------------------------------------------------------------------

describe("reorder_words exercise", () => {
  const exercise = makeExercise({
    type: "reorder_words",
    question: "Put the words in the right order.",
    options: { words: ["request", "is", "The", "ready", "pull"] },
  });

  it("renders all word tiles as buttons", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByRole("button", { name: "The" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "pull" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "request" })).toBeInTheDocument();
  });

  it("shows placeholder text in the answer area before any word is selected", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByText(/tap words below to build the sentence/i)).toBeInTheDocument();
  });

  it("moves a word to the answer area when clicked", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: "The" }));
    // The word should now appear in the selected area (orange style)
    // and disappear from the available area — so there should be only one "The" button
    const theButtons = screen.getAllByRole("button", { name: "The" });
    expect(theButtons).toHaveLength(1);
  });

  it("moves a word back to available when clicked in the answer area", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: "The" }));
    // Click the selected "The" to remove it
    await userEvent.click(screen.getByRole("button", { name: "The" }));
    // The placeholder should be visible again
    expect(screen.getByText(/tap words below to build the sentence/i)).toBeInTheDocument();
  });

  it("check answer button is disabled until at least one word is selected", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await screen.findByRole("button", { name: "The" });
    expect(screen.getByRole("button", { name: /check answer/i })).toBeDisabled();
  });

  it("enables check answer after selecting words", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: "The" }));
    expect(screen.getByRole("button", { name: /check answer/i })).toBeEnabled();
  });

  it("submits words joined with spaces", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "The pull", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: "The" }));
    await userEvent.click(screen.getByRole("button", { name: "pull" }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    const submitCall = fetchMock.mock.calls[1];
    const body = JSON.parse(submitCall[1]?.body as string);
    expect(body.user_answer).toBe("The pull");
  });

  it("shows Correct! on a correct answer", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "The pull request is ready", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: "The" }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// odd_one_out
// ---------------------------------------------------------------------------

describe("odd_one_out exercise", () => {
  const exercise = makeExercise({
    type: "odd_one_out",
    question: "Which word does NOT belong?",
    options: {
      options: [
        { key: "a", text: "commit" },
        { key: "b", text: "branch" },
        { key: "c", text: "standup" },
        { key: "d", text: "merge" },
      ],
    },
  });

  it("renders all option buttons", async () => {
    mockFetch(exercise);
    render(<LessonPage />);
    expect(await screen.findByRole("button", { name: /commit/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /branch/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /standup/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /merge/i })).toBeInTheDocument();
  });

  it("submits the option text, not the key", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "standup", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /standup/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    const submitCall = fetchMock.mock.calls[1];
    const body = JSON.parse(submitCall[1]?.body as string);
    expect(body.user_answer).toBe("standup");
  });

  it("shows Correct! when odd one out is identified", async () => {
    mockFetch(exercise, { is_correct: true, correct_answer: "standup", explanation: "Standup is a meeting, not a git concept.", hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /standup/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/correct!/i)).toBeInTheDocument();
  });

  it("shows Not quite right when wrong word selected", async () => {
    mockFetch(exercise, { is_correct: false, correct_answer: "standup", explanation: null, hint: null });
    render(<LessonPage />);
    await userEvent.click(await screen.findByRole("button", { name: /commit/i }));
    await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByText(/not quite right/i)).toBeInTheDocument();
    // The correct answer appears inside the feedback paragraph — find it
    // within that scope to avoid ambiguity with the still-visible option buttons.
    const feedback = screen.getByText(/correct answer:/i).closest("p")!;
    expect(within(feedback).getByText("standup")).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// matching (BUG-007 — Spanish locale chrome / question translation)
// ---------------------------------------------------------------------------

describe("matching exercise — Spanish locale", () => {
  const baseExercise = makeExercise({
    type: "matching",
    question: "Match the greeting with the correct situation.",
    options: {
      pairs: [
        { left: "Hello", right: "Greeting" },
        { left: "Bye", right: "Farewell" },
      ],
    },
    translation: {
      question: "Empareja el saludo con la situación correcta.",
    },
  });

  it("shows the Spanish question translation when locale is es", async () => {
    mockFetch(baseExercise);
    renderWithLang("es");
    expect(
      await screen.findByText(/empareja el saludo con la situación correcta/i)
    ).toBeInTheDocument();
  });

  it("renders the matching badge in Spanish when locale is es", async () => {
    mockFetch(baseExercise);
    renderWithLang("es");
    expect(await screen.findByText("EMPAREJA")).toBeInTheDocument();
  });

  it("keeps English pair values in the columns when locale is es", async () => {
    mockFetch(baseExercise);
    renderWithLang("es");
    // Pair values must remain English regardless of locale.
    expect(await screen.findByRole("button", { name: "Hello" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bye" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Greeting" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Farewell" })).toBeInTheDocument();
  });

  it("does not render the Spanish question when locale is en", async () => {
    mockFetch(baseExercise);
    renderWithLang("en");
    await screen.findByText(/match the greeting with the correct situation/i);
    expect(
      screen.queryByText(/empareja el saludo con la situación correcta/i)
    ).not.toBeInTheDocument();
  });

  it("falls back gracefully when the exercise has no Spanish question translation", async () => {
    const noTranslation = makeExercise({
      type: "matching",
      question: "Match greeting with situation.",
      options: {
        pairs: [
          { left: "Hello", right: "Greeting" },
        ],
      },
    });
    mockFetch(noTranslation);
    renderWithLang("es");
    // Badge still translates...
    expect(await screen.findByText("EMPAREJA")).toBeInTheDocument();
    // ...and pair values remain English (use findByRole to wait for matchingLeft state).
    expect(await screen.findByRole("button", { name: "Hello" })).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Finish screen (pass / fail)
// ---------------------------------------------------------------------------

describe("finish screen", () => {
  function makeExercises(count: number) {
    return Array.from({ length: count }, (_, i) => ({
      id: `ex-${i}`,
      lesson_id: LESSON_ID,
      type: "fill_gap",
      question: `Question ${i + 1}: ___`,
      hint: null,
    }));
  }

  async function playThroughLesson(correctCount: number, total: number) {
    const exercises = makeExercises(total);

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ exercises, total }),
    } as Response);

    for (let i = 0; i < total; i++) {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          is_correct: i < correctCount,
          correct_answer: "answer",
          explanation: null,
          hint: null,
        }),
      } as Response);
    }

    // Mock the /complete call
    fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({}) } as Response);

    // Mock the fire-and-forget /experiments/track call inside completeLesson()
    fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({}) } as Response);

    render(<LessonPage />);

    for (let i = 0; i < total; i++) {
      const input = await screen.findByPlaceholderText(/type your answer/i);
      await userEvent.type(input, "answer");
      await userEvent.click(screen.getByRole("button", { name: /check answer/i }));
      const nextBtnName = i < total - 1 ? /^next$/i : /^finish$/i;
      await screen.findByRole("button", { name: nextBtnName });
      await userEvent.click(screen.getByRole("button", { name: nextBtnName }));
    }
  }

  it("shows 'Lesson complete!' when at least 3 out of 5 are correct", async () => {
    await playThroughLesson(3, 5);
    expect(await screen.findByText(/lesson complete!/i)).toBeInTheDocument();
  });

  it("shows 'Lesson complete!' even with a low score", async () => {
    await playThroughLesson(2, 5);
    expect(await screen.findByText(/lesson complete!/i)).toBeInTheDocument();
  });

  it("shows the score report as accuracy percentage", async () => {
    await playThroughLesson(3, 5);
    expect(await screen.findByText(/60% accuracy this session/i)).toBeInTheDocument();
  });

  it("shows 'Continue learning' link when passed", async () => {
    await playThroughLesson(3, 5);
    expect(await screen.findByRole("link", { name: /continue learning/i })).toBeInTheDocument();
  });

  it("shows 'Continue learning' link even with a low score", async () => {
    await playThroughLesson(2, 5);
    expect(await screen.findByRole("link", { name: /continue learning/i })).toBeInTheDocument();
  });
});
