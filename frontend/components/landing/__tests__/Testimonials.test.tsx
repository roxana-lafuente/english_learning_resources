import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Testimonials from "../Testimonials";

describe("Testimonials", () => {
  it("renders the section heading", () => {
    render(<Testimonials />);
    expect(screen.getByText(/what developers are saying/i)).toBeInTheDocument();
  });

  it("renders all three testimonial authors", () => {
    render(<Testimonials />);
    expect(screen.getByText("Elena R.")).toBeInTheDocument();
    expect(screen.getByText("Marco T.")).toBeInTheDocument();
    expect(screen.getByText("David G.")).toBeInTheDocument();
  });

  it("renders role labels for each author", () => {
    render(<Testimonials />);
    expect(screen.getByText(/senior fullstack engineer/i)).toBeInTheDocument();
    expect(screen.getByText(/devops specialist/i)).toBeInTheDocument();
    expect(screen.getByText(/frontend developer/i)).toBeInTheDocument();
  });

  it("renders three quote blocks", () => {
    render(<Testimonials />);
    // Avatar initials indicate three cards
    expect(screen.getByText("E")).toBeInTheDocument();
    expect(screen.getByText("M")).toBeInTheDocument();
    expect(screen.getByText("D")).toBeInTheDocument();
  });
});
