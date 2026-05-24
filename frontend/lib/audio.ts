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
