import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { AnnuaireCentres } from "@/components/public/AnnuaireCentres";
import { getCentresPublics } from "@/lib/data";
import Link from "next/link";

export const metadata: Metadata = { title: "Centres de dépistage en Côte d'Ivoire", description: "Carte interactive et annuaire des structures de dépistage du VIH en Côte d'Ivoire : recherche par ville, région, district, département, type ou proximité." };
export const revalidate = 120;

export default async function Page() {
  const centres = await getCentresPublics();
  return (
    <>
      <Hero titre="Centres de dépistage en Côte d'Ivoire" sousTitre="Trouvez une structure de santé qui propose le dépistage du VIH, consultez ses informations et obtenez l'itinéraire." couleur="rouge" />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <AnnuaireCentres centres={centres} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 text-[15px]">
          <div className="rounded-2xl bg-bleu-clair p-5"><strong className="block text-bleu-fonce">Des informations vérifiées</strong>Une structure n'est publiée qu'après vérification auprès des autorités sanitaires ou de ses responsables. La date de dernière vérification figure sur chaque fiche.</div>
          <div className="rounded-2xl bg-rouge-clair p-5"><strong className="block text-rouge">Une information incorrecte ?</strong>Adresse erronée, numéro invalide, centre qui ne propose plus le dépistage : <Link href="/signaler" className="underline font-semibold">signalez-le</Link>, notre équipe vérifiera.</div>
        </div>
      </div>
    </>
  );
}
