import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { stigmatisation } from "@/content/rubriques";
import { getTemoignages } from "@/lib/data";

export const metadata: Metadata = { title: stigmatisation.titre, description: stigmatisation.sousTitre };
export const revalidate = 300;

export default async function Page() {
  const t = await getTemoignages();
  const apres = (
    <section id="temoignages" className="mb-12">
      <h2 className="text-2xl md:text-3xl font-extrabold text-bleu-fonce mb-4 pb-2 border-b-2 border-rouge/20">Témoignages et messages de solidarité</h2>
      {t.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-5 text-slate-700">Les témoignages de personnes vivant avec le VIH, d'acteurs communautaires et de professionnels de santé seront publiés ici, uniquement après recueil de leur consentement éclairé et validation par l'équipe de la plateforme.</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {t.map((x) => (
            <figure key={x.id} className="rounded-2xl bg-slate-50 p-6 border-l-4 border-rouge">
              <blockquote className="text-lg italic">« {x.contenu} »</blockquote>
              <figcaption className="mt-3 text-sm font-semibold">{x.auteurAffiche} <span className="text-slate-600 font-normal">— {x.profil}</span></figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
  return <RubriquePage r={stigmatisation} apres={apres} />;
}
