"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";
import { playLessonCompleteSound } from "@/lib/audio";

/**
 * Fires two staggered confetti bursts from the lower corners of the screen.
 * Exposed as a top-level helper so it can be spied on in tests.
 */
export function fireConfetti(): void {
  const defaults = {
    spread: 70,
    startVelocity: 45,
    ticks: 120,
    gravity: 1,
    scalar: 0.9,
    // 9999 keeps confetti above the sticky header and all page content.
    zIndex: 9999,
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
  // Mark the body so e2e tests can assert confetti fired without depending
  // on the canvas element (which disappears after the animation ends).
  document.body.setAttribute("data-confetti-fired", "true");
}

interface Props {
  /**
   * Optional override (used by tests). When omitted, the real confetti
   * implementation is used.
   */
  fire?: () => void;
  /**
   * Optional override to suppress confetti (used by tests).
   */
  reducedMotion?: () => boolean;
  /**
   * When true, plays the lesson completion sound on mount.
   * Only set this on the lesson-finished screen, not on intermediate nudges.
   */
  sound?: boolean;
  /**
   * Optional override for the sound call (used by tests).
   */
  playSound?: () => void;
}

/**
 * Renders nothing visually; fires confetti and optionally plays a sound on mount.
 */
export default function LessonCelebration({ fire, reducedMotion, sound, playSound }: Props = {}) {
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (sound) {
      const triggerSound = playSound ?? (() => playLessonCompleteSound(true));
      // Small delay ensures the browser's audio state from previous exercise
      // (correct/incorrect chime) has settled before playing the long success sound.
      timer = setTimeout(() => {
        triggerSound();
      }, 150);
    }
    
    if (reducedMotion?.()) return;
    
    const trigger = fire ?? fireConfetti;
    trigger();
    
    return () => {
      if (timer) clearTimeout(timer);
      document.body.removeAttribute("data-confetti-fired");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
