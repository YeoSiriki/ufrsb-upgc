import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Galerie } from "@/components/Galerie";
import { Markdown } from "@/components/Markdown";
import { Partage } from "@/components/Partage";
import { getRealisation, getRubriques } from "@/lib/data";
import { lirePhoto } from "@/lib/photos";
import { embedVideo, formatDate } from "@/lib/utils";

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = await getRealisation((await params).slug);
  if (!r) return { title: "Réalisation introuvable" };
  const image = r.photos[0] ? lirePhoto(r.photos[0]).url : null;
  return { title: r.titre, description: r.resume, openGraph: { title: r.titre, description: r.resume, images: image ? [image] : [] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const [r, rubriques] = await Promise.all([getRealisation((await params).slug), getRubriques()]);
  if (!r) notFound();
  const photos = r.photos.map(lirePhoto);
  const rubrique = r.categorie ? rubriques[r.categorie] : undefined;
  const embed = r.videoUrl ? embedVideo(r.videoUrl) : null;
  return (
    <article className="mx-auto max-w-4xl px-4 py-10">
      <Link href={rubrique ? `/realisations?rubrique=${r.categorie}` : "/realisations"} className="text-bleu underline">{`← ${rubrique ?? "Réalisations de l'UFR"}`}</Link>
      {rubrique && <p className="mt-6"><span className="rounded-full bg-vert-clair px-3 py-1 text-sm font-bold text-vert-fonce">{rubrique}</span></p>}
      <h1 className={`${rubrique ? "mt-3" : "mt-6"} text-3xl md:text-4xl font-extrabold text-bleu-fonce text-balance`}>{r.titre}</h1>
      {(r.date || r.lieu) && <p className="mt-3 text-slate-600">{[r.date && formatDate(r.date), r.lieu].filter(Boolean).join(" · ")}</p>}
      {r.distinction && (
        <div className="mt-6 flex items-center gap-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
          <span className="text-4xl" aria-hidden="true">🏆</span>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-amber-800">Distinction</p>
            <p className="text-xl font-extrabold text-encre">{r.distinction}</p>
          </div>
        </div>
      )}
      <p className="mt-6 text-xl text-slate-700">{r.resume}</p>
      {photos[0] && <img src={photos[0].url} alt={photos[0].legende ?? r.titre} className="mt-6 w-full rounded-2xl" />}
      {r.equipe && <p className="mt-6"><strong>Équipe : </strong>{r.equipe}</p>}
      {r.description && <div className="mt-6"><Markdown>{r.description}</Markdown></div>}
      {r.videoUrl && (embed
        ? <div className="mt-8 aspect-video"><iframe src={embed} title={`Vidéo : ${r.titre}`} className="h-full w-full rounded-2xl" allowFullScreen loading="lazy" /></div>
        : <p className="mt-8"><a href={r.videoUrl} target="_blank" rel="noopener noreferrer" className="text-bleu underline">Voir la vidéo</a></p>)}
      {photos.length > 1 && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-extrabold text-bleu-fonce">{`Photos (${photos.length})`}</h2>
          <Galerie photos={photos} titre={r.titre} />
        </section>
      )}
      <div className="mt-10"><Partage titre={r.titre} /></div>
    </article>
  );
}
