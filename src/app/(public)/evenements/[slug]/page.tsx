import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import { Partage } from "@/components/Partage";
import { SuiviProgramme } from "@/components/SuiviProgramme";
import { getEvenement } from "@/lib/data";
import { lireDeroule } from "@/lib/programme";
import { formatDate } from "@/lib/utils";

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = await getEvenement((await params).slug);
  return { title: e?.titre ?? "Événement introuvable" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvenement((await params).slug);
  if (!e) notFound();
  const deroule = lireDeroule(e.deroule, e.dateDebut, e.dateFin);
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/actualites" className="text-bleu underline">← Événements</Link>
      {e.statut === "ARCHIVE" && <p className="mt-4 inline-block rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold">Événement archivé</p>}
      <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-bleu-fonce text-balance">{e.titre}</h1>
      <p className="mt-3 text-lg"><strong>{formatDate(e.dateDebut, true)}</strong>{e.dateFin && <> au {formatDate(e.dateFin, true)}</>} · {e.lieu}</p>
      {e.afficheUrl && <img src={e.afficheUrl} alt={`Affiche : ${e.titre}`} className="mt-6 rounded-2xl w-full" />}
      <p className="mt-6 text-lg">{e.description}</p>
      {e.programme && <section className="mt-8"><h2 className="text-2xl font-extrabold text-bleu-fonce mb-3">Programme</h2><Markdown>{e.programme}</Markdown></section>}
      {deroule.length > 0 && <section className="mt-8"><h2 className="text-2xl font-extrabold text-bleu-fonce mb-3">Déroulé horaire</h2><SuiviProgramme activites={deroule} jour={formatDate(e.dateDebut)} /></section>}
      <div className="mt-8"><Partage titre={e.titre} /></div>
    </article>
  );
}
