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

  it("renders CEFR level badges for each topic", () => {
    render(<Topics />);
    expect(screen.getByText("A1 – B2")).toBeInTheDocument();
    // B1 – B2 appears on three topics (Code Reviews, Technical Writing, Job Interviews)
    expect(screen.getAllByText("B1 – B2")).toHaveLength(3);
    // B2 appears on two topics (Incident Response, Presenting to Stakeholders)
    expect(screen.getAllByText("B2")).toHaveLength(2);
  });
});
