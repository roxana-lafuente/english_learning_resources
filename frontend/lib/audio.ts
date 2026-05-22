const CORRECT_URL = "https://cdn.lingua-e.com/sounds/app/success_short.mp3";
const INCORRECT_URL = "https://cdn.lingua-e.com/sounds/app/wrong_short.wav";
const LESSON_SUCCESS_URL = "https://cdn.lingua-e.com/sounds/app/success_long.wav";
const LESSON_FAIL_URL = "https://cdn.lingua-e.com/sounds/app/wrong_long.wav";

function playSound(url: string): void {
  try {
    const audio = new Audio(url);
    audio.volume = 0.6;
    audio.play().catch(() => {
      // Autoplay blocked or file unavailable — silently skip
    });
  } catch {
    // Audio API unavailable — silently skip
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
