import ComputerPartsContent from "./ComputerPartsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Computer Parts Vocabulary Practice",
  description:
    "Learn the English names for desktop computer parts. Interactive labelling exercise: mouse, keyboard, screen, webcam, headset, microphone and more.",
  openGraph: {
    title: "Computer Parts Vocabulary | Lingua-e",
    description:
      "Learn the English names for desktop computer parts. Interactive labelling exercise: mouse, keyboard, screen, webcam, headset, microphone and more.",
  },
};

export default function ComputerPartsPage() {
  return <ComputerPartsContent />;
}
