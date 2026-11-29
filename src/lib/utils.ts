export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

// Lien d'appel vers le premier numéro quand le champ en contient plusieurs (« 05 06 24 99 25 - 27 21 24 24 25 » ou « … / … »)
export function lienAppel(telephone: string) {
  return `tel:${telephone.split(/\s+-\s+|\//)[0].replace(/[^+\d]/g, "")}`;
}

export function formatDate(d: Date | string | null | undefined, withTime = false) {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Abidjan",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

export const SITE = {
  nom: "VIH/SIDA — S'informer, se protéger, se faire dépister",
  nomCourt: "Plateforme VIH/SIDA UPGC",
  slogan: "Informés, dépistés, solidaires : ensemble contre le VIH",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  universite: "Université Peleforo Gon Coulibaly (UPGC)",
  ufr: "UFR des Sciences Biologiques",
  ville: "Korhogo, Côte d'Ivoire",
};

// Lien YouTube → lecteur intégré sans cookie ; null pour toute autre adresse (affichée en simple lien)
export function embedVideo(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  return yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : null;
}

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}
