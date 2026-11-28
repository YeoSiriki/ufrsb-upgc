import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { BibliothequeRessources } from "@/components/public/BibliothequeRessources";
import { getCategories, getRessources } from "@/lib/data";

export const metadata: Metadata = { title: "Ressources documentaires", description: "Guides, brochures, affiches, documents scientifiques, rapports nationaux et liens vers les organismes de référence." };
export const revalidate = 300;

export default async function Page() {
  const [r, c] = await Promise.all([getRessources(), getCategories("RESSOURCE")]);
  return (
    <>
      <Hero titre="Ressources documentaires" sousTitre="Une bibliothèque numérique classée par catégories. Les documents sont téléchargeables lorsque leur diffusion est autorisée." couleur="vert" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <BibliothequeRessources ressources={r.map((x) => ({ id: x.id, titre: x.titre, description: x.description, categorie: x.categorie, format: x.format, url: x.url, telechargeable: x.telechargeable, source: x.source, dateDocument: x.dateDocument, valideParScientifique: x.valideParScientifique }))} categories={c} />
      </div>
    </>
  );
}
