import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Features from "../Features";

const EXPECTED_FEATURES = [
  "Built around your actual job",
  "Your priorities, your path",
  "Eight exercises to reach fluency",
];

describe("Features", () => {
  it("renders the section heading", () => {
    render(<Features />);
    expect(
      screen.getByText(/developers need very/i)
    ).toBeInTheDocument();
  });

  it("renders all feature card titles", () => {
    render(<Features />);
    EXPECTED_FEATURES.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it("renders three cards in total", () => {
    render(<Features />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(3);
  });
});
