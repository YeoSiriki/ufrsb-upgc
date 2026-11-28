export type Source = { nom: string; url?: string };
export type Section = { id: string; titre: string; md: string };
export type Rubrique = {
  slug: string;
  titre: string;
  sousTitre: string;
  couleur: "rouge" | "bleu" | "vert";
  sections: Section[];
  sources: Source[];
  miseAJour: string; // date de dernière mise à jour du contenu
};
