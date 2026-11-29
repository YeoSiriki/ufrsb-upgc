import Link from "next/link";
import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { peutEcrire } from "@/lib/permissions";
import { DISTRICTS } from "@/lib/geo";
import { Badge, Bouton, Carte, Message, Titre } from "@/components/admin/ui";
import { ActionsGroupeesCentres } from "@/components/admin/ActionsGroupeesCentres";
import { traiterCentresGroupe } from "@/lib/admin/centres";
import { formatDate } from "@/lib/utils";
import type { Prisma } from "@prisma/client";

export default async function Centres({ searchParams }: { searchParams: Promise<{ q?: string; statut?: string; district?: string; publie?: string; supprime?: string }> }) {
  const u = await exigerLecture("centres");
  const sp = await searchParams;
  const where: Prisma.CentreWhereInput = {
    ...(sp.q ? { OR: [{ nom: { contains: sp.q, mode: "insensitive" } }, { ville: { contains: sp.q, mode: "insensitive" } }] } : {}),
    ...(sp.statut ? { statut: sp.statut as never } : {}),
    ...(sp.district ? { district: sp.district } : {}),
    ...(sp.publie ? { publie: sp.publie === "oui" } : {}),
  };
  const centres = await prisma.centre.findMany({ where, orderBy: [{ updatedAt: "desc" }], take: 500 });
  const ecrire = peutEcrire(u.role, "centres");
  return (
    <div>
      {sp.supprime && <Message ok>Suppression effectuée.</Message>}
      <Titre actions={<>
        <Bouton href="/api/admin/centres/export" variante="gris">Exporter (CSV)</Bouton>
        {ecrire && <Bouton href="/admin/centres/import" variante="gris">Importer</Bouton>}
        {ecrire && <Bouton href="/admin/centres/nouveau">+ Ajouter un centre</Bouton>}
      </>}>Centres de dépistage</Titre>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={sp.q} placeholder="Nom ou ville…" className="rounded-lg border border-slate-300 px-3 py-2" />
        <select name="statut" defaultValue={sp.statut ?? ""} className="rounded-lg border border-slate-300 px-3 py-2"><option value="">Tous statuts</option><option value="BROUILLON">Brouillon</option><option value="A_VERIFIER">À vérifier</option><option value="VERIFIE">Vérifié</option><option value="DESACTIVE">Désactivé</option></select>
        <select name="district" defaultValue={sp.district ?? ""} className="rounded-lg border border-slate-300 px-3 py-2"><option value="">Tous districts</option>{DISTRICTS.map((d) => <option key={d.nom}>{d.nom}</option>)}</select>
        <select name="publie" defaultValue={sp.publie ?? ""} className="rounded-lg border border-slate-300 px-3 py-2"><option value="">Publiés et non publiés</option><option value="oui">Publiés</option><option value="non">Non publiés</option></select>
        <button className="rounded-lg bg-slate-800 text-white px-4 py-2 text-sm font-semibold">Filtrer</button>
      </form>
      {ecrire && centres.length > 0 && <ActionsGroupeesCentres action={traiterCentresGroupe} total={centres.length} />}
      <Carte className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr>{ecrire && <th className="w-10 px-4 py-3"><span className="sr-only">Sélection</span></th>}<th className="px-4 py-3">Nom</th><th className="px-4 py-3">Ville / région</th><th className="px-4 py-3">Statut</th><th className="px-4 py-3">Publié</th><th className="px-4 py-3">Dernière vérification</th></tr></thead>
          <tbody>
            {centres.map((c) => (
              <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50">
                {ecrire && <td className="px-4 py-2.5"><input type="checkbox" name="ids" value={c.id} form="centres-groupe" aria-label={`Sélectionner ${c.nom}`} className="h-4 w-4" /></td>}
                <td className="px-4 py-2.5"><Link href={`/admin/centres/${c.id}`} className="font-semibold text-bleu hover:underline">{c.nom}</Link><span className="block text-xs text-slate-500">{c.type}</span></td>
                <td className="px-4 py-2.5">{c.ville}<span className="block text-xs text-slate-500">{c.region} · {c.district}</span></td>
                <td className="px-4 py-2.5"><Badge v={c.statut} /></td>
                <td className="px-4 py-2.5">{c.publie ? "Oui" : "Non"}</td>
                <td className="px-4 py-2.5">{formatDate(c.dateVerification)}</td>
              </tr>
            ))}
            {centres.length === 0 && <tr><td colSpan={ecrire ? 6 : 5} className="px-4 py-6 text-center text-slate-500">Aucun centre.</td></tr>}
          </tbody>
        </table>
      </Carte>
    </div>
  );
}
