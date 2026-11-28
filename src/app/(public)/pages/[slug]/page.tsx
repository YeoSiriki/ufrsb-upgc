import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { getPage } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPage((await params).slug);
  return { title: p?.titre ?? "Page introuvable" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPage((await params).slug);
  if (!p) notFound();
  return (
    <>
      <Hero titre={p.titre} couleur="bleu" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Markdown>{p.contenu}</Markdown>
        <p className="mt-8 text-sm text-slate-500">Dernière mise à jour : {formatDate(p.updatedAt)}</p>
      </div>
    </>
  );
}
