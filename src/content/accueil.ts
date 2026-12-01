// Photos libres de Wikimedia Commons (dossier public/images/saviez), sans personne reconnaissable ; crédits affichés sous les cartes
export const SAVIEZ_VOUS = [
  { titre: "Le VIH-2 circule en Afrique de l'Ouest", texte: "Contrairement à la plupart des régions du monde, la Côte d'Ivoire connaît à la fois le VIH-1 et le VIH-2. Les tests doivent distinguer les deux.", lien: "/comprendre#vih", photo: "/images/saviez/vih.webp" },
  { titre: "Indétectable = Intransmissible", texte: "Une personne sous traitement efficace, dont la charge virale est indétectable, ne transmet pas le VIH par voie sexuelle.", lien: "/traitement#i-egal-i", photo: "/images/saviez/traitement.webp" },
  { titre: "72 heures pour agir", texte: "Après une exposition au VIH, un traitement post-exposition peut être prescrit : il doit débuter au plus vite, au plus tard dans les 72 heures.", lien: "/prevention#apres-exposition", photo: "/images/saviez/72-heures.webp" },
  { titre: "Le moustique ne transmet pas le VIH", texte: "Ni les piqûres d'insectes, ni les repas partagés, ni les poignées de main ne transmettent le virus.", lien: "/comprendre#sans-risque", photo: "/images/saviez/moustique.webp" },
];

export const CREDITS_SAVIEZ = [
  { sujet: "particules de VIH au microscope électronique", auteur: "NIAID", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:HIV-1_virus_particles_colorized_scanning_electron_micrograph_-_111.jpg" },
  { sujet: "comprimés antirétroviraux", auteur: "NIAID", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Antiretroviral_Drugs_to_Treat_HIV_Infection_(32483530942).jpg" },
  { sujet: "sablier", auteur: "John Morgan", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Hourglass_with_sand.jpg" },
  { sujet: "moustique", auteur: "CDC / James Gathany", licence: "domaine public", source: "https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg" },
];

export const PREVENTION_CARTES = [
  { titre: "Préservatif", texte: "Masculin ou féminin, à chaque rapport.", href: "/prevention#preservatif" },
  { titre: "Dépistage", texte: "Connaître son statut, pour soi et pour l'autre.", href: "/depistage" },
  { titre: "PrEP", texte: "Un traitement préventif pour les personnes exposées.", href: "/prevention#prep" },
  { titre: "TPE sous 72 h", texte: "En urgence après une exposition.", href: "/prevention#tpe" },
  { titre: "PTME", texte: "Protéger l'enfant pendant la grossesse.", href: "/prevention#ptme" },
  { titre: "Matériel stérile", texte: "Injections, tatouages, piercings.", href: "/prevention#injections" },
];

// PNLS et Ministère : présentés comme références (recommandations nationales suivies), pas comme partenaires,
// tant qu'aucun partenariat n'est formalisé.
export const PARTENAIRES = [
  { nom: "Université Peleforo GON COULIBALY (UPGC)", role: "Structure porteuse" },
  { nom: "UFR des Sciences Biologiques", role: "Structure initiatrice" },
  { nom: "Programme National de Lutte contre le Sida (PNLS)", role: "Référence nationale" },
  { nom: "Ministère de la Santé, de l'Hygiène publique et de la CMU", role: "Autorité sanitaire nationale" },
];

// Journée mondiale de lutte contre le sida 2026, d'après le message du Doyen de l'UFR des Sciences Biologiques
export const JOURNEE_MONDIALE = {
  edition: "39e",
  theme: "Mettre fin au SIDA commence par l'accès",
  appel: "Que chacun prenne son bâton de pèlerin pour dire que le SIDA ne passera pas par la communauté universitaire de l'UPGC.",
  auteurAppel: "Le Doyen de l'UFR des Sciences Biologiques",
};

// Comptes officiels de l'université. Le lien est modifiable dans Paramètres (même clé) ; vidé, le réseau est masqué.
export const RESEAUX_SOCIAUX = [
  { cle: "reseau_facebook", nom: "Facebook", url: "https://www.facebook.com/upgc.edu", icone: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" },
  { cle: "reseau_linkedin", nom: "LinkedIn", url: "https://www.linkedin.com/in/universit%C3%A9-peleforo-gon-coulibaly-2a7449227", icone: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" },
  { cle: "reseau_x", nom: "X", url: "https://x.com/Univ_Ko_2012", icone: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" },
  { cle: "reseau_youtube", nom: "YouTube", url: "https://www.youtube.com/channel/UCXoaY45cVJOKBv5ThXyZytg", icone: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" },
];

export const LIENS_OFFICIELS = [
  { nom: "Organisation mondiale de la Santé : VIH", url: "https://www.who.int/fr/health-topics/hiv-aids" },
  { nom: "ONUSIDA", url: "https://www.unaids.org/fr" },
  { nom: "ONUSIDA : dernières statistiques", url: "https://www.unaids.org/fr/resources/fact-sheet" },
];
