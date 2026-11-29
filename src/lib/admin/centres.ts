"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { z } from "zod";
import { prisma } from "../prisma";
import { exigerEcriture, journaliser } from "../auth";
import { slugify } from "../utils";
import { DISTRICTS } from "../geo";
import type { EtatFormulaire } from "./actions";

const vide = (s: unknown) => { const t = String(s ?? "").trim(); return t === "" ? null : t; };

const schema = z.object({
  nom: z.string().trim().min(3).max(200),
  type: z.string().trim().min(2).max(100),
  district: z.string().trim().min(2).max(100),
  region: z.string().trim().min(2).max(100),
  departement: z.string().trim().min(2).max(100),
  ville: z.string().trim().min(2).max(100),
  adresse: z.string().trim().min(2).max(300),
  telephone: z.string().trim().max(60).regex(/^[+\d\s().-]*$/, "Téléphone : chiffres, espaces et + uniquement").nullable(),
  email: z.string().trim().email().max(200).nullable(),
  latitude: z.number().min(4.1).max(10.9, "Latitude hors de la Côte d'Ivoire"),
  longitude: z.number().min(-8.7).max(-2.3, "Longitude hors de la Côte d'Ivoire"),
  horaires: z.string().trim().max(300).nullable(),
  services: z.array(z.string().max(100)).max(30),
  coutInfo: z.string().trim().max(300).nullable(),
  sourceVerification: z.string().trim().max(300).nullable(),
  notesInternes: z.string().trim().max(3000).nullable(),
});

function lire(f: FormData) {
  return {
    nom: String(f.get("nom") ?? ""), type: String(f.get("type") ?? ""), district: String(f.get("district") ?? ""), region: String(f.get("region") ?? ""),
    departement: String(f.get("departement") ?? ""), ville: String(f.get("ville") ?? ""), adresse: String(f.get("adresse") ?? ""),
    telephone: vide(f.get("telephone")), email: vide(f.get("email")),
    latitude: Number(String(f.get("latitude") ?? "").replace(",", ".")), longitude: Number(String(f.get("longitude") ?? "").replace(",", ".")),
    horaires: vide(f.get("horaires")), services: f.getAll("services").map(String), coutInfo: vide(f.get("coutInfo")),
    sourceVerification: vide(f.get("sourceVerification")), notesInternes: vide(f.get("notesInternes")),
  };
}

async function slugUnique(base: string, id?: string) {
  const b = slugify(base) || "centre";
  let s = b, n = 1;
  while (await prisma.centre.findFirst({ where: { slug: s, ...(id ? { NOT: { id } } : {}) } })) s = `${b}-${++n}`;
  return s;
}

function diff(avant: Record<string, unknown>, apres: Record<string, unknown>) {
  const d: Record<string, { avant: unknown; apres: unknown }> = {};
  for (const k of Object.keys(apres)) if (JSON.stringify(avant[k]) !== JSON.stringify(apres[k])) d[k] = { avant: avant[k], apres: apres[k] };
  return d;
}

export async function enregistrerCentre(id: string | null, _e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("centres"); } catch (e) { return { erreur: (e as Error).message }; }
  const p = schema.safeParse(lire(f));
  if (!p.success) return { erreur: p.error.issues.map((i) => `${i.path.join(".")} : ${i.message}`).join(" · ") };
  const d = p.data;
  const avant = id ? await prisma.centre.findUnique({ where: { id } }) : null;
  if (id && !avant) return { erreur: "Centre introuvable." };
  // Toute modification d'une information pratique d'un centre vérifié le repasse « à vérifier » (sauf si l'on re-vérifie)
  const champsSensibles = ["nom", "adresse", "telephone", "latitude", "longitude", "services", "horaires", "coutInfo"] as const;
  const modifSensible = avant && champsSensibles.some((k) => JSON.stringify(avant[k]) !== JSON.stringify(d[k]));
  const data: Record<string, unknown> = { ...d };
  if (avant?.statut === "VERIFIE" && modifSensible) { data.statut = "A_VERIFIER"; data.publie = false; }
  if (id) {
    await prisma.centre.update({ where: { id }, data });
    const changements = diff(avant as unknown as Record<string, unknown>, data);
    await prisma.centreHistorique.create({ data: { centreId: id, auteur: u.email, action: "modification", details: changements as never } });
    await journaliser(u, "modification", "centre", id, { champs: Object.keys(changements) });
    revalidatePath("/centres", "layout");
    return { ok: modifSensible && avant?.statut === "VERIFIE" ? "Enregistré. Des informations pratiques ont changé : la fiche est repassée « À vérifier » et a été dépubliée jusqu'à nouvelle vérification." : "Modifications enregistrées." };
  }
  const c = await prisma.centre.create({ data: { ...d, slug: await slugUnique(`${d.nom}-${d.ville}`), statut: "A_VERIFIER", historique: { create: { auteur: u.email, action: "creation" } } } });
  await journaliser(u, "creation", "centre", c.id, { nom: d.nom });
  redirect(`/admin/centres/${c.id}?cree=1`);
}

export async function changerStatutCentre(id: string, action: "verifier" | "publier" | "depublier" | "desactiver" | "a-verifier", f?: FormData) {
  const u = await exigerEcriture("centres");
  const c = await prisma.centre.findUniqueOrThrow({ where: { id } });
  let data: Record<string, unknown> = {};
  let erreur: string | null = null;
  if (action === "verifier") {
    const source = vide(f?.get("source")) ?? c.sourceVerification;
    if (!source) erreur = "Indiquez la source de la vérification (ex. liste officielle PNLS, appel au responsable du centre).";
    else data = { statut: "VERIFIE", dateVerification: new Date(), verifiePar: u.name, sourceVerification: source };
  } else if (action === "publier") {
    if (c.statut !== "VERIFIE" || !c.dateVerification) erreur = "Seul un centre vérifié peut être publié.";
    else data = { publie: true };
  } else if (action === "depublier") data = { publie: false };
  else if (action === "desactiver") data = { statut: "DESACTIVE", publie: false };
  else if (action === "a-verifier") data = { statut: "A_VERIFIER", publie: false };
  if (erreur) redirect(`/admin/centres/${id}?erreur=${encodeURIComponent(erreur)}`);
  await prisma.centre.update({ where: { id }, data });
  await prisma.centreHistorique.create({ data: { centreId: id, auteur: u.email, action, details: data as never } });
  await journaliser(u, action, "centre", id);
  revalidatePath("/", "layout");
  redirect(`/admin/centres/${id}?ok=${action}`);
}

// Actions groupées depuis la liste : vérifier et publier, ou dépublier, les centres cochés.
export async function traiterCentresGroupe(_e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("centres"); } catch (e) { return { erreur: (e as Error).message }; }
  const ids = f.getAll("ids").map(String);
  const action = f.get("action");
  if (ids.length === 0) return { erreur: "Cochez au moins un centre." };
  if (action !== "verifier-publier" && action !== "depublier") return { erreur: "Action inconnue." };
  // Un centre désactivé n'est jamais republié en masse : il faut le rouvrir depuis sa fiche.
  const centres = await prisma.centre.findMany({ where: { id: { in: ids }, statut: { not: "DESACTIVE" } } });
  const ignores = ids.length - centres.length;
  const operations = [];
  if (action === "verifier-publier") {
    const source = vide(f.get("source"));
    const sansSource = centres.filter((c) => !c.sourceVerification);
    if (sansSource.length && !source) return { erreur: `Indiquez la source de la vérification : ${sansSource.length} centre(s) coché(s) n'en ont pas (${sansSource.slice(0, 3).map((c) => c.nom).join(", ")}${sansSource.length > 3 ? "…" : ""}).` };
    const date = new Date();
    for (const c of centres) {
      const data = { statut: "VERIFIE" as const, dateVerification: date, verifiePar: u.name, sourceVerification: c.sourceVerification ?? source, publie: true };
      operations.push(prisma.centre.update({ where: { id: c.id }, data }), prisma.centreHistorique.create({ data: { centreId: c.id, auteur: u.email, action: "verifier-publier (groupé)", details: data as never } }));
    }
  } else {
    for (const c of centres.filter((x) => x.publie)) {
      operations.push(prisma.centre.update({ where: { id: c.id }, data: { publie: false } }), prisma.centreHistorique.create({ data: { centreId: c.id, auteur: u.email, action: "depublier (groupé)" } }));
    }
  }
  await prisma.$transaction(operations);
  const n = operations.length / 2;
  await journaliser(u, `${action} (groupé)`, "centre", undefined, { nombre: n });
  revalidatePath("/", "layout");
  const fin = ignores ? ` ${ignores} centre(s) désactivé(s) ignoré(s).` : "";
  return { ok: action === "verifier-publier" ? `${n} centre(s) vérifié(s) et publié(s) sur le site.${fin}` : `${n} centre(s) retiré(s) du site.${fin}` };
}

export async function supprimerCentre(id: string) {
  const u = await exigerEcriture("centres");
  const c = await prisma.centre.delete({ where: { id } });
  await journaliser(u, "suppression", "centre", id, { nom: c.nom });
  revalidatePath("/", "layout");
  redirect("/admin/centres?supprime=1");
}

// ---------- Import CSV / Excel ----------
const ALIAS: Record<string, string> = {
  nom: "nom", "nom du centre": "nom", structure: "nom", type: "type", "type de structure": "type", district: "district", "district autonome": "district",
  region: "region", région: "region", departement: "departement", département: "departement", ville: "ville", commune: "ville", "ville ou commune": "ville",
  adresse: "adresse", telephone: "telephone", téléphone: "telephone", tel: "telephone", email: "email", courriel: "email", latitude: "latitude", lat: "latitude",
  longitude: "longitude", lng: "longitude", lon: "longitude", horaires: "horaires", services: "services", cout: "coutInfo", coût: "coutInfo", coutinfo: "coutInfo", gratuite: "coutInfo",
  source: "sourceVerification", sourceverification: "sourceVerification", "source de verification": "sourceVerification", notes: "notesInternes",
};

// Nom comparable entre fichiers : « HG public de Bonoua » et « Hôpital général (HG) de Bonoua » désignent le même centre
const ABREVIATIONS: Record<string, string> = { hg: "hopital-general", chr: "centre-hospitalier-regional", chu: "centre-hospitalier-universitaire", csu: "centre-de-sante-urbain", fsu: "formation-sanitaire-urbaine" };
const MOTS_VIDES = new Set(["public", "de", "d", "du", "des", "la", "le", "l"]);
const nomComparable = (nom: string) =>
  slugify(nom.replace(/\([^)]*\)/g, " ")).split("-").flatMap((m) => (ABREVIATIONS[m] ?? m).split("-")).filter((m) => m && !MOTS_VIDES.has(m)).join("-");

export type RapportImport = { crees: number; maj: number; simulation: boolean; erreurs: { ligne: number; message: string }[] } | { erreur: string } | undefined;

export async function importerCentres(_e: RapportImport, f: FormData): Promise<RapportImport> {
  let u;
  try { u = await exigerEcriture("centres"); } catch (e) { return { erreur: (e as Error).message }; }
  const fichier = f.get("fichier");
  if (!(fichier instanceof File) || fichier.size === 0) return { erreur: "Choisissez un fichier CSV ou Excel." };
  if (fichier.size > 5 * 1024 * 1024) return { erreur: "Fichier trop volumineux (5 Mo maximum)." };
  const nomF = fichier.name.toLowerCase();
  let lignes: Record<string, unknown>[] = [];
  try {
    if (nomF.endsWith(".csv")) {
      const texte = await fichier.text();
      lignes = Papa.parse<Record<string, unknown>>(texte, { header: true, skipEmptyLines: true, delimitersToGuess: [",", ";", "\t"] }).data;
    } else if (nomF.endsWith(".xlsx") || nomF.endsWith(".xls")) {
      const wb = XLSX.read(Buffer.from(await fichier.arrayBuffer()), { type: "buffer" });
      lignes = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    } else return { erreur: "Format non pris en charge (CSV, XLSX ou XLS)." };
  } catch { return { erreur: "Lecture du fichier impossible." }; }
  if (lignes.length > 5000) return { erreur: "5 000 lignes maximum par import." };

  const regionsConnues = new Map(DISTRICTS.flatMap((d) => d.regions.map((r) => [slugify(r), { r, d: d.nom }])));
  const dryRun = f.get("simulation") === "on";
  const rapport = { crees: 0, maj: 0, simulation: dryRun, erreurs: [] as { ligne: number; message: string }[] };
  for (const [i, brut] of lignes.entries()) {
    const l: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(brut)) { const cle = ALIAS[k.trim().toLowerCase()]; if (cle) l[cle] = v; }
    const reg = regionsConnues.get(slugify(String(l.region ?? "")));
    const candidat = {
      nom: String(l.nom ?? ""), type: String(l.type ?? "Autre") || "Autre", district: String(l.district || reg?.d || ""), region: reg?.r ?? String(l.region ?? ""),
      departement: String(l.departement ?? l.ville ?? ""), ville: String(l.ville ?? ""), adresse: String(l.adresse ?? ""), telephone: vide(l.telephone), email: vide(l.email),
      latitude: Number(String(l.latitude ?? "").replace(",", ".")), longitude: Number(String(l.longitude ?? "").replace(",", ".")),
      horaires: vide(l.horaires), services: String(l.services ?? "").split(/[;|]/).map((s) => s.trim()).filter(Boolean), coutInfo: vide(l.coutInfo),
      sourceVerification: vide(l.sourceVerification), notesInternes: vide(l.notesInternes),
    };
    const p = schema.safeParse(candidat);
    if (!p.success) { rapport.erreurs.push({ ligne: i + 2, message: p.error.issues.map((x) => `${x.path.join(".")} : ${x.message}`).join(" · ") }); continue; }
    const memeVille = await prisma.centre.findMany({ where: { ville: { equals: p.data.ville, mode: "insensitive" } }, select: { id: true, nom: true } });
    const existant = memeVille.find((c) => nomComparable(c.nom) === nomComparable(p.data.nom));
    if (dryRun) { if (existant) rapport.maj++; else rapport.crees++; continue; }
    // Les centres importés sont toujours « À vérifier » et non publiés : la vérification reste obligatoire.
    if (existant) {
      await prisma.centre.update({ where: { id: existant.id }, data: { ...p.data, statut: "A_VERIFIER", publie: false } });
      await prisma.centreHistorique.create({ data: { centreId: existant.id, auteur: u.email, action: "import", details: { fichier: fichier.name } } });
      rapport.maj++;
    } else {
      await prisma.centre.create({ data: { ...p.data, slug: await slugUnique(`${p.data.nom}-${p.data.ville}`), statut: "A_VERIFIER", historique: { create: { auteur: u.email, action: "import", details: { fichier: fichier.name } } } } });
      rapport.crees++;
    }
  }
  if (!dryRun) await journaliser(u, "import", "centre", undefined, { fichier: fichier.name, crees: rapport.crees, maj: rapport.maj, erreurs: rapport.erreurs.length });
  revalidatePath("/admin/centres");
  return rapport;
}
