import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { getArticles, getCategories, getEvenements } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Actualités et événements", description: "Articles, campagnes, activités de l'UPGC et calendrier des événements de sensibilisation." };
export const revalidate = 120;

export default async function Page({ searchParams }: { searchParams: Promise<{ categorie?: string }> }) {
  const { categorie } = await searchParams;
  const [articles, cats, evts] = await Promise.all([getArticles(undefined, categorie), getCategories("ARTICLE"), getEvenements()]);
  const now = new Date();
  const aVenir = evts.filter((e) => (e.dateFin ?? e.dateDebut) >= now && e.statut === "PUBLIE").reverse();
  const passes = evts.filter((e) => !aVenir.includes(e));
  return (
    <>
      <Hero titre="Actualités et événements" sousTitre="Campagnes, activités de l'UPGC, comptes rendus et journées internationales de santé." couleur="bleu" />
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <nav aria-label="Catégories" className="flex flex-wrap gap-2 mb-6">
            <Link href="/actualites" className={`rounded-full px-4 py-1.5 text-sm font-semibold border ${!categorie ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>Toutes</Link>
            {cats.map((c) => <Link key={c.slug} href={`/actualites?categorie=${c.slug}`} className={`rounded-full px-4 py-1.5 text-sm font-semibold border ${categorie === c.slug ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>{c.nom}</Link>)}
          </nav>
          <div className="grid gap-5 sm:grid-cols-2">
            {articles.map((a) => (
              <Link key={a.id} href={`/actualites/${a.slug}`} className="rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md flex flex-col">
                {a.imageUrl ? <img src={a.imageUrl} alt="" loading="lazy" className="h-44 w-full object-cover" /> : <div className="h-2 bg-rouge" />}
                <div className="p-5">
                  <p className="text-xs font-semibold text-slate-500">{formatDate(a.datePublication ?? a.createdAt)} · {cats.find((c) => c.slug === a.categorie)?.nom ?? a.categorie}</p>
                  <h2 className="mt-1 font-bold text-lg">{a.titre}</h2>
                  <p className="mt-2 text-slate-700 text-[15px]">{a.resume}</p>
                </div>
              </Link>
            ))}
            {articles.length === 0 && <p className="text-slate-600">Aucun article dans cette catégorie pour le moment.</p>}
          </div>
        </div>
        <aside aria-labelledby="cal">
          <h2 id="cal" className="text-xl font-extrabold text-bleu-fonce">Calendrier des événements</h2>
          <ul className="mt-4 space-y-3">
            {aVenir.map((e) => <CarteEvt key={e.id} e={e} />)}
            {aVenir.length === 0 && <li className="text-slate-600">Aucun événement à venir.</li>}
          </ul>
          {passes.length > 0 && <>
            <h3 className="mt-8 font-bold text-slate-600">Événements passés</h3>
            <ul className="mt-3 space-y-3 opacity-80">{passes.map((e) => <CarteEvt key={e.id} e={e} />)}</ul>
          </>}
        </aside>
      </div>
    </>
  );
}

function CarteEvt({ e }: { e: { slug: string; titre: string; dateDebut: Date; lieu: string } }) {
  const d = e.dateDebut;
  return (
    <li><Link href={`/evenements/${e.slug}`} className="flex gap-3 rounded-xl border border-slate-200 p-3 hover:border-rouge">
      <span className="shrink-0 w-14 rounded-lg bg-rouge text-white text-center py-1.5 leading-tight">
        <span className="block text-xl font-black">{d.toLocaleDateString("fr-FR", { day: "numeric", timeZone: "Africa/Abidjan" })}</span>
        <span className="block text-[11px] uppercase">{d.toLocaleDateString("fr-FR", { month: "short", timeZone: "Africa/Abidjan" })}</span>
      </span>
      <span><span className="block font-bold leading-snug">{e.titre}</span><span className="text-sm text-slate-600">{e.lieu}</span></span>
    </Link></li>
  );
}
