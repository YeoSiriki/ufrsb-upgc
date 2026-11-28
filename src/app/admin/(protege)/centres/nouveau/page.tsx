import { exigerLecture } from "@/lib/auth";
import { enregistrerCentre } from "@/lib/admin/centres";
import { FormulaireCentre } from "@/components/admin/FormulaireCentre";
import { Bouton, Carte, Titre } from "@/components/admin/ui";
import { peutEcrire } from "@/lib/permissions";

export default async function Nouveau() {
  const u = await exigerLecture("centres");
  return (
    <div className="max-w-5xl">
      <Titre actions={<Bouton href="/admin/centres" variante="gris">← Retour</Bouton>}>Ajouter un centre</Titre>
      <Carte><FormulaireCentre v={{ services: [] }} action={enregistrerCentre.bind(null, null)} lectureSeule={!peutEcrire(u.role, "centres")} /></Carte>
    </div>
  );
}
