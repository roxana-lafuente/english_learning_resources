import { getSingletonHighlighter } from "shiki";

export interface HighlightedExample {
  triggerHtml: string;
  fixHtml: string;
}

export async function highlightExample(
  triggerCode: string,
  fixCode: string,
  lang: "python" | "javascript"
): Promise<HighlightedExample> {
  const highlighter = await getSingletonHighlighter({
    themes: ["github-dark", "github-light"],
    langs: ["python", "javascript"],
  });

  return {
    triggerHtml: highlighter.codeToHtml(triggerCode, {
      lang,
      theme: "github-dark",
    }),
    fixHtml: highlighter.codeToHtml(fixCode, {
      lang,
      theme: "github-light",
    }),
  };
}
