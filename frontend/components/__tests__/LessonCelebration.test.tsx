import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LessonCelebration from "../LessonCelebration";

vi.mock("@/lib/audio", () => ({
  playCorrectSound: vi.fn(),
  playIncorrectSound: vi.fn(),
  playLessonCompleteSound: vi.fn(),
}));

describe("LessonCelebration", () => {
  it("fires confetti on mount", () => {
    const fire = vi.fn();
    const reducedMotion = vi.fn(() => false);

    render(<LessonCelebration fire={fire} reducedMotion={reducedMotion} />);

    expect(reducedMotion).toHaveBeenCalledTimes(1);
    expect(fire).toHaveBeenCalledTimes(1);
  });

  it("does NOT fire confetti when reducedMotion returns true", () => {
    const fire = vi.fn();
    const reducedMotion = vi.fn(() => true);

    render(<LessonCelebration fire={fire} reducedMotion={reducedMotion} />);

    expect(reducedMotion).toHaveBeenCalledTimes(1);
    expect(fire).not.toHaveBeenCalled();
  });

  it("fires confetti regardless of OS reduce-motion setting when no override is given", () => {
    const fire = vi.fn();
    const matchMediaMock = vi.fn().mockReturnValue({
      matches: true, // OS says reduce-motion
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

    // OS preference is intentionally ignored for lesson celebration feedback
    expect(fire).toHaveBeenCalledTimes(1);
  });

  it("renders no DOM (returns null)", () => {
    const { container } = render(
      <LessonCelebration fire={() => undefined} reducedMotion={() => true} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("calls playSound when sound prop is true", () => {
    const playSound = vi.fn();
    render(<LessonCelebration sound playSound={playSound} reducedMotion={() => false} fire={vi.fn()} />);
    expect(playSound).toHaveBeenCalledTimes(1);
  });

  it("does NOT call playSound when sound prop is absent", () => {
    const playSound = vi.fn();
    render(<LessonCelebration playSound={playSound} reducedMotion={() => false} fire={vi.fn()} />);
    expect(playSound).not.toHaveBeenCalled();
  });
});
