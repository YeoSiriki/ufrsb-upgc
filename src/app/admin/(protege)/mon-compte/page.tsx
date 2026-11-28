import { getUser } from "@/lib/auth";
import { changerMonMotDePasse } from "@/lib/admin/divers";
import { FormAction } from "@/components/admin/FormAction";
import { Carte, Titre } from "@/components/admin/ui";

export default async function MonCompte() {
  const u = await getUser();
  return (
    <div className="max-w-md">
      <Titre>Mon compte</Titre>
      <Carte>
        <p className="text-sm mb-3">{u?.email}</p>
        <FormAction action={changerMonMotDePasse} bouton="Changer mon mot de passe">
          <label className="block text-sm font-semibold">Mot de passe actuel<input name="actuel" type="password" required autoComplete="current-password" className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5" /></label>
          <label className="block text-sm font-semibold">Nouveau mot de passe<input name="nouveau" type="password" required autoComplete="new-password" className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5" /></label>
        </FormAction>
      </Carte>
    </div>
  );
}
