// Déroulé horaire d'un événement, une activité par ligne :
// « 08:00 | Accueil des invités | Hall de l'UFR » ou « 08:00-08:30 | … » (heure de fin facultative).
// Les heures sont celles de Côte d'Ivoire (GMT), le jour est celui de l'événement.
export type Activite = { debut: number; fin: number; titre: string; detail: string | null };

const HEURE = /^\s*(\d{1,2})\s*[h:]\s*(\d{2})?\s*$/i;

export const ligneDerouleValide = (ligne: string) => {
  const [plage, titre] = ligne.split("|");
  return !!titre?.trim() && plage.split(/[-–]/).every((h) => HEURE.test(h));
};

export function lireDeroule(lignes: string[], jour: Date, finEvenement?: Date | null): Activite[] {
  const base = Date.UTC(jour.getUTCFullYear(), jour.getUTCMonth(), jour.getUTCDate());
  const heure = (h: string) => { const m = h.match(HEURE); return m ? base + (Number(m[1]) * 60 + Number(m[2] ?? 0)) * 60_000 : null; };
  const brut = lignes.filter(ligneDerouleValide).map((l) => {
    const [plage, titre, ...detail] = l.split("|").map((x) => x.trim());
    const [debut, fin] = plage.split(/[-–]/);
    return { debut: heure(debut)!, finSaisie: fin ? heure(fin) : null, titre, detail: detail.join(" · ") || null };
  }).sort((a, b) => a.debut - b.debut);
  return brut.map((a, i) => ({
    debut: a.debut,
    fin: a.finSaisie ?? brut[i + 1]?.debut ?? finEvenement?.getTime() ?? a.debut + 3_600_000,
    titre: a.titre,
    detail: a.detail,
  }));
}

export const heureGMT = (t: number) => new Date(t).toISOString().slice(11, 16);

// Une ligne du déroulé telle qu'on la saisit dans l'onglet « Programme du jour » (heures au format « 08:00 »)
export type LigneProgramme = { debut: string; fin: string; titre: string; detail: string };

const hhmm = (h = "") => { const m = h.match(HEURE); return m ? `${m[1].padStart(2, "0")}:${m[2] ?? "00"}` : ""; };

export function lireLigne(ligne: string): LigneProgramme {
  const [plage = "", titre = "", ...detail] = ligne.split("|").map((x) => x.trim());
  const [debut, fin] = plage.split(/[-–]/);
  return { debut: hhmm(debut), fin: hhmm(fin), titre, detail: detail.join(" · ") };
}

export function ecrireLigne({ debut, fin, titre, detail }: LigneProgramme) {
  const net = (s: string) => s.replace(/[|\r\n]+/g, " ").trim();
  return [fin ? `${debut}-${fin}` : debut, net(titre), ...(net(detail) ? [net(detail)] : [])].join(" | ");
}
