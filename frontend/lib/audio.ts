const CORRECT_URL = "https://cdn.lingua-e.com/sounds/app/success_short.mp3";
const INCORRECT_URL = "https://cdn.lingua-e.com/sounds/app/wrong_short.wav";
const LESSON_SUCCESS_URL = "https://cdn.lingua-e.com/sounds/app/success_long.wav";
const LESSON_FAIL_URL = "https://cdn.lingua-e.com/sounds/app/wrong_long.wav";

// Keep a reference so the element is not garbage-collected mid-play
let current: HTMLAudioElement | null = null;

function playSound(url: string): void {
  try {
    if (current) {
      current.pause();
      current.currentTime = 0;
    }
    
    const audio = new Audio(url);
    audio.volume = 0.8;
    current = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Playback started
        })
        .catch((err: unknown) => {
          console.warn("[audio] play() rejected:", url, err);
        });
    }
  } catch (err) {
    console.error("[audio] playSound threw:", url, err);
  }
}

export function playCorrectSound(): void {
  playSound(CORRECT_URL);
}

export function playIncorrectSound(): void {
  playSound(INCORRECT_URL);
}

export function playLessonCompleteSound(passed: boolean): void {
  playSound(passed ? LESSON_SUCCESS_URL : LESSON_FAIL_URL);
}

function speak(
  text: string,
  voice?: SpeechSynthesisVoice | null,
  rate = 0.9
): void {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  if (voice) utterance.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

export function playExerciseAudio(
  audioUrl: string | null | undefined,
  text: string,
  voice?: SpeechSynthesisVoice | null,
  rate = 0.9
): void {
  // Stop any currently playing audio before starting new playback
  if (current) {
    current.pause();
    current.currentTime = 0;
  }
  speechSynthesis.cancel();

  if (audioUrl) {
    const a = new Audio(audioUrl);
    a.volume = 0.8;
    current = a;
    a.play().catch(() => {
      a.src = "";
      speak(text, voice, rate);
    });
  } else {
    speak(text, voice, rate);
  }
}
