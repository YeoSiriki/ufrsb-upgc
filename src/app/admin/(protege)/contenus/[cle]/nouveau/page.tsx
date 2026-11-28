import { notFound } from "next/navigation";
import { exigerLecture } from "@/lib/auth";
import { ENTITES } from "@/lib/admin/entites";
import { enregistrerEntite } from "@/lib/admin/actions";
import { resoudreOptions } from "@/lib/admin/options";
import { peutEcrire, peutValiderScientifiquement } from "@/lib/permissions";
import { FormulaireEntite } from "@/components/admin/FormulaireEntite";
import { Bouton, Carte, Titre } from "@/components/admin/ui";

export default async function Nouveau({ params }: { params: Promise<{ cle: string }> }) {
  const { cle } = await params;
  const ent = ENTITES[cle];
  if (!ent) notFound();
  const u = await exigerLecture(ent.module);
  const champs = await resoudreOptions(ent.champs);
  return (
    <div className="max-w-4xl">
      <Titre actions={<Bouton href={`/admin/contenus/${cle}`} variante="gris">← Retour</Bouton>}>{ent.feminin ? "Nouvelle" : "Nouveau"} {ent.singulier}</Titre>
      <Carte>
        <FormulaireEntite champs={champs} valeurs={{ statut: "BROUILLON" }} action={enregistrerEntite.bind(null, cle, null)} lectureSeule={!peutEcrire(u.role, ent.module)} peutValider={peutValiderScientifiquement(u.role)} />
      </Carte>
    </div>
  );
}
