// court : libellé de l'onglet sur ordinateur, pour tenir sur une seule ligne
export const NAV_PRINCIPALE: LienNav[] = [
  { href: "/", label: "Accueil" },
  { href: "/comprendre", label: "Comprendre le VIH/SIDA", court: "Comprendre" },
  { href: "/prevention", label: "Prévention" },
  { href: "/depistage", label: "Dépistage" },
  { href: "/centres", label: "Centres de dépistage" },
  { href: "/traitement", label: "Traitement" },
  { href: "/actualites", label: "Actualités", aussi: ["/evenements"] },
];

export const NAV_PLUS: LienNav[] = [
  { href: "/1er-decembre", label: "1er décembre 2026" },
  { href: "/programme", label: "Programme du jour" },
  { href: "/mythes-et-realites", label: "Mythes et réalités" },
  { href: "/jeunes", label: "Jeunes et étudiants" },
  { href: "/temoignages", label: "Témoignages et stigmatisation" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/ressources", label: "Ressources" },
  { href: "/faq", label: "Questions fréquentes" },
  { href: "/quiz", label: "Quiz" },
  { href: "/simulateur", label: "Simulateur pédagogique" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export type LienNav = { href: string; label: string; court?: string; aussi?: string[] };

// Onglet actif : la page elle-même ou l'une de ses sous-pages (un article ou un événement est dans « Actualités »)
export const estActif = (chemin: string | null, n: LienNav) =>
  !!chemin && (n.href === "/" ? chemin === "/" : [n.href, ...(n.aussi ?? [])].some((h) => chemin === h || chemin.startsWith(`${h}/`)));
