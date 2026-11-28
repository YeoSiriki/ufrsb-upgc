import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { Partage } from "@/components/Partage";
import { SuiviProgramme } from "@/components/SuiviProgramme";
import { getEvenementDuJour } from "@/lib/data";
import { lireDeroule } from "@/lib/programme";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Programme du jour", description: "Suivez en direct le programme des activités de l'UFR des Sciences Biologiques de l'UPGC." };
export const revalidate = 60;

export default async function Page() {
  const e = await getEvenementDuJour();
  const activites = e ? lireDeroule(e.deroule, e.dateDebut, e.dateFin) : [];
  return (
    <>
      <Hero titre="Programme du jour" sousTitre={e?.titre} couleur="rouge" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        {!e ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-slate-700">Aucun programme n'est publié pour le moment.</p>
        ) : <>
          <p className="text-lg"><strong>{formatDate(e.dateDebut)}</strong>{` · ${e.lieu}`}</p>
          <div className="mt-6">
            {activites.length > 0 ? <SuiviProgramme activites={activites} jour={formatDate(e.dateDebut)} direct />
              : e.programme ? <Markdown>{e.programme}</Markdown>
              : <p className="text-slate-700">Le programme détaillé sera publié prochainement.</p>}
          </div>
          {activites.length > 0 && <p className="mt-6 text-sm text-slate-600">Horaires en heure de Côte d'Ivoire (GMT). Cette page se met à jour automatiquement.</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/evenements/${e.slug}`} className="rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu hover:bg-bleu-clair">Détails de l'événement</Link>
            <Link href="/realisations" className="rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu hover:bg-bleu-clair">Réalisations de l'UFR</Link>
          </div>
          <div className="mt-8"><Partage titre={`Programme du jour — ${e.titre}`} /></div>
        </>}
      </div>
    </>
  );
}
