import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Features from "../Features";

const EXPECTED_FEATURES = [
  "Built around your actual job",
  "Topic-based paths, not a rigid tree",
  "Six exercise types that actually work",
  "Made for Spanish & Italian speakers",
  "Streak-based motivation",
  "Track your CEFR level",
];

describe("Features", () => {
  it("renders the section heading", () => {
    render(<Features />);
    expect(
      screen.getByText(/everything you need. nothing you don't./i)
    ).toBeInTheDocument();
  });

  it("renders all six feature cards", () => {
    render(<Features />);
    EXPECTED_FEATURES.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it("renders six cards in total", () => {
    render(<Features />);
    // Each card has a heading — count them
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(6);
  });
});
