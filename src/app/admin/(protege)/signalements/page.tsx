import Link from "next/link";
import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { peutEcrire } from "@/lib/permissions";
import { traiterSignalement } from "@/lib/admin/divers";
import { TYPES_SIGNALEMENT } from "@/lib/signalement";
import { Badge, Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Signalements({ searchParams }: { searchParams: Promise<{ statut?: string; id?: string }> }) {
  const u = await exigerLecture("signalements");
  const sp = await searchParams;
  const statut = sp.statut ?? (sp.id ? undefined : "ouverts");
  const liste = await prisma.signalement.findMany({
    where: sp.id ? { id: sp.id } : statut === "ouverts" ? { statut: { in: ["EN_ATTENTE", "EN_COURS"] } } : statut ? { statut: statut as never } : {},
    include: { centre: true }, orderBy: { createdAt: "desc" }, take: 200,
  });
  const ecrire = peutEcrire(u.role, "signalements");
  return (
    <div className="max-w-5xl">
      <Titre>Signalements</Titre>
      <nav className="mb-4 flex flex-wrap gap-2 text-sm">
        {[["ouverts", "À traiter"], ["TRAITE", "Traités"], ["REJETE", "Rejetés"], ["", "Tous"]].map(([k, l]) => <Link key={k} href={`/admin/signalements${k ? `?statut=${k}` : "?statut="}`} className={`rounded-full border px-3 py-1 ${statut === k || (!statut && !k) ? "bg-bleu text-white" : "bg-white"}`}>{l}</Link>)}
      </nav>
      <div className="space-y-4">
        {liste.map((s) => (
          <Carte key={s.id}>
            <div className="flex flex-wrap justify-between gap-2">
              <p className="font-bold">{TYPES_SIGNALEMENT[s.type] ?? s.type} <Badge v={s.statut} /></p>
              <p className="text-xs text-slate-500">{formatDate(s.createdAt, true)}</p>
            </div>
            {s.centre && <p className="text-sm mt-1">Centre : <Link className="text-bleu underline" href={`/admin/centres/${s.centre.id}`}>{s.centre.nom}</Link></p>}
            {s.pageUrl && <p className="text-sm break-all">Page : {s.pageUrl}</p>}
            <p className="mt-2 whitespace-pre-line">{s.description}</p>
            {s.contact && <p className="mt-1 text-sm text-slate-600">Contact : {s.contact}</p>}
            {s.traitePar && <p className="mt-1 text-xs text-slate-500">Traité par {s.traitePar}</p>}
            {ecrire && (
              <form action={traiterSignalement.bind(null, s.id)} className="mt-3 flex flex-wrap gap-2 items-end">
                <label className="text-xs font-semibold flex-1 min-w-60">Note interne<input name="reponseInterne" defaultValue={s.reponseInterne ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm" /></label>
                <select name="statut" defaultValue={s.statut} className="rounded border border-slate-300 px-2 py-1.5 text-sm"><option value="EN_ATTENTE">En attente</option><option value="EN_COURS">En cours</option><option value="TRAITE">Traité</option><option value="REJETE">Rejeté</option></select>
                <button className="rounded bg-bleu px-3 py-1.5 text-sm font-bold text-white">Mettre à jour</button>
              </form>
            )}
          </Carte>
        ))}
        {liste.length === 0 && <p className="text-slate-500">Aucun signalement.</p>}
      </div>
    </div>
  );
}
