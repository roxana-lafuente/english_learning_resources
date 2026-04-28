import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Topics from "../Topics";

const EXPECTED_TOPICS = [
  "Daily Standup",
  "Talking about Code",
  "Sprint Review",
  "Sprint Planning",
  "Sprint Retrospective",
  "Feedback",
];

describe("Topics", () => {
  it("renders the section heading", () => {
    render(<Topics />);
    expect(
      screen.getByRole("heading", { name: /learning paths built for your development work/i })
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
    // A1 – A2 appears on the first three topics
    expect(screen.getAllByText("A1 – A2")).toHaveLength(3);
    // A2 appears on the last three topics
    expect(screen.getAllByText("A2")).toHaveLength(3);
  });
});
