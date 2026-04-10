import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Testimonials from "../Testimonials";

describe("Testimonials", () => {
  it("renders the section heading", () => {
    render(<Testimonials />);
    expect(screen.getByText(/developers who took the leap/i)).toBeInTheDocument();
  });

  it("renders all three testimonial authors", () => {
    render(<Testimonials />);
    expect(screen.getByText("Martina R.")).toBeInTheDocument();
    expect(screen.getByText("Carlos V.")).toBeInTheDocument();
    expect(screen.getByText("Giulia M.")).toBeInTheDocument();
  });

  it("renders role labels for each author", () => {
    render(<Testimonials />);
    expect(screen.getByText(/backend developer · italy/i)).toBeInTheDocument();
    expect(screen.getByText(/full-stack developer · spain/i)).toBeInTheDocument();
    expect(screen.getByText(/frontend developer · italy/i)).toBeInTheDocument();
  });

  it("renders three quote blocks", () => {
    render(<Testimonials />);
    // Avatar initials indicate three cards
    expect(screen.getByText("M")).toBeInTheDocument();
    expect(screen.getByText("C")).toBeInTheDocument();
    expect(screen.getByText("G")).toBeInTheDocument();
  });
});
