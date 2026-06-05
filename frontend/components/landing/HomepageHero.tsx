"use client";

import { useExperiment } from "@/lib/useExperiment";
import ExerciseCarousel from "./ExerciseCarousel";
import Hero from "./Hero";

/**
 * Experiment: improve-homepage
 * Control (A):   Hero → ExerciseCarousel
 * Treatment (B): ExerciseCarousel → Hero
 */
export default function HomepageHero() {
  const { variant } = useExperiment("improve-homepage");

  if (variant === "treatment") {
    return (
      <>
        <ExerciseCarousel />
        <Hero />
      </>
    );
  }

  return (
    <>
      <Hero />
      <ExerciseCarousel />
    </>
  );
}
