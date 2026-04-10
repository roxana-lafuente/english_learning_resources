import "@testing-library/jest-dom";

// jsdom has no SpeechSynthesis API — provide a minimal stub so components that
// call speechSynthesis.getVoices() or set onvoiceschanged don't throw.
Object.defineProperty(globalThis, "speechSynthesis", {
  value: {
    getVoices: () => [],
    speak: () => {},
    cancel: () => {},
    onvoiceschanged: null,
  },
  writable: true,
  configurable: true,
});

// SpeechSynthesisUtterance constructor stub
(globalThis as typeof globalThis & { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = class {
  text: string;
  lang = "";
  rate = 1;
  voice = null;
  constructor(text: string) {
    this.text = text;
  }
};
