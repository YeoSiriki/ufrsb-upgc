// Découpage administratif de la Côte d'Ivoire : 14 districts (dont 2 districts autonomes) et 31 régions.
// Les départements sont saisis librement par l'administration (plus de 100 départements).
export const DISTRICTS: { nom: string; autonome: boolean; regions: string[] }[] = [
  { nom: "District autonome d'Abidjan", autonome: true, regions: ["Abidjan"] },
  { nom: "District autonome de Yamoussoukro", autonome: true, regions: ["Yamoussoukro"] },
  { nom: "Bas-Sassandra", autonome: false, regions: ["Gbôklé", "Nawa", "San-Pédro"] },
  { nom: "Comoé", autonome: false, regions: ["Indénié-Djuablin", "Sud-Comoé"] },
  { nom: "Denguélé", autonome: false, regions: ["Folon", "Kabadougou"] },
  { nom: "Gôh-Djiboua", autonome: false, regions: ["Gôh", "Lôh-Djiboua"] },
  { nom: "Lacs", autonome: false, regions: ["Bélier", "Iffou", "Moronou", "N'Zi"] },
  { nom: "Lagunes", autonome: false, regions: ["Agnéby-Tiassa", "Grands-Ponts", "La Mé"] },
  { nom: "Montagnes", autonome: false, regions: ["Cavally", "Guémon", "Tonkpi"] },
  { nom: "Sassandra-Marahoué", autonome: false, regions: ["Haut-Sassandra", "Marahoué"] },
  { nom: "Savanes", autonome: false, regions: ["Bagoué", "Poro", "Tchologo"] },
  { nom: "Vallée du Bandama", autonome: false, regions: ["Gbêkê", "Hambol"] },
  { nom: "Woroba", autonome: false, regions: ["Bafing", "Béré", "Worodougou"] },
  { nom: "Zanzan", autonome: false, regions: ["Bounkani", "Gontougo"] },
];

export const REGIONS = DISTRICTS.flatMap((d) => d.regions.map((r) => ({ region: r, district: d.nom })));

export const TYPES_STRUCTURE = [
  "Centre hospitalier universitaire (CHU)",
  "Centre hospitalier régional (CHR)",
  "Hôpital général",
  "Centre de santé urbain / rural",
  "Centre de santé universitaire",
  "Centre de dépistage volontaire",
  "Centre communautaire / ONG",
  "Clinique privée",
  "Laboratoire",
  "Autre",
];

export const SERVICES = [
  "Conseil et dépistage",
  "Test rapide",
  "Dépistage en laboratoire",
  "Test de confirmation",
  "Distribution d'autotests",
  "Prise en charge ARV",
  "Suivi de la charge virale",
  "PrEP",
  "Traitement post-exposition (TPE)",
  "PTME (prévention mère-enfant)",
  "Dépistage des IST",
  "Accompagnement psychosocial",
];

// Centre approximatif du pays, pour la carte
export const CENTRE_CI: [number, number] = [7.54, -5.55];

export function distanceKm(a: [number, number], b: [number, number]) {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
