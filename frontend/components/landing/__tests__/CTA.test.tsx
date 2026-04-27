import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CTA from "../CTA";

describe("CTA", () => {
  it("renders the headline", () => {
    render(<CTA />);
    expect(
      screen.getByText(/ready to join the developers leading in english/i)
    ).toBeInTheDocument();
  });

  it("renders the sign-up link pointing to /signup", () => {
    render(<CTA />);
    const link = screen.getByRole("link", { name: /start free trial/i });
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("renders the subheading", () => {
    render(<CTA />);
    expect(screen.getByText(/join spanish-speaking developers/i)).toBeInTheDocument();
  });
});
