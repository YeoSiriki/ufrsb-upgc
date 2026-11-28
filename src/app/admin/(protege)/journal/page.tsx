import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Journal({ searchParams }: { searchParams: Promise<{ entite?: string }> }) {
  await exigerLecture("journal");
  const sp = await searchParams;
  const logs = await prisma.auditLog.findMany({ where: sp.entite ? { entite: sp.entite } : {}, orderBy: { createdAt: "desc" }, take: 300 });
  return (
    <div>
      <Titre>Journal des actions administratives</Titre>
      <form className="mb-4 flex gap-2"><select name="entite" defaultValue={sp.entite ?? ""} className="rounded-lg border border-slate-300 px-3 py-2"><option value="">Toutes</option>{["session", "centre", "article", "evenement", "ressource", "faq", "page", "temoignage", "statistique", "categorie", "signalement", "message", "utilisateur", "parametres", "fichier"].map((e) => <option key={e}>{e}</option>)}</select><button className="rounded-lg bg-slate-800 text-white px-4 py-2 text-sm">Filtrer</button></form>
      <Carte className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="px-4 py-2">Date</th><th className="px-4 py-2">Utilisateur</th><th className="px-4 py-2">Action</th><th className="px-4 py-2">Élément</th><th className="px-4 py-2">Détails</th></tr></thead>
          <tbody>{logs.map((l) => <tr key={l.id} className="border-t border-slate-100"><td className="px-4 py-2 whitespace-nowrap">{formatDate(l.createdAt, true)}</td><td className="px-4 py-2">{l.userEmail ?? "—"}</td><td className="px-4 py-2">{l.action}</td><td className="px-4 py-2">{l.entite}</td><td className="px-4 py-2 text-xs text-slate-500 max-w-md truncate">{l.details ? JSON.stringify(l.details) : ""}</td></tr>)}</tbody>
        </table>
      </Carte>
    </div>
  );
}
