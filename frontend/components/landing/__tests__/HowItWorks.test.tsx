import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HowItWorks from "../HowItWorks";

describe("HowItWorks", () => {
  it("renders the section heading", () => {
    render(<HowItWorks />);
    expect(screen.getByText(/how it works/i)).toBeInTheDocument();
  });

  it("renders all four step numbers", () => {
    render(<HowItWorks />);
    ["01", "02", "03", "04"].forEach((n) => {
      expect(screen.getByText(n)).toBeInTheDocument();
    });
  });

  it("renders all four step titles", () => {
    render(<HowItWorks />);
    expect(screen.getByText(/pick a topic that matters to you/i)).toBeInTheDocument();
    expect(screen.getByText(/practice with real exercises/i)).toBeInTheDocument();
    expect(screen.getByText(/get instant, clear feedback/i)).toBeInTheDocument();
    expect(screen.getByText(/watch your level and streak grow/i)).toBeInTheDocument();
  });
});
