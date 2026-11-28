import { exigerLecture } from "@/lib/auth";
import { getParametres } from "@/lib/data";
import { enregistrerParametres } from "@/lib/admin/divers";
import { FormAction } from "@/components/admin/FormAction";
import { Carte, Titre } from "@/components/admin/ui";

const CHAMPS = [
  ["contact_adresse", "Adresse officielle"], ["contact_telephone", "Téléphone officiel"], ["contact_email", "Adresse électronique officielle"],
  ["responsables_scientifiques", "Responsables scientifiques (affichés sur la page À propos)"],
  ["directeur_publication", "Directeur ou directrice de la publication (mentions légales) : nom et fonction"],
  ["hebergeur", "Hébergeur du site (mentions légales) : nom, adresse, site web"],
];

export default async function Parametres() {
  await exigerLecture("parametres");
  const p = await getParametres();
  return (
    <div className="max-w-3xl">
      <Titre>Paramètres généraux</Titre>
      <Carte>
        <FormAction action={enregistrerParametres}>
          <p className="text-sm text-slate-600">Tant qu'un champ est vide ou commence par « À renseigner », il n'est pas affiché sur le site.</p>
          {CHAMPS.map(([k, l]) => <label key={k} className="block text-sm font-semibold">{l}<textarea name={`p_${k}`} defaultValue={p[k] ?? ""} rows={k === "responsables_scientifiques" || k === "hebergeur" ? 3 : 1} className="mt-1 w-full rounded border border-slate-300 px-3 py-2" /></label>)}
        </FormAction>
      </Carte>
    </div>
  );
}
