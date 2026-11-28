import type { Role } from "@prisma/client";

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Administrateur principal",
  EDITEUR: "Éditeur de contenu",
  SCIENTIFIQUE: "Responsable scientifique",
  GESTIONNAIRE: "Gestionnaire des centres",
};

export type Module =
  | "dashboard"
  | "centres"
  | "signalements"
  | "articles"
  | "evenements"
  | "realisations"
  | "ressources"
  | "faq"
  | "pages"
  | "temoignages"
  | "statistiques"
  | "categories"
  | "messages"
  | "utilisateurs"
  | "journal"
  | "parametres"
  | "fichiers";

// Qui peut consulter / modifier chaque module
const ACCES: Record<Module, { lire: Role[]; ecrire: Role[] }> = {
  dashboard: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE", "GESTIONNAIRE"], ecrire: ["ADMIN"] },
  centres: { lire: ["ADMIN", "GESTIONNAIRE", "SCIENTIFIQUE"], ecrire: ["ADMIN", "GESTIONNAIRE"] },
  signalements: { lire: ["ADMIN", "GESTIONNAIRE", "SCIENTIFIQUE"], ecrire: ["ADMIN", "GESTIONNAIRE", "SCIENTIFIQUE"] },
  articles: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"] },
  evenements: { lire: ["ADMIN", "EDITEUR"], ecrire: ["ADMIN", "EDITEUR"] },
  realisations: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"] },
  ressources: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"] },
  faq: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"] },
  pages: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR"] },
  temoignages: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"] },
  statistiques: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE"], ecrire: ["ADMIN", "SCIENTIFIQUE"] },
  categories: { lire: ["ADMIN", "EDITEUR"], ecrire: ["ADMIN", "EDITEUR"] },
  messages: { lire: ["ADMIN"], ecrire: ["ADMIN"] },
  utilisateurs: { lire: ["ADMIN"], ecrire: ["ADMIN"] },
  journal: { lire: ["ADMIN"], ecrire: [] },
  parametres: { lire: ["ADMIN"], ecrire: ["ADMIN"] },
  fichiers: { lire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE", "GESTIONNAIRE"], ecrire: ["ADMIN", "EDITEUR", "SCIENTIFIQUE", "GESTIONNAIRE"] },
};

export function peutLire(role: Role | undefined, m: Module) {
  return !!role && ACCES[m].lire.includes(role);
}
export function peutEcrire(role: Role | undefined, m: Module) {
  return !!role && ACCES[m].ecrire.includes(role);
}
// Validation scientifique : seuls le responsable scientifique et l'administrateur principal
export function peutValiderScientifiquement(role: Role | undefined) {
  return role === "ADMIN" || role === "SCIENTIFIQUE";
}
// Vérification / publication des centres
export function peutVerifierCentres(role: Role | undefined) {
  return role === "ADMIN" || role === "GESTIONNAIRE";
}
