import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { playExerciseAudio } from "../audio";

// ---------------------------------------------------------------------------
// Helpers / mocks
// ---------------------------------------------------------------------------

function makeAudioConstructor(playResult: Promise<void> = Promise.resolve()) {
  class MockAudio {
    play = vi.fn().mockReturnValue(playResult);
    pause = vi.fn();
    volume = 0;
    currentTime = 0;
  }
  return vi.fn().mockImplementation(function () {
    return new MockAudio();
  });
}

function lastInstance(ctor: ReturnType<typeof vi.fn>) {
  return ctor.mock.results[ctor.mock.results.length - 1]?.value as {
    play: ReturnType<typeof vi.fn>;
    volume: number;
  };
}

// ---------------------------------------------------------------------------
// playExerciseAudio — audio_url present
// ---------------------------------------------------------------------------

describe("playExerciseAudio — with audio_url", () => {
  let AudioCtor: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    AudioCtor = makeAudioConstructor();
    vi.stubGlobal("Audio", AudioCtor);
    vi.spyOn(speechSynthesis, "speak");
    vi.spyOn(speechSynthesis, "cancel");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("creates an Audio element with the given URL and calls play()", () => {
    playExerciseAudio("https://cdn.example.com/hello.mp3", "Hello.");
    expect(AudioCtor).toHaveBeenCalledWith("https://cdn.example.com/hello.mp3");
    expect(lastInstance(AudioCtor).play).toHaveBeenCalled();
  });

  it("sets volume to 0.8", () => {
    playExerciseAudio("https://cdn.example.com/hello.mp3", "Hello.");
    expect(lastInstance(AudioCtor).volume).toBe(0.8);
  });

  it("does not call speechSynthesis.speak on successful play", async () => {
    playExerciseAudio("https://cdn.example.com/hello.mp3", "Hello.");
    await Promise.resolve();
    expect(speechSynthesis.speak).not.toHaveBeenCalled();
  });

  it("falls back to TTS when play() rejects", async () => {
    const BadCtor = makeAudioConstructor(Promise.reject(new Error("load error")));
    vi.stubGlobal("Audio", BadCtor);
    playExerciseAudio("https://cdn.example.com/bad.mp3", "Hello.");
    await Promise.resolve();
    expect(speechSynthesis.speak).toHaveBeenCalled();
  });

  it("cancels any previous audio/TTS before playing", () => {
    playExerciseAudio("https://cdn.example.com/hello.mp3", "Hello.");
    expect(speechSynthesis.cancel).toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// playExerciseAudio — audio_url absent (null / undefined)
// ---------------------------------------------------------------------------

describe("playExerciseAudio — without audio_url", () => {
  beforeEach(() => {
    vi.spyOn(speechSynthesis, "speak");
    vi.spyOn(speechSynthesis, "cancel");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls speechSynthesis.speak when audio_url is null", () => {
    playExerciseAudio(null, "Good morning.");
    expect(speechSynthesis.speak).toHaveBeenCalled();
  });

  it("calls speechSynthesis.speak when audio_url is undefined", () => {
    playExerciseAudio(undefined, "Good morning.");
    expect(speechSynthesis.speak).toHaveBeenCalled();
  });

  it("speaks the provided text via SpeechSynthesisUtterance", () => {
    playExerciseAudio(null, "See you later.");
    const [utterance] = (speechSynthesis.speak as ReturnType<typeof vi.fn>).mock
      .calls[0] as [SpeechSynthesisUtterance];
    expect(utterance.text).toBe("See you later.");
  });

  it("cancels previous speech before speaking", () => {
    playExerciseAudio(null, "Hello.");
    expect(speechSynthesis.cancel).toHaveBeenCalled();
  });

  it("uses the provided voice when given", () => {
    const voice = { name: "Samantha" } as SpeechSynthesisVoice;
    playExerciseAudio(undefined, "Hi.", voice);
    const [utterance] = (speechSynthesis.speak as ReturnType<typeof vi.fn>).mock
      .calls[0] as [SpeechSynthesisUtterance];
    expect(utterance.voice).toBe(voice);
  });

  it("uses the provided rate when given", () => {
    playExerciseAudio(null, "Hello.", null, 0.75);
    const [utterance] = (speechSynthesis.speak as ReturnType<typeof vi.fn>).mock
      .calls[0] as [SpeechSynthesisUtterance];
    expect(utterance.rate).toBe(0.75);
  });

  it("defaults rate to 0.9", () => {
    playExerciseAudio(null, "Hello.");
    const [utterance] = (speechSynthesis.speak as ReturnType<typeof vi.fn>).mock
      .calls[0] as [SpeechSynthesisUtterance];
    expect(utterance.rate).toBe(0.9);
  });
});
