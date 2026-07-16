import "@testing-library/jest-dom";

// LanguageProvider calls useSession() to sync language preferences for
// authenticated users. Tests that don't care about auth shouldn't need to
// wrap every render in <SessionProvider />. This default mock returns an
// unauthenticated session; individual test files can override via vi.mock().
vi.mock("next-auth/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next-auth/react")>();
  return {
    ...actual,
    useSession: vi.fn(() => ({ data: null, status: "unauthenticated" })),
    SessionProvider: ({ children }: { children: React.ReactNode }) => children,
  };
});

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
