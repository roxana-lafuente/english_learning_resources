"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useAnonSessionId } from "./anon-session";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function cookieName(slug: string): string {
  return `exp_assign_${slug}`;
}

function readVariantCookie(slug: string): string | null {
  if (typeof document === "undefined") return null;
  const name = cookieName(slug) + "=";
  for (const part of document.cookie.split("; ")) {
    if (part.startsWith(name)) return part.slice(name.length) || null;
  }
  return null;
}

function writeVariantCookie(slug: string, variant: string): void {
  const expires = new Date();
  expires.setDate(expires.getDate() + 30);
  document.cookie = `${cookieName(slug)}=${variant}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

function forcedVariant(slug: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(`exp_${slug}`);
}

export function useExperiment(experimentSlug: string): {
  variant: string;
  track: (eventType: string) => void;
} {
  const { data: session } = useSession();
  const anonId = useAnonSessionId();
  const [variant, setVariant] = useState<string>(
    () =>
      forcedVariant(experimentSlug) ??
      readVariantCookie(experimentSlug) ??
      "control",
  );

  useEffect(() => {
    // URL parameter overrides everything — skip assignment entirely.
    if (forcedVariant(experimentSlug) !== null) return;

    const controller = new AbortController();
    const token = session?.accessToken;

    // Skip when neither identity source is available.
    if (!token && !anonId) return;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const body: { experiment_slug: string; anon_id?: string } = {
      experiment_slug: experimentSlug,
    };
    if (anonId) {
      body.anon_id = anonId;
    }

    // Cookie hit means this user is already assigned — skip the network call.
    const resolveVariant = (): Promise<string> => {
      const cached = readVariantCookie(experimentSlug);
      if (cached) return Promise.resolve(cached);

      return fetch(`${API_BASE}/api/v1/experiments/assign`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      })
        .then((res) => {
          if (!res.ok) throw new Error("assign failed");
          return res.json();
        })
        .then((data: { variant_name: string }) => {
          writeVariantCookie(experimentSlug, data.variant_name);
          return data.variant_name;
        });
    };

    resolveVariant()
      .then((v) => {
        if (!controller.signal.aborted) {
          setVariant(v);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [experimentSlug, session?.accessToken, anonId]);

  const track = useCallback(
    (eventType: string): void => {
      const token = session?.accessToken;

      // Prevent firing with no identity — would fail the DB CHECK constraint.
      if (!token && !anonId) return;

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const body: {
        experiment_slug: string;
        event_type: string;
        anon_id?: string;
      } = {
        experiment_slug: experimentSlug,
        event_type: eventType,
      };
      if (anonId) {
        body.anon_id = anonId;
      }

      fetch(`${API_BASE}/api/v1/experiments/event`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      }).catch(() => {});
    },
    [experimentSlug, session?.accessToken, anonId],
  );

  return { variant, track };
}
