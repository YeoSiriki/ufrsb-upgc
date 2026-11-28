import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FormSignalement } from "@/components/public/Formulaires";
import { getCentresPublics } from "@/lib/data";
import { TYPES_SIGNALEMENT } from "@/lib/signalement";

export const metadata: Metadata = { title: "Signaler une information incorrecte" };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ centre?: string; type?: string }> }) {
  const sp = await searchParams;
  const centres = await getCentresPublics();
  return (
    <>
      <Hero titre="Signaler une information incorrecte" sousTitre="Adresse erronée, numéro invalide, centre qui ne propose plus le dépistage, information médicale erronée ou lien inaccessible." couleur="rouge" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <FormSignalement types={TYPES_SIGNALEMENT} centre={sp.centre} typeInitial={sp.type} centres={centres.map((c) => ({ slug: c.slug, nom: c.nom }))} />
      </div>
    </>
  );
}
