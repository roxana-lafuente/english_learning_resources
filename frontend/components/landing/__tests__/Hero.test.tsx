import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "../Hero";

describe("Hero", () => {
  it("renders the main headline", () => {
    render(<Hero />);
    expect(screen.getByText(/stop translating in your head/i)).toBeInTheDocument();
  });

  it("renders the subheadline", () => {
    render(<Hero />);
    expect(screen.getByText(/start leading in english/i)).toBeInTheDocument();
  });

  it("renders the Start for free CTA linking to /signup", () => {
    render(<Hero />);
    const cta = screen.getByRole("link", { name: /start for free/i });
    expect(cta).toHaveAttribute("href", "/signup");
  });

  it("renders the secondary CTA linking to how-it-works", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /see how it works/i });
    expect(link).toHaveAttribute("href", "#how-it-works");
  });

  it("renders the no credit card notice", () => {
    render(<Hero />);
    expect(screen.getByText(/no credit card required/i)).toBeInTheDocument();
  });

  it("renders all three stat items", () => {
    render(<Hero />);
    expect(screen.getByText("10,000+")).toBeInTheDocument();
    expect(screen.getByText("13+ topics")).toBeInTheDocument();
    expect(screen.getByText("5 min/day")).toBeInTheDocument();
  });
});
