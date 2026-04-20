"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// Bump this version when adding new cookie categories so existing consents
// are re-evaluated.
const CONSENT_VERSION = 1;
const STORAGE_KEY = "lingua-e-cookie-consent";

export type CookieConsent = {
  version: number;
  essential: true; // always true, cannot be disabled
  analytics: boolean;
};

type CookieConsentContext = {
  consent: CookieConsent | null; // null = not yet decided
  acceptAll: () => void;
  rejectAll: () => void;
  updateConsent: (partial: Omit<CookieConsent, "version" | "essential">) => void;
};

const Ctx = createContext<CookieConsentContext | null>(null);

export function CookieConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [consent, setConsent] = useState<CookieConsent | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CookieConsent = JSON.parse(raw);
        if (parsed.version === CONSENT_VERSION) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setConsent(parsed);
        }
      }
    } catch {
      // corrupt storage — treat as no consent
    }
  }, []);

  const save = useCallback((c: CookieConsent) => {
    setConsent(c);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
    } catch {
      // storage full or blocked — ignore
    }
  }, []);

  const acceptAll = useCallback(() => {
    save({ version: CONSENT_VERSION, essential: true, analytics: true });
  }, [save]);

  const rejectAll = useCallback(() => {
    save({ version: CONSENT_VERSION, essential: true, analytics: false });
  }, [save]);

  const updateConsent = useCallback(
    (partial: Omit<CookieConsent, "version" | "essential">) => {
      save({ version: CONSENT_VERSION, essential: true, ...partial });
    },
    [save]
  );

  return (
    <Ctx.Provider value={{ consent, acceptAll, rejectAll, updateConsent }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCookieConsent must be used inside CookieConsentProvider");
  return ctx;
}
