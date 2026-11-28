import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { creerUtilisateur, modifierUtilisateur } from "@/lib/admin/divers";
import { ROLE_LABELS } from "@/lib/permissions";
import { FormAction } from "@/components/admin/FormAction";
import { Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

const inp = "mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm";

export default async function Utilisateurs() {
  await exigerLecture("utilisateurs");
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  const roles = Object.entries(ROLE_LABELS);
  return (
    <div className="max-w-5xl">
      <Titre>Utilisateurs et rôles</Titre>
      <Carte className="mb-6 text-sm">
        <h2 className="font-bold mb-2">Niveaux d'accès</h2>
        <ul className="grid gap-2 md:grid-cols-2">
          <li><strong>Administrateur principal</strong> : gestion complète, comptes, rôles, paramètres.</li>
          <li><strong>Éditeur de contenu</strong> : articles, événements, ressources, FAQ, pages, témoignages (publication des contenus médicaux après validation).</li>
          <li><strong>Responsable scientifique</strong> : validation des contenus médicaux, chiffres clés, ressources, témoignages.</li>
          <li><strong>Gestionnaire des centres</strong> : ajout, modification, vérification et publication des centres ; traitement des signalements.</li>
        </ul>
      </Carte>
      <div className="grid gap-4 md:grid-cols-2">
        {users.map((x) => (
          <Carte key={x.id}>
            <p className="font-bold">{x.email} {!x.actif && <span className="text-rouge text-xs">(désactivé)</span>}</p>
            <p className="text-xs text-slate-500">Créé le {formatDate(x.createdAt)} · dernière connexion : {formatDate(x.derniereConnexion, true)}</p>
            <FormAction action={modifierUtilisateur.bind(null, x.id)} bouton="Mettre à jour" className="mt-3 space-y-2">
              <label className="block text-xs font-semibold">Nom<input name="nom" defaultValue={x.nom} className={inp} /></label>
              <label className="block text-xs font-semibold">Rôle<select name="role" defaultValue={x.role} className={inp}>{roles.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
              <label className="block text-xs font-semibold">Nouveau mot de passe (laisser vide pour ne pas changer)<input name="password" type="password" autoComplete="new-password" className={inp} /></label>
              <label className="flex gap-2 text-sm"><input type="checkbox" name="actif" defaultChecked={x.actif} /> Compte actif</label>
            </FormAction>
          </Carte>
        ))}
        <Carte className="ring-2 ring-vert/30">
          <h2 className="font-bold">Créer un compte</h2>
          <FormAction action={creerUtilisateur} bouton="Créer le compte" className="mt-3 space-y-2">
            <label className="block text-xs font-semibold">Adresse électronique<input name="email" type="email" required className={inp} /></label>
            <label className="block text-xs font-semibold">Nom<input name="nom" required className={inp} /></label>
            <label className="block text-xs font-semibold">Rôle<select name="role" className={inp}>{roles.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
            <label className="block text-xs font-semibold">Mot de passe initial (10 caractères min., lettres et chiffres)<input name="password" type="password" required autoComplete="new-password" className={inp} /></label>
          </FormAction>
        </Carte>
      </div>
    </div>
  );
}
