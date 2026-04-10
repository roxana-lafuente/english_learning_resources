import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "../Header";

describe("Header", () => {
  it("renders the logo image", () => {
    render(<Header />);
    expect(screen.getByAltText("Lingua-e")).toBeInTheDocument();
  });

  it("renders the Log in link pointing to /login", () => {
    render(<Header />);
    const link = screen.getByRole("link", { name: /log in/i });
    expect(link).toHaveAttribute("href", "/login");
  });

  it("renders the Sign up link pointing to /signup", () => {
    render(<Header />);
    const link = screen.getByRole("link", { name: /sign up free/i });
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("renders navigation links", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /how it works/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /topics/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /pricing/i })).toBeInTheDocument();
  });
});
