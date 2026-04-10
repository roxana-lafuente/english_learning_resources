import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Topics from "../Topics";

const EXPECTED_TOPICS = [
  "Daily Standup",
  "Code Reviews",
  "Technical Writing",
  "Incident Response",
  "Job Interviews",
  "Presenting to Stakeholders",
];

describe("Topics", () => {
  it("renders the section heading", () => {
    render(<Topics />);
    expect(
      screen.getByText(/learning paths built for your work/i)
    ).toBeInTheDocument();
  });

  it("renders all six topic titles", () => {
    render(<Topics />);
    EXPECTED_TOPICS.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it("renders exercise counts for each topic", () => {
    render(<Topics />);
    // Each topic card has an exercise count label
    const counts = screen.getAllByText(/exercises$/);
    expect(counts).toHaveLength(6);
  });

  it("renders CEFR level badges for each topic", () => {
    render(<Topics />);
    expect(screen.getByText("A2 – B2")).toBeInTheDocument();
    // B1 – C1 appears on two topics (Code Reviews + Technical Writing)
    expect(screen.getAllByText("B1 – C1")).toHaveLength(2);
    expect(screen.getByText("B1 – C2")).toBeInTheDocument();
    expect(screen.getByText("B2 – C1")).toBeInTheDocument();
    expect(screen.getByText("B2 – C2")).toBeInTheDocument();
  });
});
