import type { Metadata } from "next";
import { headers } from "next/headers";
import PricingContent from "./PricingContent";

const META = {
  en: {
    title: "Pricing: English for Developers",
    description:
      "Simple pricing for English learners who are software developers. Start free with A1 exercises, or go Pro for full access to A1-A2 content, unlimited exercises, and progress tracking.",
  },
  es: {
    title: "Precios: Inglés para desarrolladores",
    description:
      "Precios simples para desarrolladores que aprenden inglés. Empieza gratis con ejercicios A1, o pasa a Pro para acceder a todo el contenido A1-A2, ejercicios ilimitados y seguimiento de tu progreso.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  const m = META[locale as "en" | "es"] ?? META.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I cancel anytime?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Cancel from your account settings at any time. Your access continues until the end of your current billing period. We do not offer refunds.",
      },
    },
    {
      "@type": "Question",
      name: "Can I switch plans?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free trial for Pro?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Free plan lets you explore the app with no time limit. When you are ready for more, upgrading to Pro unlocks everything instantly.",
      },
    },
    {
      "@type": "Question",
      name: "What if I don't speak any English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Lingua-e is designed for developers who already understand some English, for example, you can read documentation or follow basic conversations. If you're starting from zero, you can still use Lingua-e, but you'll get the best results by combining it with a beginner course or basic study. Think of Lingua-e as the place where you practice real communication, not where you learn English from scratch.",
      },
    },
    {
      "@type": "Question",
      name: "What if I already understand English but struggle to speak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "That's exactly who Lingua-e is for. If you can read documentation or understand videos, but freeze when speaking, this is your gap. Lingua-e focuses on recall under pressure, speaking in real situations, and building sentences naturally. So you can go from understanding to actually using English.",
      },
    },
    {
      "@type": "Question",
      name: "How does improving my English actually impact my career as a developer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's not just about language, it's about access. The highest-paying opportunities in tech: remote roles for US/European companies, international teams, relocation opportunities. All require you to communicate clearly in English. It's often not your coding skills holding you back, it's how confidently you can explain them. Better English increases your chances of passing interviews, getting hired internationally, and earning a higher salary.",
      },
    },
    {
      "@type": "Question",
      name: "How is Lingua-e different from apps like Duolingo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most apps teach generic English. Travel phrases. Random vocabulary. Gamified exercises. But as a developer, you don't need that. You need to explain your code, talk about bugs, answer interview questions, and speak in meetings. Lingua-e is built around those exact situations: standups, PR reviews, technical discussions, and job interviews. So instead of \"learning English,\" you're practicing how to use it at work.",
      },
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PricingContent />
    </>
  );
}
