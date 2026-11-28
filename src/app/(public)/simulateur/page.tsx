import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Simulateur } from "@/components/public/Simulateur";
import { SIMULATEUR } from "@/content/simulateur";

export const metadata: Metadata = { title: "Simulateur pédagogique", description: "Un guide de questions générales sur la prévention et les situations nécessitant une consultation." };

export default function Page() {
  return (
    <>
      <Hero titre="Simulateur pédagogique" sousTitre="Des repères généraux sur la prévention et les situations qui nécessitent de consulter." couleur="vert" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="mb-6 rounded-xl border-l-4 border-bleu bg-bleu-clair p-4 text-[15px]">
          <strong>Important :</strong> cet outil est <strong>pédagogique</strong>. Il ne pose <strong>aucun diagnostic</strong>, ne calcule <strong>aucun risque individuel</strong> et ne remplace pas une consultation auprès d'un professionnel de santé. Vos réponses ne sont ni enregistrées ni transmises.
        </p>
        <Simulateur arbre={SIMULATEUR} />
      </div>
    </>
  );
}
