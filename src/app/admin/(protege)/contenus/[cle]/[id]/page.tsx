import { notFound } from "next/navigation";
import { exigerLecture } from "@/lib/auth";
import { ENTITES } from "@/lib/admin/entites";
import { enregistrerEntite, supprimerEntite } from "@/lib/admin/actions";
import { resoudreOptions } from "@/lib/admin/options";
import { prisma } from "@/lib/prisma";
import { peutEcrire, peutValiderScientifiquement } from "@/lib/permissions";
import { FormulaireEntite } from "@/components/admin/FormulaireEntite";
import { BoutonSupprimer } from "@/components/admin/BoutonSupprimer";
import { Bouton, Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Edition({ params, searchParams }: { params: Promise<{ cle: string; id: string }>; searchParams: Promise<{ cree?: string }> }) {
  const { cle, id } = await params;
  const sp = await searchParams;
  const ent = ENTITES[cle];
  if (!ent) notFound();
  const u = await exigerLecture(ent.module);
  const v = await (prisma as unknown as Record<string, { findUnique: Function }>)[ent.modele].findUnique({ where: { id } }) as Record<string, unknown> | null;
  if (!v) notFound();
  const champs = await resoudreOptions(ent.champs);
  const ecrire = peutEcrire(u.role, ent.module);
  const lienPublic = ent.modele === "article" ? `/actualites/${v.slug}` : ent.modele === "evenement" ? `/evenements/${v.slug}` : ent.modele === "realisation" ? `/realisations/${v.slug}` : ent.modele === "page" ? `/pages/${v.slug}` : null;
  return (
    <div className="max-w-4xl">
      <Titre actions={<>{ent.modele === "evenement" && <Bouton href={`/admin/programme?evenement=${id}`}>Programme du jour (horaires)</Bouton>}{lienPublic && <Bouton href={lienPublic} variante="gris">Voir sur le site ↗</Bouton>}<Bouton href={`/admin/contenus/${cle}`} variante="gris">← Retour</Bouton></>}>Modifier : {String(v.titre ?? v.question ?? v.libelle ?? v.nom ?? v.auteurAffiche ?? "")}</Titre>
      <p className="mb-4 text-xs text-slate-500">Créé le {formatDate(v.createdAt as Date, true)}{v.updatedAt ? ` · modifié le ${formatDate(v.updatedAt as Date, true)}` : ""}{v.slug ? ` · adresse : ${v.slug}` : ""}</p>
      {ent.validationAvantPublication && <p className="mb-4 rounded-lg bg-amber-50 border border-amber-300 p-3 text-sm">Ce type de contenu ne peut être publié qu'après <strong>validation par le responsable scientifique</strong>.</p>}
      <Carte>
        <FormulaireEntite champs={champs} valeurs={v} action={enregistrerEntite.bind(null, cle, id)} lectureSeule={!ecrire} peutValider={peutValiderScientifiquement(u.role)} cree={!!sp.cree} />
      </Carte>
      {ecrire && <div className="mt-6"><BoutonSupprimer action={supprimerEntite.bind(null, cle, id)} /></div>}
    </div>
  );
}
