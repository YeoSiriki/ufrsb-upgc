import type { Module } from "../permissions";

export type Champ = {
  nom: string;
  label: string;
  type: "text" | "textarea" | "markdown" | "select" | "checkbox" | "datetime" | "number" | "liste" | "url" | "image" | "fichier" | "photos";
  options?: [string, string][] | "categories-ARTICLE" | "categories-RESSOURCE" | "categories-REALISATION";
  requis?: boolean;
  aide?: string;
  scientifique?: boolean; // modifiable uniquement par le responsable scientifique / admin
};

export type Entite = {
  module: Module;
  modele: "article" | "evenement" | "realisation" | "ressource" | "faq" | "page" | "temoignage" | "statistique" | "categorie";
  titre: string;
  singulier: string;
  feminin?: boolean; // « Nouvelle ressource » plutôt que « Nouveau »
  champs: Champ[];
  colonnes: string[];
  slug?: string; // champ source pour générer le slug
  validationAvantPublication?: boolean; // publication conditionnée à la validation scientifique
  ordre: Record<string, "asc" | "desc">;
};

const STATUT: Champ = {
  nom: "statut", label: "Statut de publication", type: "select", requis: true,
  options: [["BROUILLON", "Brouillon"], ["EN_VALIDATION", "En attente de validation"], ["PUBLIE", "Publié"], ["ARCHIVE", "Archivé"]],
};
const VALIDE: Champ = { nom: "valideParScientifique", label: "Contenu validé par le responsable scientifique", type: "checkbox", scientifique: true, aide: "Seuls le responsable scientifique et l'administrateur principal peuvent cocher cette case." };

export const ENTITES: Record<string, Entite> = {
  articles: {
    module: "articles", modele: "article", titre: "Articles et actualités", singulier: "article", slug: "titre",
    ordre: { createdAt: "desc" },
    colonnes: ["titre", "categorie", "statut", "datePublication"],
    champs: [
      { nom: "titre", label: "Titre", type: "text", requis: true },
      { nom: "resume", label: "Résumé (chapeau)", type: "textarea", requis: true },
      { nom: "contenu", label: "Contenu", type: "markdown", requis: true },
      { nom: "categorie", label: "Catégorie", type: "select", options: "categories-ARTICLE", requis: true },
      { nom: "imageUrl", label: "Image principale", type: "image" },
      { nom: "videoUrl", label: "Vidéo (lien YouTube ou fichier)", type: "url" },
      { nom: "galerie", label: "Galerie photos", type: "photos" },
      { nom: "auteur", label: "Auteur / service", type: "text" },
      { nom: "source", label: "Source", type: "text" },
      STATUT,
      { nom: "datePublication", label: "Date de publication (programmation)", type: "datetime", aide: "Laissez vide pour publier immédiatement. Une date future programme la publication." },
      VALIDE,
    ],
  },
  evenements: {
    module: "evenements", modele: "evenement", titre: "Événements", singulier: "événement", slug: "titre",
    ordre: { dateDebut: "desc" },
    colonnes: ["titre", "dateDebut", "lieu", "statut"],
    champs: [
      { nom: "titre", label: "Titre", type: "text", requis: true },
      { nom: "dateDebut", label: "Date et heure de début", type: "datetime", requis: true },
      { nom: "dateFin", label: "Date et heure de fin", type: "datetime" },
      { nom: "lieu", label: "Lieu", type: "text", requis: true },
      { nom: "description", label: "Description", type: "textarea", requis: true },
      { nom: "programme", label: "Présentation du programme (texte)", type: "markdown", aide: "Intervenants, consignes, informations pratiques. Les horaires des activités se saisissent dans l'onglet Contenus › Programme du jour." },
      { nom: "afficheUrl", label: "Affiche", type: "image" },
      { ...STATUT, aide: "« Archivé » : l'événement reste consultable dans les événements passés." },
    ],
  },
  realisations: {
    module: "realisations", modele: "realisation", titre: "Réalisations de l'UFR", singulier: "réalisation", feminin: true, slug: "titre",
    ordre: { createdAt: "desc" },
    colonnes: ["titre", "categorie", "date", "statut"],
    champs: [
      { nom: "titre", label: "Titre", type: "text", requis: true },
      { nom: "categorie", label: "Rubrique (facultatif)", type: "select", options: "categories-REALISATION", aide: "Vous choisissez librement les rubriques : ajoutez-en, renommez-les ou supprimez-les dans Contenus › Catégories. Sur le site, seules les rubriques qui contiennent des publications apparaissent." },
      { nom: "resume", label: "Présentation courte", type: "textarea", requis: true, aide: "Deux ou trois phrases, affichées sur la vignette." },
      { nom: "photos", label: "Photos", type: "photos" },
      { nom: "description", label: "Description détaillée", type: "markdown" },
      { nom: "date", label: "Date", type: "datetime" },
      { nom: "lieu", label: "Lieu", type: "text" },
      { nom: "equipe", label: "Équipe / porteurs du projet", type: "text", aide: "Étudiants, enseignants-chercheurs, laboratoire…" },
      { nom: "distinction", label: "Prix ou distinction obtenu", type: "text", aide: "Seulement si la réalisation a été récompensée ; il s'affiche alors dans un encadré 🏆." },
      { nom: "videoUrl", label: "Vidéo (lien YouTube)", type: "url" },
      STATUT,
    ],
  },
  ressources: {
    module: "ressources", modele: "ressource", titre: "Ressources documentaires", singulier: "ressource", feminin: true, validationAvantPublication: true,
    ordre: { createdAt: "desc" },
    colonnes: ["titre", "categorie", "format", "statut", "valideParScientifique"],
    champs: [
      { nom: "titre", label: "Titre", type: "text", requis: true },
      { nom: "description", label: "Description", type: "textarea", requis: true },
      { nom: "categorie", label: "Catégorie", type: "select", options: "categories-RESSOURCE", requis: true },
      { nom: "format", label: "Format", type: "select", options: [["PDF", "PDF"], ["Image", "Image"], ["Vidéo", "Vidéo"], ["Lien", "Lien"]], requis: true },
      { nom: "url", label: "Document", type: "fichier", requis: true },
      { nom: "telechargeable", label: "Téléchargement autorisé (droits de diffusion vérifiés)", type: "checkbox" },
      { nom: "source", label: "Source / auteur", type: "text", requis: true },
      { nom: "dateDocument", label: "Date ou année du document", type: "text" },
      STATUT, VALIDE,
    ],
  },
  faq: {
    module: "faq", modele: "faq", titre: "Questions fréquentes", singulier: "question", feminin: true, validationAvantPublication: true,
    ordre: { ordre: "asc" },
    colonnes: ["question", "theme", "statut", "valideParScientifique"],
    champs: [
      { nom: "question", label: "Question", type: "text", requis: true },
      { nom: "reponse", label: "Réponse", type: "textarea", requis: true },
      { nom: "theme", label: "Thème", type: "select", requis: true, options: [["comprendre", "Comprendre le VIH"], ["transmission", "Transmission"], ["prevention", "Prévention"], ["depistage", "Dépistage"], ["traitement", "Traitement"], ["vie-quotidienne", "Vie quotidienne"], ["droits", "Droits et confidentialité"]] },
      { nom: "ordre", label: "Ordre d'affichage", type: "number" },
      { nom: "source", label: "Source", type: "text" },
      STATUT, VALIDE,
    ],
  },
  pages: {
    module: "pages", modele: "page", titre: "Pages", singulier: "page", feminin: true, slug: "titre",
    ordre: { updatedAt: "desc" },
    colonnes: ["titre", "slug", "statut"],
    champs: [
      { nom: "titre", label: "Titre", type: "text", requis: true },
      { nom: "slug", label: "Adresse (slug)", type: "text", aide: "La page sera visible à /pages/<slug>. La page « journee-mondiale-2026 » alimente la page du 1er décembre." },
      { nom: "contenu", label: "Contenu", type: "markdown", requis: true },
      STATUT,
      { nom: "datePublication", label: "Date de publication (programmation)", type: "datetime" },
    ],
  },
  temoignages: {
    module: "temoignages", modele: "temoignage", titre: "Témoignages", singulier: "témoignage", validationAvantPublication: true,
    ordre: { createdAt: "desc" },
    colonnes: ["auteurAffiche", "profil", "consentementEclaire", "statut"],
    champs: [
      { nom: "auteurAffiche", label: "Nom affiché (pseudonyme recommandé)", type: "text", requis: true, aide: "N'affichez jamais l'identité réelle ou le statut d'une personne sans son autorisation explicite écrite." },
      { nom: "profil", label: "Profil", type: "select", requis: true, options: [["Personne vivant avec le VIH", "Personne vivant avec le VIH"], ["Acteur communautaire", "Acteur communautaire"], ["Professionnel de santé", "Professionnel de santé"], ["Étudiant", "Étudiant"], ["Message de solidarité", "Message de solidarité"]] },
      { nom: "contenu", label: "Témoignage", type: "textarea", requis: true },
      { nom: "consentementEclaire", label: "Consentement éclairé écrit recueilli et archivé", type: "checkbox" },
      { nom: "dateConsentement", label: "Date du consentement", type: "datetime" },
      STATUT, VALIDE,
    ],
  },
  statistiques: {
    module: "statistiques", modele: "statistique", titre: "Chiffres clés", singulier: "indicateur", validationAvantPublication: true,
    ordre: { ordre: "asc" },
    colonnes: ["libelle", "valeur", "annee", "perimetre", "statut", "valideParScientifique"],
    champs: [
      { nom: "libelle", label: "Indicateur", type: "text", requis: true },
      { nom: "valeur", label: "Valeur (telle que publiée)", type: "text", requis: true },
      { nom: "perimetre", label: "Périmètre", type: "select", requis: true, options: [["Côte d'Ivoire", "Côte d'Ivoire"], ["Afrique de l'Ouest et du Centre", "Afrique de l'Ouest et du Centre"], ["Monde", "Monde"]] },
      { nom: "annee", label: "Année de référence", type: "number", requis: true },
      { nom: "source", label: "Source officielle", type: "text", requis: true },
      { nom: "sourceUrl", label: "Lien vers la source", type: "url" },
      { nom: "precision", label: "Précision méthodologique", type: "text" },
      { nom: "ordre", label: "Ordre", type: "number" },
      STATUT, VALIDE,
    ],
  },
  categories: {
    module: "categories", modele: "categorie", titre: "Catégories", singulier: "catégorie", feminin: true, slug: "nom",
    ordre: { ordre: "asc" },
    colonnes: ["nom", "usage", "slug"],
    champs: [
      { nom: "nom", label: "Nom", type: "text", requis: true },
      { nom: "usage", label: "Utilisée pour", type: "select", requis: true, options: [["ARTICLE", "Articles"], ["RESSOURCE", "Ressources"], ["REALISATION", "Réalisations de l'UFR (rubriques)"]] },
      { nom: "ordre", label: "Ordre", type: "number" },
    ],
  },
};

export const LIBELLES_VALEURS: Record<string, string> = {
  BROUILLON: "Brouillon", EN_VALIDATION: "En validation", PUBLIE: "Publié", ARCHIVE: "Archivé",
  A_VERIFIER: "À vérifier", VERIFIE: "Vérifié", DESACTIVE: "Désactivé",
  EN_ATTENTE: "En attente", EN_COURS: "En cours", TRAITE: "Traité", REJETE: "Rejeté",
};
