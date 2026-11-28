import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FaqListe } from "@/components/public/FaqListe";
import { getFaq, THEMES_FAQ } from "@/lib/data";

export const metadata: Metadata = { title: "Questions fréquentes (FAQ)", description: "Réponses aux questions fréquentes sur le VIH/SIDA : transmission, prévention, dépistage, traitement, vie quotidienne, droits." };
export const revalidate = 300;

export default async function Page() {
  const faq = await getFaq();
  return (
    <>
      <Hero titre="Questions fréquentes" sousTitre="Des réponses claires, classées par thème." couleur="bleu" />
      <div className="mx-auto max-w-4xl px-4 py-10">
        <FaqListe faq={faq.map((f) => ({ id: f.id, question: f.question, reponse: f.reponse, theme: f.theme, source: f.source }))} themes={THEMES_FAQ} />
      </div>
    </>
  );
}
