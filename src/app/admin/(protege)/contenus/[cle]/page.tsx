import Link from "next/link";
import { notFound } from "next/navigation";
import { exigerLecture } from "@/lib/auth";
import { ENTITES, LIBELLES_VALEURS } from "@/lib/admin/entites";
import { resoudreOptions } from "@/lib/admin/options";
import { prisma } from "@/lib/prisma";
import { peutEcrire } from "@/lib/permissions";
import { Badge, Bouton, Carte, Message, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Liste({ params, searchParams }: { params: Promise<{ cle: string }>; searchParams: Promise<{ q?: string; statut?: string; supprime?: string }> }) {
  const { cle } = await params;
  const sp = await searchParams;
  const ent = ENTITES[cle];
  if (!ent) notFound();
  const u = await exigerLecture(ent.module);
  const champTexte = ent.colonnes[0];
  const hasStatut = ent.champs.some((c) => c.nom === "statut");
  const where: Record<string, unknown> = {};
  if (sp.q) where[champTexte] = { contains: sp.q, mode: "insensitive" };
  if (sp.statut && hasStatut) where.statut = sp.statut;
  const rows = await (prisma as unknown as Record<string, { findMany: Function }>)[ent.modele].findMany({ where, orderBy: ent.ordre, take: 300 }) as Record<string, unknown>[];
  const label = (n: string) => ent.champs.find((c) => c.nom === n)?.label ?? (n === "slug" ? "Adresse" : n);
  const aff = (v: unknown) => v instanceof Date ? formatDate(v, true) : typeof v === "boolean" ? (v ? "Oui" : "Non") : v == null ? "—" : String(v);
  const champs = await resoudreOptions(ent.champs); // libellés des listes (statuts, catégories, rubriques)
  const affColonne = (c: string, v: unknown) => champs.find((x) => x.nom === c)?.optionsResolues?.find(([k]) => k === v)?.[1] || aff(v);
  return (
    <div>
      {sp.supprime && <Message ok>Élément supprimé.</Message>}
      <Titre actions={peutEcrire(u.role, ent.module) && <Bouton href={`/admin/contenus/${cle}/nouveau`}>+ {ent.feminin ? "Nouvelle" : "Nouveau"} {ent.singulier}</Bouton>}>{ent.titre}</Titre>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={sp.q} placeholder="Rechercher…" className="rounded-lg border border-slate-300 px-3 py-2" />
        {hasStatut && <select name="statut" defaultValue={sp.statut ?? ""} className="rounded-lg border border-slate-300 px-3 py-2"><option value="">Tous les statuts</option>{["BROUILLON", "EN_VALIDATION", "PUBLIE", "ARCHIVE"].map((s) => <option key={s} value={s}>{LIBELLES_VALEURS[s]}</option>)}</select>}
        <button className="rounded-lg bg-slate-800 text-white px-4 py-2 text-sm font-semibold">Filtrer</button>
      </form>
      <Carte className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr>{ent.colonnes.map((c) => <th key={c} className="px-4 py-3 font-semibold">{label(c)}</th>)}<th className="px-4 py-3" /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id as string} className="border-t border-slate-100 hover:bg-slate-50">
                {ent.colonnes.map((c, i) => <td key={c} className="px-4 py-2.5">{c === "statut" ? <Badge v={String(r[c])} /> : i === 0 ? <Link href={`/admin/contenus/${cle}/${r.id}`} className="font-semibold text-bleu hover:underline">{aff(r[c])}</Link> : affColonne(c, r[c])}</td>)}
                <td className="px-4 py-2.5 text-right"><Link href={`/admin/contenus/${cle}/${r.id}`} className="text-bleu underline">Modifier</Link></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={9} className="px-4 py-6 text-center text-slate-500">Aucun élément.</td></tr>}
          </tbody>
        </table>
      </Carte>
    </div>
  );
}
