import type { Source } from "./types";

export const S = {
  omsVih: { nom: "OMS — Aide-mémoire « VIH et sida »", url: "https://www.who.int/fr/news-room/fact-sheets/detail/hiv-aids" },
  omsLignes: { nom: "OMS — Lignes directrices unifiées sur le VIH (prévention, dépistage, traitement)", url: "https://www.who.int/publications/i/item/9789240031593" },
  onusida: { nom: "ONUSIDA — Fiche d'information : dernières statistiques sur l'état de l'épidémie", url: "https://www.unaids.org/fr/resources/fact-sheet" },
  onusidaFact2026: { nom: "ONUSIDA — Global HIV Factsheet 2026 (données 2025)", url: "https://www.unaids.org/sites/default/files/2026-07/2026_UNAIDS_Global_HIV_Factsheet_en.pdf" },
  onusidaII: { nom: "ONUSIDA — Indétectable = Intransmissible : santé publique et suppression de la charge virale du VIH (note explicative, 2018)" },
  pnls: { nom: "Programme National de Lutte contre le Sida (PNLS) — Ministère de la Santé, de l'Hygiène publique et de la Couverture maladie universelle de Côte d'Ivoire" },
  feuilleRoute: { nom: "Côte d'Ivoire — Feuille de route nationale pour la prévention du VIH 2024-2026 (Coalition mondiale pour la prévention du VIH)", url: "https://hivpreventioncoalition.unaids.org/sites/default/files/attachments/cote_divoire_feuille_de_route_nationale_pour_la_prevention_du_vih_2024-2026_juillet_2024.pdf" },
} satisfies Record<string, Source>;
