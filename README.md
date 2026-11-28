# Plateforme VIH/SIDA — UFR des Sciences Biologiques, UPGC

Plateforme web de sensibilisation, d'information et d'orientation sur le VIH/SIDA en Côte d'Ivoire, portée par l'Université Peleforo Gon Coulibaly (Korhogo) et lancée pour la Journée mondiale de lutte contre le sida du 1er décembre 2026.

## Documentation technique

### Pile technique
| Couche | Choix |
|---|---|
| Interface et serveur | Next.js 15 (App Router), React 19, TypeScript |
| Styles | Tailwind CSS 4 (+ typography), polices auto-hébergées (Montserrat, Source Sans 3) |
| Base de données | PostgreSQL via Prisma 6 |
| Authentification | NextAuth (identifiants, sessions JWT 8 h, mots de passe bcrypt) |
| Cartographie | Leaflet + OpenStreetMap (itinéraire : Google Maps ou OSM) |
| Import | CSV (PapaParse) et Excel (SheetJS) |

### Arborescence
```
prisma/schema.prisma      Modèle de données (centres, historique, articles, événements, réalisations de l'UFR, ressources, FAQ, pages,
                          témoignages, chiffres clés, signalements, messages, utilisateurs, journal, audience)
prisma/seed.ts            Données initiales (administrateur, catégories, FAQ, ressources, chiffres clés sourcés, événement et page du 1er décembre)
src/content/              Contenus éditoriaux sourcés (rubriques, mythes, quiz, simulateur, accueil)
src/app/(public)/         Site public (toutes les rubriques)
src/app/admin/            Espace d'administration
src/app/api/              Formulaires publics, mesure d'audience, téléversement, export, authentification
src/lib/                  Accès aux données, droits, géographie, sécurité
src/middleware.ts         Protection de /admin et /api/admin
```

### Rubriques publiques
Accueil · Comprendre le VIH/SIDA · Prévention (dont conduite à tenir sous 72 h) · Dépistage · Centres de dépistage (carte, liste, filtres nom / ville / district / région / département / type / service, proximité avec consentement, itinéraire, appel, signalement) · Traitement · Mythes et réalités (Vrai/Faux) · Jeunes et étudiants · Témoignages et stigmatisation · Actualités et calendrier · Réalisations de l'UFR (projets et fabrications, cérémonies, prix et distinctions, avec galeries photos) · Programme du jour suivi en direct · Page spéciale 1er décembre · Ressources · FAQ avec recherche · Quiz · Simulateur pédagogique · À propos · Contact · Signalement · Confidentialité. Partage WhatsApp, Facebook, LinkedIn, X et partage natif. Barre des langues (français, anglais, espagnol, arabe) par traduction automatique Google, chargée seulement si le visiteur quitte le français. Musique du site : bouton en bas à droite, lancée seulement par le visiteur, qui continue d'une page à l'autre ; le fichier n'est téléchargé qu'au premier clic. Pour la changer, remplacer `public/audio/musique-du-site.mp3` en gardant ce nom.

### Règles de fiabilité appliquées par le code
- **Centres** : seul un centre au statut *Vérifié*, avec date et source de vérification, peut être publié. Toute modification d'une information pratique d'un centre vérifié le repasse *À vérifier* et le dépublie. Les centres importés sont toujours *À vérifier*.
- **Aucune donnée fictive** : la plateforme ne contient ni centre inventé ni compte de démonstration. L'annuaire est vide tant que la liste officielle n'a pas été importée et vérifiée.
- **Avant la mise en ligne** : le tableau de bord de l'administrateur affiche la liste de ce qui reste à faire (coordonnées, mentions légales, programme, page du 1er décembre, validation scientifique, centres réels…), calculée à partir des données.
- **Textes d'attente** : un paramètre vide ou commençant par « À renseigner » n'est jamais affiché sur le site public.
- **Contenus médicaux** (FAQ, ressources, chiffres clés, témoignages) : publication impossible sans la case « validé par le responsable scientifique », que seuls ce rôle et l'administrateur peuvent cocher. Témoignage publiable uniquement avec consentement éclairé.
- **Chiffres clés** : chaque indicateur porte année, source et précision. Les chiffres mondiaux ONUSIDA 2025 sont fournis ; les chiffres nationaux sont laissés *En validation* (à confirmer auprès du PNLS / ONUSIDA).

### Sécurité et confidentialité
HTTPS (HSTS), en-têtes CSP / X-Frame-Options / nosniff / Permissions-Policy · espace admin protégé par middleware et contrôle des rôles côté serveur pour chaque action · limitation des tentatives de connexion · requêtes paramétrées Prisma (injections SQL) · Markdown rendu sans HTML (XSS) · protection CSRF de NextAuth et des Server Actions · validation Zod de toutes les saisies · pot de miel et limitation de débit sur les formulaires publics · téléversements filtrés par type et signature binaire, noms aléatoires, servis avec `nosniff` · journal des actions administratives · aucun champ de statut sérologique, aucune donnée de santé · géolocalisation calculée dans le navigateur, jamais transmise · messages de contact supprimés après 12 mois · mesure d'audience sans cookie ni IP, respect de Do Not Track.

## Installation locale
```bash
cp .env.example .env          # puis renseigner DATABASE_URL, NEXTAUTH_SECRET…
npm install
npx prisma migrate deploy     # crée les tables
npm run db:seed               # administrateur, catégories, FAQ, ressources, chiffres clés
npm run dev                   # http://localhost:3000  — administration : /admin
```
Le seed crée l'administrateur principal (`ADMIN_EMAIL`, mot de passe `ADMIN_PASSWORD`) ; les autres comptes se créent dans **Utilisateurs et rôles**. Le seed ne remplace jamais un contenu existant.

## Mise en production
### Option A — Vercel + PostgreSQL hébergé (le plus rapide)
1. Créer une base PostgreSQL (ex. Neon, gratuit) et copier son URL.
2. Pousser ce dossier sur un dépôt GitHub, l'importer sur vercel.com.
3. Renseigner les variables d'environnement de `.env.example` dans Vercel.
4. Commande de build par défaut (`npm run build`). Lancer une fois `npx prisma migrate deploy && npm run db:seed` avec la `DATABASE_URL` de production (depuis un poste).
5. Ajouter le nom de domaine institutionnel ; le certificat SSL est automatique.
> **Important** : sur Vercel, le disque n'est pas persistant. L'envoi de photos et de documents depuis l'administration (« + Choisir une image », « + Ajouter des photos ») y échouerait ou les fichiers disparaîtraient. Pour un site qui publie des photos, préférez l'option B, ou ajoutez d'abord un stockage objet (ex. Vercel Blob) au code de `src/app/api/admin/upload/route.ts`.

### Option B — Serveur de l'université (VPS Linux)
Node.js 20+, PostgreSQL 14+, Nginx en reverse proxy avec Let's Encrypt.
```bash
npm ci && npx prisma migrate deploy && npm run db:seed && npm run build
npm start   # port 3000, à superviser avec pm2 ou systemd
```
`UPLOAD_DIR` doit pointer vers un dossier sauvegardé.

### Sauvegardes
Base : `pg_dump $DATABASE_URL > sauvegarde-$(date +%F).sql` quotidien (cron), conservé hors du serveur. Fichiers : sauvegarde du dossier `UPLOAD_DIR`.

### Maintenance
Mettre à jour les dépendances (`npm outdated`, `npm audit`) chaque trimestre ; vérifier les centres dont la vérification date de plus de 6 mois (indicateur du tableau de bord) ; relire les contenus médicaux chaque année avec les nouvelles recommandations OMS / PNLS.

## Points à valider avec l'UFR avant la cérémonie du 7 décembre 2026
La liste à jour s'affiche sur le tableau de bord de l'administrateur (« Avant la mise en ligne »). En résumé : renseigner les coordonnées officielles, les responsables scientifiques et les mentions légales (Paramètres) · saisir les horaires de la cérémonie (Contenus › Programme du jour) · compléter le thème 2026 et les intervenants (Pages › journee-mondiale-2026) · faire valider les contenus médicaux par le responsable scientifique · importer et vérifier la liste officielle des centres (PNLS). Le PNLS et le Ministère de la Santé sont présentés comme **références nationales** ; si un partenariat est formalisé, modifier `PARTENAIRES` dans `src/content/accueil.ts`.
