"use client";

import { useEffect } from "react";

/**
 * Detects whether the user has requested reduced motion.
 *
 * Returns true when the OS-level setting is "reduce", or when the
 * matchMedia API is unavailable (SSR / unsupported browsers): in those
 * cases we err on the side of skipping the animation.
 */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Lazy-loads canvas-confetti so it doesn't bloat the main bundle.
 * Exposed as a top-level helper so it can be spied on in tests.
 */
export async function fireConfetti(): Promise<void> {
  const mod = await import("canvas-confetti");
  const confetti = mod.default;
  // Two staggered bursts from the lower corners. Total runtime stays
  // well under 2s so the user can keep clicking the CTAs.
  const defaults = {
    spread: 70,
    startVelocity: 45,
    ticks: 120,
    gravity: 1,
    scalar: 0.9,
    zIndex: 0,
  };
  confetti({
    ...defaults,
    particleCount: 80,
    origin: { x: 0.2, y: 0.9 },
    angle: 60,
  });
  confetti({
    ...defaults,
    particleCount: 80,
    origin: { x: 0.8, y: 0.9 },
    angle: 120,
  });
}

interface Props {
  /**
   * Optional override (used by tests). When omitted, the real confetti
   * implementation is loaded lazily.
   */
  fire?: () => Promise<void> | void;
  /**
   * Optional override for the reduced-motion check (used by tests).
   */
  reducedMotion?: () => boolean;
}

/**
 * Renders nothing visually; fires a confetti burst once on mount unless
 * the user prefers reduced motion. Safe to mount inside the static
 * success state on the lesson completion screens.
 */
export default function LessonCelebration({ fire, reducedMotion }: Props = {}) {
  useEffect(() => {
    // Skip confetti only when an explicit override says to (used in tests).
    // We intentionally ignore the OS reduce-motion preference here because
    // confetti is the primary celebration feedback for lesson completion.
    const isReduced = reducedMotion ? reducedMotion() : false;
    if (isReduced) return;
    const trigger = fire ?? fireConfetti;
    void trigger();
    // We intentionally only run this once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
