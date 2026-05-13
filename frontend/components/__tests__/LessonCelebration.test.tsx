import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LessonCelebration from "../LessonCelebration";

describe("LessonCelebration", () => {
  it("fires confetti when prefers-reduced-motion is no-preference", () => {
    const fire = vi.fn(() => Promise.resolve());
    const reducedMotion = vi.fn(() => false);

    render(<LessonCelebration fire={fire} reducedMotion={reducedMotion} />);

    expect(reducedMotion).toHaveBeenCalledTimes(1);
    expect(fire).toHaveBeenCalledTimes(1);
  });

  it("does NOT fire confetti when prefers-reduced-motion is reduce", () => {
    const fire = vi.fn(() => Promise.resolve());
    const reducedMotion = vi.fn(() => true);

    render(<LessonCelebration fire={fire} reducedMotion={reducedMotion} />);

    expect(reducedMotion).toHaveBeenCalledTimes(1);
    expect(fire).not.toHaveBeenCalled();
  });

  it("uses window.matchMedia to detect reduced motion when no override is given", () => {
    const fire = vi.fn(() => Promise.resolve());
    const matchMediaMock = vi.fn().mockReturnValue({
      matches: false,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: matchMediaMock,
    });

    render(<LessonCelebration fire={fire} />);

    expect(matchMediaMock).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(fire).toHaveBeenCalledTimes(1);
  });

  it("skips firing when window.matchMedia reports a reduce preference", () => {
    const fire = vi.fn(() => Promise.resolve());
    const matchMediaMock = vi.fn().mockReturnValue({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: matchMediaMock,
    });

    render(<LessonCelebration fire={fire} />);

    expect(matchMediaMock).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(fire).not.toHaveBeenCalled();
  });

  it("renders no DOM (returns null)", () => {
    const { container } = render(
      <LessonCelebration fire={() => Promise.resolve()} reducedMotion={() => true} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
