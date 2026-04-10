import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CTA from "../CTA";

describe("CTA", () => {
  it("renders the headline", () => {
    render(<CTA />);
    expect(
      screen.getByText(/your next promotion might just need better english/i)
    ).toBeInTheDocument();
  });

  it("renders the sign-up link pointing to /signup", () => {
    render(<CTA />);
    const link = screen.getByRole("link", { name: /get started — it's free/i });
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("renders the cancel anytime notice", () => {
    render(<CTA />);
    expect(screen.getByText(/cancel anytime/i)).toBeInTheDocument();
  });
});
