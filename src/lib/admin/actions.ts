"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "../prisma";
import { exigerEcriture, journaliser } from "../auth";
import { peutValiderScientifiquement } from "../permissions";
import { slugify } from "../utils";
import { ENTITES, type Champ } from "./entites";

export type EtatFormulaire = { erreur?: string; ok?: string } | undefined;

function lireChamp(c: Champ, f: FormData) {
  const v = f.get(c.nom);
  switch (c.type) {
    case "checkbox": return f.get(c.nom) === "on";
    case "number": return v === null || v === "" ? (c.nom === "ordre" ? 0 : null) : Number(v);
    case "datetime": return v ? new Date(String(v) + (String(v).length === 16 ? ":00Z" : "")) : null; // saisie en heure d'Abidjan (UTC+0)
    case "liste": case "photos": return String(v || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    default: { const s = String(v ?? "").trim(); return s === "" ? null : s; }
  }
}

const delegate = (m: string) => (prisma as unknown as Record<string, { findUnique: Function; create: Function; update: Function; delete: Function; findFirst: Function }>)[m];

export async function enregistrerEntite(cle: string, id: string | null, _e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  const ent = ENTITES[cle];
  if (!ent) return { erreur: "Module inconnu." };
  let u;
  try { u = await exigerEcriture(ent.module); } catch (e) { return { erreur: (e as Error).message }; }
  const db = delegate(ent.modele);
  const avant = id ? await db.findUnique({ where: { id } }) : null;
  if (id && !avant) return { erreur: "Élément introuvable." };

  const data: Record<string, unknown> = {};
  for (const c of ent.champs) {
    if (c.scientifique && !peutValiderScientifiquement(u.role)) continue; // valeur conservée
    const v = lireChamp(c, f);
    if (c.requis && (v === null || v === "" || (typeof v === "number" && isNaN(v)))) return { erreur: `Le champ « ${c.label} » est obligatoire.` };
    if ((c.type === "url" || c.type === "image" || c.type === "fichier") && typeof v === "string" && !/^(https?:\/\/|\/)/.test(v)) return { erreur: `« ${c.label} » doit être une adresse commençant par https:// ou /.` };
    if (c.type === "photos" && (v as string[]).some((l) => !/^(https?:\/\/|\/)/.test(l))) return { erreur: `« ${c.label} » : chaque photo doit être une adresse commençant par https:// ou /.` };
    if (typeof v === "string" && v.length > 50000) return { erreur: `« ${c.label} » est trop long.` };
    data[c.nom] = v;
  }

  const fusion = { ...(avant || {}), ...data } as Record<string, unknown>;
  if (ent.validationAvantPublication && fusion.statut === "PUBLIE" && !fusion.valideParScientifique) {
    return { erreur: "Ce contenu doit être validé par le responsable scientifique avant publication. Enregistrez-le « En attente de validation »." };
  }
  if (ent.modele === "temoignage" && fusion.statut === "PUBLIE" && !fusion.consentementEclaire) {
    return { erreur: "Un témoignage ne peut être publié qu'après recueil du consentement éclairé." };
  }

  if (ent.slug) {
    const base = slugify(String((data.slug as string) || (avant as { slug?: string })?.slug || data[ent.slug] || "element")) || "element";
    let slug = base, n = 1;
    while (await db.findFirst({ where: { slug, ...(id ? { NOT: { id } } : {}) } })) slug = `${base}-${++n}`;
    data.slug = slug;
  }
  if (ent.modele === "article" && !id) data.auteur = data.auteur || u.name;

  try {
    const res = id ? await db.update({ where: { id }, data }) : await db.create({ data });
    await journaliser(u, id ? "modification" : "creation", ent.modele, res.id, { titre: data.titre ?? data.question ?? data.libelle ?? data.nom ?? data.auteurAffiche });
    revalidatePath("/", "layout");
    if (!id) redirect(`/admin/contenus/${cle}/${res.id}?cree=1`);
    return { ok: "Modifications enregistrées." };
  } catch (e) {
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    return { erreur: "Enregistrement impossible : " + (e as Error).message.split("\n").pop() };
  }
}

export async function supprimerEntite(cle: string, id: string) {
  const ent = ENTITES[cle];
  const u = await exigerEcriture(ent.module);
  await delegate(ent.modele).delete({ where: { id } });
  await journaliser(u, "suppression", ent.modele, id);
  revalidatePath("/", "layout");
  redirect(`/admin/contenus/${cle}?supprime=1`);
}
