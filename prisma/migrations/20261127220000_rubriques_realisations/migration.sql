-- AlterTable
ALTER TABLE "Realisation" ALTER COLUMN "type" DROP NOT NULL;


-- Rubriques proposées par défaut (modifiables dans Contenus › Catégories)
INSERT INTO "Categorie" ("id", "nom", "slug", "usage", "ordre") VALUES
  ('rubrique-realisation-projet', 'Projets et fabrications', 'projet', 'REALISATION', 0),
  ('rubrique-realisation-ceremonie', 'Cérémonies', 'ceremonie', 'REALISATION', 1),
  ('rubrique-realisation-prix', 'Prix et distinctions', 'prix', 'REALISATION', 2)
ON CONFLICT ("slug") DO NOTHING;
