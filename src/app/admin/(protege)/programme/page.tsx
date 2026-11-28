import { exigerLecture } from "@/lib/auth";
import { enregistrerDeroule } from "@/lib/admin/divers";
import { getEvenementDuJour } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { peutEcrire } from "@/lib/permissions";
import { EditeurProgramme } from "@/components/admin/EditeurProgramme";
import { Badge, Bouton, Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function ProgrammeDuJour({ searchParams }: { searchParams: Promise<{ evenement?: string }> }) {
  const u = await exigerLecture("evenements");
  const sp = await searchParams;
  const [suivi, evenements] = await Promise.all([
    getEvenementDuJour(),
    prisma.evenement.findMany({ where: { statut: { not: "ARCHIVE" } }, orderBy: { dateDebut: "desc" }, take: 30, select: { id: true, titre: true, dateDebut: true } }),
  ]);
  // Par défaut : l'événement que suivent les visiteurs (celui du jour, sinon le prochain publié)
  const id = sp.evenement ?? suivi?.id ?? evenements[0]?.id;
  const e = id ? await prisma.evenement.findUnique({ where: { id } }) : null;

  if (!e) return (
    <div className="max-w-4xl">
      <Titre>Programme du jour</Titre>
      <Carte>
        <p className="mb-4">Aucun événement pour le moment. Créez d'abord l'événement (titre, date, lieu), puis revenez ici pour saisir son programme.</p>
        <Bouton href="/admin/contenus/evenements/nouveau">+ Nouvel événement</Bouton>
      </Carte>
    </div>
  );

  return (
    <div className="max-w-5xl">
      <Titre actions={<><Bouton href="/programme" variante="gris">Voir la page publique ↗</Bouton><Bouton href={`/admin/contenus/evenements/${e.id}`} variante="gris">Modifier date, lieu, description</Bouton></>}>Programme du jour</Titre>

      <Carte className="mb-6 space-y-3">
        {evenements.length > 1 && (
          <form className="flex flex-wrap items-end gap-2">
            <label className="text-sm font-semibold">Événement
              <select name="evenement" defaultValue={e.id} className="mt-1 block rounded-lg border border-slate-300 px-3 py-2">
                {evenements.map((x) => <option key={x.id} value={x.id}>{`${formatDate(x.dateDebut)} — ${x.titre}`}</option>)}
              </select>
            </label>
            <button className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white">Afficher</button>
          </form>
        )}
        <div>
          <h2 className="text-lg font-bold text-bleu-fonce">{e.titre}</h2>
          <p className="text-sm text-slate-700">{`${formatDate(e.dateDebut, true)} · ${e.lieu} `}<Badge v={e.statut} /></p>
        </div>
        {e.id === suivi?.id
          ? <p className="rounded-lg bg-vert-clair p-3 text-sm text-vert-fonce">✓ C'est ce programme que les visiteurs suivent sur la page « Programme du jour » et avec le bouton de l'accueil.</p>
          : <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{`Les visiteurs suivent actuellement un autre événement${suivi ? ` (« ${suivi.titre} »)` : ""} : la page « Programme du jour » affiche l'événement publié du jour, sinon le prochain.`}</p>}
        {e.statut !== "PUBLIE" && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Cet événement n'est pas publié : son programme n'est pas visible sur le site. Publiez-le avec « Modifier date, lieu, description ».</p>}
      </Carte>

      <Carte>
        <EditeurProgramme key={e.id} lignes={e.deroule} jour={e.dateDebut.toISOString()} jourTexte={formatDate(e.dateDebut)}
          action={enregistrerDeroule.bind(null, e.id)} lectureSeule={!peutEcrire(u.role, "evenements")} />
      </Carte>
    </div>
  );
}
