// Simulateur pédagogique : arbre de questions générales.
// Il NE pose AUCUN diagnostic, ne calcule AUCUN risque individuel et n'enregistre AUCUNE réponse.
export type Noeud = {
  id: string;
  question?: string;
  options?: { label: string; suivant: string }[];
  conseil?: { titre: string; texte: string; urgence?: boolean; liens?: { label: string; href: string }[] };
};

export const SIMULATEUR: Record<string, Noeud> = {
  debut: {
    id: "debut",
    question: "Sur quel sujet souhaitez-vous des informations ?",
    options: [
      { label: "Une situation récente qui m'inquiète", suivant: "situation" },
      { label: "Comment me protéger au quotidien", suivant: "proteger" },
      { label: "Le dépistage : quand et où ?", suivant: "depistage" },
      { label: "J'accompagne un proche vivant avec le VIH", suivant: "proche" },
    ],
  },
  situation: {
    id: "situation",
    question: "De quel type de situation s'agit-il ?",
    options: [
      { label: "Rapport sexuel non protégé ou rupture du préservatif", suivant: "delai" },
      { label: "Piqûre ou coupure avec un objet ayant pu contenir du sang", suivant: "delai" },
      { label: "Violence sexuelle", suivant: "violence" },
      { label: "Contact de la vie quotidienne (bise, repas, toilettes, moustique…)", suivant: "sansrisque" },
    ],
  },
  delai: {
    id: "delai",
    question: "Depuis combien de temps environ ?",
    options: [
      { label: "Moins de 72 heures (3 jours)", suivant: "urgence72" },
      { label: "Plus de 72 heures", suivant: "plus72" },
    ],
  },
  urgence72: {
    id: "urgence72",
    conseil: {
      urgence: true,
      titre: "Consultez immédiatement un professionnel de santé",
      texte: "Un traitement post-exposition (TPE) peut être envisagé : il doit être commencé le plus tôt possible et au plus tard dans les 72 heures. Rendez-vous sans attendre aux urgences d'un hôpital ou dans une structure de santé. En cas de piqûre ou coupure, lavez à l'eau et au savon sans faire saigner. Seul un professionnel peut évaluer votre situation.",
      liens: [{ label: "Trouver une structure", href: "/centres" }, { label: "Conduite à tenir après une exposition", href: "/prevention#apres-exposition" }],
    },
  },
  plus72: {
    id: "plus72",
    conseil: {
      titre: "Faites-vous dépister et parlez-en à un professionnel",
      texte: "Le délai du traitement post-exposition est dépassé, mais un dépistage est recommandé. Selon le test utilisé, un résultat négatif n'est définitif qu'après la période fenêtre : un professionnel vous indiquera quand refaire le test. En attendant, utilisez le préservatif.",
      liens: [{ label: "Comprendre la période fenêtre", href: "/depistage#quand" }, { label: "Trouver un centre de dépistage", href: "/centres" }],
    },
  },
  violence: {
    id: "violence",
    conseil: {
      urgence: true,
      titre: "Vous n'êtes pas seul·e : rendez-vous au plus vite dans une structure de santé",
      texte: "Une prise en charge médicale rapide permet de prévenir le VIH (traitement post-exposition, dans les 72 heures), les autres IST et une grossesse, et d'obtenir un certificat médical. Un accompagnement psychologique et juridique peut vous être proposé. Vous pouvez aussi vous adresser aux services de police ou de gendarmerie.",
      liens: [{ label: "Trouver une structure", href: "/centres" }],
    },
  },
  sansrisque: {
    id: "sansrisque",
    conseil: {
      titre: "Ces situations ne transmettent pas le VIH",
      texte: "Poignées de main, accolades, bises, repas partagés, toilettes, moustiques, salle de classe : aucun risque de transmission. Si vous avez d'autres inquiétudes, un professionnel de santé ou un conseiller peut vous répondre.",
      liens: [{ label: "Les situations sans risque", href: "/comprendre#sans-risque" }, { label: "Mythes et réalités", href: "/mythes-et-realites" }],
    },
  },
  proteger: {
    id: "proteger",
    conseil: {
      titre: "Les moyens de prévention",
      texte: "Préservatif à chaque rapport, dépistage régulier (pour vous et votre partenaire), PrEP si vous êtes exposé·e à un risque élevé (à discuter avec un professionnel), matériel stérile pour les injections, tatouages et piercings, et traitement des IST.",
      liens: [{ label: "Prévention et protection", href: "/prevention" }],
    },
  },
  depistage: {
    id: "depistage",
    conseil: {
      titre: "Le dépistage est simple, rapide et confidentiel",
      texte: "Il est recommandé à tous, au moins une fois, et après toute prise de risque. Le test rapide donne un résultat en quelques dizaines de minutes. Tout autotest réactif doit être confirmé en structure de santé.",
      liens: [{ label: "Tout savoir sur le dépistage", href: "/depistage" }, { label: "Trouver un centre", href: "/centres" }],
    },
  },
  proche: {
    id: "proche",
    conseil: {
      titre: "Votre soutien compte",
      texte: "La vie quotidienne avec un proche vivant avec le VIH ne présente aucun risque. Encouragez la prise régulière du traitement, respectez la confidentialité de son statut et évitez tout jugement. Les associations peuvent aussi accompagner les familles.",
      liens: [{ label: "Lutter contre la stigmatisation", href: "/temoignages" }],
    },
  },
};
