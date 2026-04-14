import "@testing-library/jest-dom";

// jsdom in this environment doesn't expose a working localStorage — provide one.
const localStorageStore: Record<string, string> = {};
const localStorageMock: Storage = {
  getItem: (key) => localStorageStore[key] ?? null,
  setItem: (key, value) => { localStorageStore[key] = String(value); },
  removeItem: (key) => { delete localStorageStore[key]; },
  clear: () => { Object.keys(localStorageStore).forEach((k) => delete localStorageStore[k]); },
  get length() { return Object.keys(localStorageStore).length; },
  key: (index) => Object.keys(localStorageStore)[index] ?? null,
};
Object.defineProperty(globalThis, "localStorage", {
  value: localStorageMock,
  writable: true,
  configurable: true,
});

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
