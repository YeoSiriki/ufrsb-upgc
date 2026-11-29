# Guide d'utilisation de l'espace d'administration

Adresse : `https://<votre-domaine>/admin`. Connectez-vous avec l'adresse et le mot de passe fournis. Changez votre mot de passe dès la première connexion (menu **Mon compte**). Après 5 échecs, la connexion est bloquée 15 minutes.

## Les rôles
| Rôle | Peut faire |
|---|---|
| Administrateur principal | Tout, dont comptes, rôles, paramètres, messages, journal |
| Éditeur de contenu | Articles, événements, réalisations de l'UFR, ressources, FAQ, pages, témoignages, catégories, fichiers |
| Responsable scientifique | Valider les contenus médicaux (case « validé »), chiffres clés, ressources, témoignages, FAQ, réalisations de l'UFR ; traiter les signalements d'information médicale |
| Gestionnaire des centres | Ajouter, modifier, vérifier, publier les centres ; importer ; traiter les signalements |

## Tableau de bord
Nombre de centres (total, publiés, à vérifier), centres par région, articles, ressources, événements, signalements en attente, messages, pages vues sur 30 jours, contenus en attente de validation et centres à re-vérifier (plus de 6 mois).

### Avant la mise en ligne (administrateur principal)
En haut du tableau de bord, une liste indique ce qu'il reste à faire avant d'annoncer le site : coordonnées officielles, responsables scientifiques, mentions légales, programme de la cérémonie, page de la Journée mondiale, validation scientifique des contenus publiés, sources des chiffres clés et centres réels. Chaque ligne se coche d'elle-même quand c'est fait ; « Compléter » mène à la bonne page. Créez les comptes des membres de l'équipe dans **Utilisateurs et rôles**.

## Gérer les centres de dépistage
1. **Ajouter** : Centres › « + Ajouter un centre ». Renseignez les champs ; cliquez sur la carte pour remplir les coordonnées GPS. N'indiquez horaires et coût **que s'ils sont confirmés**.
2. **Vérifier** : sur la fiche, indiquez la source (ex. « Liste PNLS 2026 », « confirmé par téléphone le … ») puis « Marquer comme vérifié aujourd'hui ».
3. **Publier** : « Publier sur le site » (possible uniquement pour un centre vérifié).
   **Plusieurs centres d'un coup** : dans la liste, filtrez si besoin (ex. statut « À vérifier », un district), cochez les centres ou « Tout cocher », puis « ✓ Vérifier et publier la sélection ». Chaque centre garde sa propre source ; le champ « Source de la vérification » sert pour ceux qui n'en ont pas. « Retirer du site » dépublie la sélection. Chaque opération est inscrite dans l'historique des fiches et le journal.
4. **Modifier** : si vous changez nom, adresse, téléphone, GPS, services, horaires ou coût d'un centre vérifié, il repasse automatiquement « À vérifier » et est dépublié jusqu'à nouvelle vérification.
5. **Désactiver** une fiche obsolète, ou la **supprimer**.
6. **Historique** : chaque fiche affiche l'historique de ses modifications.
7. **Importer** : Centres › Importer. Téléchargez le modèle CSV, remplissez-le (Excel accepté), lancez d'abord une **simulation** : elle indique combien de centres seraient créés et combien existent déjà. Corrigez les erreurs signalées, puis importez. Un centre déjà présent (même ville, même nom, même écrit en abrégé : « HG de Koumassi » = « Hôpital général de Koumassi ») est mis à jour, jamais créé une seconde fois. Les centres importés sont « À vérifier » : réimporter un centre publié le dépublie jusqu'à nouvelle vérification.
8. **Exporter** la liste complète en CSV.

## Signalements
Les visiteurs signalent adresse incorrecte, numéro invalide, centre qui ne propose plus le dépistage, information médicale erronée ou lien inaccessible. Ouvrez **Signalements**, corrigez si nécessaire, ajoutez une note et passez le statut à « Traité » ou « Rejeté ».

## Contenus
- **Articles et actualités** : titre, résumé, contenu (Markdown), catégorie, image principale, vidéo YouTube, galerie photos. Statut « Publié » + date future = **publication programmée**.
- **Événements** : date, lieu, description, présentation du programme, affiche. Les horaires des activités se saisissent dans **Programme du jour** (voir ci-dessous). Passez en « Archivé » les événements passés.
- **Réalisations de l'UFR** : la vitrine de l'UFR, visible à `/realisations` et sur l'accueil. **Vous décidez de ce que vous publiez** : projets, fabrications, cérémonies, distinctions… La **rubrique** est facultative. Les rubriques proposées (*Projets et fabrications*, *Cérémonies*, *Prix et distinctions*) se modifient dans **Catégories** : renommez-les, supprimez-les ou créez les vôtres (« Utilisée pour : Réalisations de l'UFR »). Sur le site, une rubrique n'apparaît que si elle contient au moins une publication. Le champ « Prix ou distinction obtenu » ne sert que si la réalisation a été récompensée.
- **Page du 1er décembre** : modifiez la page `journee-mondiale-2026` (thème, objectifs, intervenants) et l'événement « Cérémonie de montée des couleurs » (date, lieu, présentation) et ses horaires dans **Programme du jour**. Après la cérémonie, publiez un article de la catégorie « Journées internationales de santé » avec la galerie photos : il apparaît sur la page du 1er décembre.
- **Ressources** : envoyez le document (« + Choisir un fichier ») ou indiquez l'adresse d'un site ; cochez « Téléchargement autorisé » seulement si les droits de diffusion sont vérifiés.
- **FAQ**, **Témoignages**, **Chiffres clés** : enregistrez « En attente de validation » ; le responsable scientifique coche « validé » puis publie. Un témoignage exige le consentement éclairé écrit ; utilisez un pseudonyme.
- **Pages** : créez des pages libres, visibles à `/pages/<adresse>`.
- **Catégories** : catégories des articles et des ressources, et rubriques des réalisations.
- **Fichiers** : la liste de tous les fichiers envoyés, avec leur aperçu. Pour illustrer une publication, inutile de passer par cette page (voir ci-dessous). Un fichier marqué **« Non utilisé »** (photo retirée d'une publication, essai…) peut être supprimé ; un fichier utilisé ne peut pas l'être.

### Ajouter une image ou des photos
Tout se fait **dans le formulaire de la publication** : l'image apparaît aussitôt, sans adresse à copier.
- **Image principale** (article) ou **Affiche** (événement) : « + Choisir une image », puis « Changer l'image » ou « Retirer l'image » si besoin.
- **Photos** (réalisations, galerie des articles) : « + Ajouter des photos », une ou plusieurs à la fois. Sous chaque photo : une **légende** (recommandé : elle est lue par les lecteurs d'écran), « Mettre en couverture » (la première photo illustre la vignette) ou « Retirer ».

Les photos sont **réduites automatiquement** avant l'envoi (quelques centaines de Ko), depuis un ordinateur comme depuis un téléphone. Cliquez ensuite sur **Enregistrer**. Ne publiez une photo de personnes qu'avec leur accord.

### Programme du jour (suivi en direct)
Menu **Contenus › Programme du jour**. L'onglet ouvre directement l'événement que suivront les visiteurs (celui du jour, sinon le prochain événement publié) ; une liste permet d'en choisir un autre. La date, le lieu et la description se modifient avec le bouton « Modifier date, lieu, description ».
1. Pour chaque activité, indiquez l'heure de **début**, l'heure de **fin** (facultative : sans elle, l'activité dure jusqu'à la suivante), l'**activité** et, si besoin, le **lieu ou l'intervenant**.
2. « + Ajouter une activité » ajoute une ligne ; « Supprimer » en retire une. Inutile de les mettre dans l'ordre : elles sont classées par heure.
3. Vérifiez l'**aperçu** en bas de page, puis cliquez sur **Enregistrer le programme**.

Heures de Côte d'Ivoire. Le jour de l'événement, le bouton **« Suivre le programme du jour »** apparaît sur l'accueil et la page `/programme` indique en direct l'activité en cours, ce qui est terminé et ce qui est à venir. **Un horaire décalé ?** Corrigez l'heure et enregistrez : le changement apparaît chez les visiteurs en 2 à 3 minutes, sans qu'ils aient à recharger la page.

### Mise en forme Markdown
`**gras**`, `*italique*`, `### Intertitre`, `- élément de liste`, `1. liste numérotée`, `[texte du lien](https://…)`, `> encadré`.

## Administration
- **Utilisateurs et rôles** : créer un compte (mot de passe de 10 caractères minimum avec lettres et chiffres, à transmettre de façon sécurisée), changer un rôle, réinitialiser un mot de passe, désactiver un compte.
- **Messages reçus** : messages du formulaire de contact, supprimés automatiquement après 12 mois.
- **Journal des actions** : connexions, créations, modifications, suppressions, imports, exports.
- **Paramètres** : coordonnées officielles, responsables scientifiques, directeur de la publication et hébergeur (mentions légales). Un champ vide ou qui commence par « À renseigner » n'est pas affiché sur le site. Les liens Facebook, LinkedIn, X et YouTube de l'université (pied de page et page Contact) sont pré-remplis ; seul un lien commençant par `https://` est accepté, et vider un champ masque ce réseau.
