import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Quiz } from "@/components/public/Quiz";
import { QUIZ } from "@/content/quiz";
import { Partage } from "@/components/Partage";

export const metadata: Metadata = { title: "Quiz de sensibilisation", description: "Testez vos connaissances sur le VIH/SIDA." };

export default function Page() {
  return (
    <>
      <Hero titre="Quiz : testez vos connaissances" sousTitre="13 questions, corrections immédiates et explications. Vos réponses ne sont pas enregistrées." couleur="bleu" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Quiz questions={QUIZ} />
        <div className="mt-8"><Partage titre="J'ai testé mes connaissances sur le VIH/SIDA. À toi !" /></div>
      </div>
    </>
  );
}
