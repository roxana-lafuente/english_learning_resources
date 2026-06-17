import UiVocabularyContent from "./UiVocabularyContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI Vocabulary Practice – Parts of a Screen",
  description:
    "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar, tab and label. Interactive labelling exercise.",
  openGraph: {
    title: "UI Vocabulary – Parts of a Screen | Lingua-e",
    description:
      "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar, tab and label. Interactive labelling exercise.",
  },
};

export default function UiVocabularyPage() {
  return <UiVocabularyContent />;
}
