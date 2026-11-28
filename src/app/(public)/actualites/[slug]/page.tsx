import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Galerie } from "@/components/Galerie";
import { Markdown } from "@/components/Markdown";
import { Partage } from "@/components/Partage";
import { getArticle } from "@/lib/data";
import { lirePhoto } from "@/lib/photos";
import { embedVideo, formatDate } from "@/lib/utils";

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  return a ? { title: a.titre, description: a.resume, openGraph: { title: a.titre, description: a.resume, images: a.imageUrl ? [a.imageUrl] : [] } } : { title: "Article introuvable" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  const embed = a.videoUrl ? embedVideo(a.videoUrl) : null;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/actualites" className="text-bleu underline">← Actualités</Link>
      <p className="mt-6 text-sm text-slate-500">{formatDate(a.datePublication ?? a.createdAt)}{a.auteur && ` · ${a.auteur}`}</p>
      <h1 className="mt-1 text-3xl md:text-4xl font-extrabold text-bleu-fonce text-balance">{a.titre}</h1>
      <p className="mt-4 text-xl text-slate-700">{a.resume}</p>
      {a.imageUrl && <img src={a.imageUrl} alt="" className="mt-6 rounded-2xl w-full" />}
      <div className="mt-8"><Markdown>{a.contenu}</Markdown></div>
      {a.videoUrl && (embed
        ? <div className="mt-8 aspect-video"><iframe src={embed} title="Vidéo" className="w-full h-full rounded-2xl" allowFullScreen loading="lazy" /></div>
        : <p className="mt-8"><a href={a.videoUrl} target="_blank" rel="noopener noreferrer" className="text-bleu underline">Voir la vidéo</a></p>)}
      {a.galerie.length > 0 && (
        <section className="mt-8"><h2 className="font-bold text-xl mb-3">Photographies</h2>
          <Galerie photos={a.galerie.map(lirePhoto)} titre={a.titre} />
        </section>
      )}
      {a.source && <p className="mt-8 text-sm text-slate-600">Source : {a.source}</p>}
      <div className="mt-8"><Partage titre={a.titre} /></div>
    </article>
  );
}
