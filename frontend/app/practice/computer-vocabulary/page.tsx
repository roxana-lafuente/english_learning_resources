import ComputerVocabContent from "./ComputerVocabContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Computer Vocabulary Practice",
  description:
    "Learn the English names for laptop and computer parts. Interactive labelling exercise: match the words to the correct parts of the computer.",
  openGraph: {
    title: "Computer Vocabulary Practice | Lingua-e",
    description:
      "Learn the English names for laptop and computer parts. Interactive labelling exercise: match the words to the correct parts of the computer.",
  },
};

export default function ComputerVocabularyPage() {
  return <ComputerVocabContent />;
}
