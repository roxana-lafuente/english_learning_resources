import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Testimonials from "../Testimonials";

describe("Testimonials", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("renders nothing when the API returns an empty list", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    } as Response);

    const { container } = render(<Testimonials />);
    await waitFor(() => {
      expect(container.firstChild).toBeNull();
    });
  });

  it("renders the section heading when testimonials are returned", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { text: "Great app!", author: "Ana G.", rating: 5 },
      ],
    } as Response);

    render(<Testimonials />);
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /what developers are saying/i })
      ).toBeInTheDocument();
    });
  });

  it("renders each returned testimonial", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { text: "Standups feel natural now.", author: "Ana G.", rating: 5 },
        { text: "My PR comments improved a lot.", author: "Marco T.", rating: 4 },
      ],
    } as Response);

    render(<Testimonials />);
    await waitFor(() => {
      expect(screen.getByText(/Standups feel natural now/)).toBeInTheDocument();
      expect(screen.getByText(/My PR comments improved a lot/)).toBeInTheDocument();
      expect(screen.getByText("Ana G.")).toBeInTheDocument();
      expect(screen.getByText("Marco T.")).toBeInTheDocument();
    });
  });

  it("renders nothing when the API call fails", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network error"));

    const { container } = render(<Testimonials />);
    await waitFor(() => {
      expect(container.firstChild).toBeNull();
    });
  });
});
