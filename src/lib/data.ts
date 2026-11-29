import { prisma } from "./prisma";
import { RESEAUX_SOCIAUX } from "@/content/accueil";
import type { Prisma } from "@prisma/client";

// Règle centrale : seuls les centres VÉRIFIÉS et publiés sont visibles du public.
export function filtreCentresPublics(): Prisma.CentreWhereInput {
  return { publie: true, statut: "VERIFIE" };
}

export type CentrePublic = {
  id: string; slug: string; nom: string; type: string; district: string; region: string; departement: string; ville: string;
  adresse: string; telephone: string | null; email: string | null; latitude: number; longitude: number; horaires: string | null;
  services: string[]; coutInfo: string | null; dateVerification: string | null; statut: string;
};

export async function getCentresPublics(): Promise<CentrePublic[]> {
  const rows = await prisma.centre.findMany({ where: filtreCentresPublics(), orderBy: [{ district: "asc" }, { ville: "asc" }, { nom: "asc" }] });
  return rows.map((c) => ({
    id: c.id, slug: c.slug, nom: c.nom, type: c.type, district: c.district, region: c.region, departement: c.departement, ville: c.ville,
    adresse: c.adresse, telephone: c.telephone, email: c.email, latitude: c.latitude, longitude: c.longitude, horaires: c.horaires,
    services: c.services, coutInfo: c.coutInfo, dateVerification: c.dateVerification?.toISOString() ?? null, statut: c.statut,
  }));
}

const publie = (): { statut: "PUBLIE"; OR: Prisma.ArticleWhereInput[] } => ({ statut: "PUBLIE", OR: [{ datePublication: null }, { datePublication: { lte: new Date() } }] });

export const getArticles = (take?: number, categorie?: string) =>
  prisma.article.findMany({ where: { ...publie(), ...(categorie ? { categorie } : {}) }, orderBy: [{ datePublication: "desc" }, { createdAt: "desc" }], take });

export const getArticle = (slug: string) => prisma.article.findFirst({ where: { slug, ...publie() } });

export const getEvenements = () => prisma.evenement.findMany({ where: { statut: { in: ["PUBLIE", "ARCHIVE"] } }, orderBy: { dateDebut: "desc" } });
export const getEvenement = (slug: string) => prisma.evenement.findFirst({ where: { slug, statut: { in: ["PUBLIE", "ARCHIVE"] } } });

// Événement dont on suit le programme : celui du jour (de préférence avec un déroulé horaire), sinon le prochain, sinon le plus récent.
export async function getEvenementDuJour() {
  const debut = new Date();
  debut.setUTCHours(0, 0, 0, 0);
  const fin = new Date(+debut + 86_400_000);
  const duJour = await prisma.evenement.findMany({ where: { statut: "PUBLIE", dateDebut: { gte: debut, lt: fin } }, orderBy: { dateDebut: "asc" } });
  return duJour.find((e) => e.deroule.length) ?? duJour[0]
    ?? await prisma.evenement.findFirst({ where: { statut: "PUBLIE", dateDebut: { gte: fin } }, orderBy: { dateDebut: "asc" } })
    ?? await prisma.evenement.findFirst({ where: { statut: { in: ["PUBLIE", "ARCHIVE"] } }, orderBy: { dateDebut: "desc" } });
}

export const getRealisations = (categorie?: string, take?: number) =>
  prisma.realisation.findMany({ where: { statut: "PUBLIE", ...(categorie ? { categorie } : {}) }, orderBy: [{ date: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }], take });
export const getRealisation = (slug: string) => prisma.realisation.findFirst({ where: { slug, statut: "PUBLIE" } });
// Rubriques des réalisations (choisies par l'administrateur), sous la forme { slug: nom }
export const getRubriques = async () => Object.fromEntries((await getCategories("REALISATION")).map((c) => [c.slug, c.nom])) as Record<string, string>;

export const getRessources = () => prisma.ressource.findMany({ where: { statut: "PUBLIE" }, orderBy: [{ categorie: "asc" }, { titre: "asc" }] });
export const getFaq = () => prisma.faq.findMany({ where: { statut: "PUBLIE" }, orderBy: [{ theme: "asc" }, { ordre: "asc" }] });
export const getTemoignages = () => prisma.temoignage.findMany({ where: { statut: "PUBLIE", consentementEclaire: true }, orderBy: { createdAt: "desc" } });
export const getStatistiques = () => prisma.statistique.findMany({ where: { statut: "PUBLIE" }, orderBy: [{ perimetre: "asc" }, { ordre: "asc" }] });
export const getPage = (slug: string) => prisma.page.findFirst({ where: { slug, statut: "PUBLIE", OR: [{ datePublication: null }, { datePublication: { lte: new Date() } }] } });
export const getCategories = (usage: "ARTICLE" | "RESSOURCE" | "REALISATION") => prisma.categorie.findMany({ where: { usage }, orderBy: { ordre: "asc" } });

export async function getParametres() {
  const rows = await prisma.parametre.findMany();
  return Object.fromEntries(rows.map((r) => [r.cle, r.valeur])) as Record<string, string>;
}

// Réseaux sociaux de l'université : lien officiel par défaut, remplacé par le paramètre s'il existe, masqué s'il a été vidé.
export async function getReseauxSociaux() {
  let p: Record<string, string> = {};
  try { p = await getParametres(); } catch {}
  return RESEAUX_SOCIAUX.flatMap((r) => {
    const url = r.cle in p ? p[r.cle] : r.url;
    return url && !estProvisoire(url) ? [{ ...r, url }] : [];
  });
}

// Textes d'attente des données initiales (« À renseigner », « sera précisé ici »…) : jamais affichés comme une vraie valeur
const PROVISOIRE = /^\s*à (renseigner|désigner|compléter)\b|sera précisé ici|sera publiée? par l'UFR|à compléter dans l'espace/i;
export const estProvisoire = (t?: string | null) => !t?.trim() || PROVISOIRE.test(t);

// Pour le site public : un paramètre vide ou encore « À renseigner » n'est pas affiché
export async function getParametresPublics() {
  return Object.fromEntries(Object.entries(await getParametres()).filter(([, v]) => !estProvisoire(v))) as Record<string, string | undefined>;
}

export const THEMES_FAQ: Record<string, string> = {
  comprendre: "Comprendre le VIH",
  transmission: "Transmission",
  prevention: "Prévention",
  depistage: "Dépistage",
  traitement: "Traitement",
  "vie-quotidienne": "Vie quotidienne",
  droits: "Droits et confidentialité",
};
