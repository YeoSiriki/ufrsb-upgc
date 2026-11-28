// Une photo est enregistrée sur une ligne : « adresse » ou « adresse | légende ».
export type Photo = { url: string; legende: string | null };

export function lirePhoto(ligne: string): Photo {
  const [url, ...legende] = ligne.split("|");
  return { url: url.trim(), legende: legende.join(" ").replace(/\s+/g, " ").trim() || null };
}

// Pendant la saisie, la légende est conservée telle quelle (espaces compris) ; lirePhoto la nettoie à l'affichage.
export function ecrirePhoto(url: string, legende: string) {
  const l = legende.replace(/[|\r\n]/g, " ");
  return l.trim() ? `${url} | ${l}` : url;
}

export const legendeSaisie = (ligne: string) => {
  const i = ligne.indexOf("|");
  return i < 0 ? "" : ligne.slice(i + 1).replace(/^ /, "");
};
