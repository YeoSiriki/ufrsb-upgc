import type { Metadata } from "next";
import Link from "next/link";
import { CarteRealisation } from "@/components/CarteRealisation";
import { Hero } from "@/components/Hero";
import { getRealisations, getRubriques } from "@/lib/data";

export const metadata: Metadata = {
  title: "Réalisations de l'UFR",
  description: "Projets, fabrications, cérémonies et distinctions de l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ rubrique?: string }> }) {
  const { rubrique } = await searchParams;
  const [toutes, rubriques] = await Promise.all([getRealisations(), getRubriques()]);
  // Seules les rubriques qui contiennent au moins une publication sont proposées
  const onglets = Object.entries(rubriques).filter(([slug]) => toutes.some((r) => r.categorie === slug));
  const filtre = rubrique && rubriques[rubrique] ? rubrique : "";
  const liste = filtre ? toutes.filter((r) => r.categorie === filtre) : toutes;
  return (
    <>
      <Hero titre="Réalisations de l'UFR" sousTitre="Projets, fabrications, cérémonies et distinctions de l'UFR des Sciences Biologiques et de ses étudiants." couleur="vert" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Inutile de filtrer si tout est dans la même rubrique */}
        {onglets.length > 0 && toutes.some((r) => r.categorie !== onglets[0][0]) && (
          <nav aria-label="Rubriques des réalisations" className="mb-8">
            <ul className="flex flex-wrap gap-2">
              {[["", "Tout"], ...onglets].map(([k, l]) => (
                <li key={k}>
                  <Link href={k ? `/realisations?rubrique=${k}` : "/realisations"} aria-current={filtre === k ? "page" : undefined}
                    className={`block rounded-full border-2 px-4 py-2 font-semibold ${filtre === k ? "border-vert bg-vert text-white" : "border-slate-200 hover:border-vert"}`}>{l}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {liste.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{liste.map((r) => <CarteRealisation key={r.id} r={r} rubrique={r.categorie ? rubriques[r.categorie] : undefined} />)}</div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-slate-700">Les réalisations de l'UFR seront publiées ici très prochainement.</p>
        )}
      </div>
    </>
  );
}
