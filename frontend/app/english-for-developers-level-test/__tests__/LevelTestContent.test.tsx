import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderQuestionWithBlanks } from "../LevelTestContent";

describe("renderQuestionWithBlanks", () => {
  it("returns the original text unchanged when there are no underscores", () => {
    const out = renderQuestionWithBlanks("There is one blocker.");
    expect(out).toEqual(["There is one blocker."]);
  });

  it("replaces a run of underscores with a single styled span", () => {
    const { container } = render(
      <p>{renderQuestionWithBlanks("This variable _____ a string.")}</p>,
    );
    const blanks = container.querySelectorAll("[data-testid='fill-blank']");
    expect(blanks.length).toBe(1);
  });

  it("renders the blank with a continuous bottom border (not raw underscores)", () => {
    const { container } = render(
      <p>{renderQuestionWithBlanks("There ___ one blocker.")}</p>,
    );
    const blank = container.querySelector("[data-testid='fill-blank']");
    expect(blank).not.toBeNull();
    // The visible line is a border, not a run of underscore characters.
    expect(blank?.textContent ?? "").not.toMatch(/_/);
    expect(blank?.className ?? "").toMatch(/border-b/);
  });

  it("renders one span per blank when the question has multiple blanks", () => {
    const { container } = render(
      <p>
        {renderQuestionWithBlanks(
          "I ___ React, but this sprint I ___ with Vue.",
        )}
      </p>,
    );
    const blanks = container.querySelectorAll("[data-testid='fill-blank']");
    expect(blanks.length).toBe(2);
  });

  it("scales the blank's min-width with the underscore-run length", () => {
    const { container: shortContainer } = render(
      <p>{renderQuestionWithBlanks("a ___ b")}</p>,
    );
    const { container: longContainer } = render(
      <p>{renderQuestionWithBlanks("a __________ b")}</p>,
    );
    const short = shortContainer.querySelector(
      "[data-testid='fill-blank']",
    ) as HTMLElement | null;
    const long = longContainer.querySelector(
      "[data-testid='fill-blank']",
    ) as HTMLElement | null;
    expect(short).not.toBeNull();
    expect(long).not.toBeNull();
    const shortWidth = parseFloat(short!.style.minWidth);
    const longWidth = parseFloat(long!.style.minWidth);
    expect(longWidth).toBeGreaterThan(shortWidth);
  });
});
