import Link from "next/link";
import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Carte, Message, Titre } from "@/components/admin/ui";
import { ListeMiseEnLigne } from "@/components/admin/ListeMiseEnLigne";
import { ROLE_LABELS } from "@/lib/permissions";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ refus?: string }> }) {
  const u = await exigerLecture("dashboard");
  const sp = await searchParams;
  const depuis = new Date(Date.now() - 30 * 864e5);
  const [centres, centresPublies, centresAVerifier, parRegion, articles, ressources, evenements, signalements, messages, messagesNonLus, vues, topPages, verifAnciennes] = await Promise.all([
    prisma.centre.count({ where: { statut: { not: "DESACTIVE" } } }),
    prisma.centre.count({ where: { publie: true, statut: "VERIFIE" } }),
    prisma.centre.count({ where: { statut: "A_VERIFIER" } }),
    prisma.centre.groupBy({ by: ["region"], where: { statut: { not: "DESACTIVE" } }, _count: true, orderBy: { _count: { region: "desc" } } }),
    prisma.article.count({ where: { statut: "PUBLIE" } }),
    prisma.ressource.count({ where: { statut: "PUBLIE" } }),
    prisma.evenement.count({ where: { statut: "PUBLIE" } }),
    prisma.signalement.count({ where: { statut: { in: ["EN_ATTENTE", "EN_COURS"] } } }),
    prisma.messageContact.count(),
    prisma.messageContact.count({ where: { lu: false } }),
    prisma.vuePage.aggregate({ _sum: { vues: true }, where: { jour: { gte: depuis } } }),
    prisma.vuePage.groupBy({ by: ["chemin"], _sum: { vues: true }, where: { jour: { gte: depuis } }, orderBy: { _sum: { vues: "desc" } }, take: 8 }),
    prisma.centre.count({ where: { publie: true, dateVerification: { lt: new Date(Date.now() - 180 * 864e5) } } }),
  ]);
  const enValidation = await Promise.all([prisma.faq.count({ where: { statut: "EN_VALIDATION" } }), prisma.ressource.count({ where: { statut: "EN_VALIDATION" } }), prisma.statistique.count({ where: { statut: "EN_VALIDATION" } }), prisma.temoignage.count({ where: { statut: "EN_VALIDATION" } }), prisma.article.count({ where: { statut: "EN_VALIDATION" } })]);
  const maxR = Math.max(1, ...parRegion.map((r) => r._count));
  const ind = [
    ["Centres référencés", centres, "/admin/centres"], ["Centres vérifiés publiés", centresPublies, "/admin/centres?statut=VERIFIE"], ["Centres à vérifier", centresAVerifier, "/admin/centres?statut=A_VERIFIER"],
    ["Articles publiés", articles, "/admin/contenus/articles"], ["Ressources publiées", ressources, "/admin/contenus/ressources"], ["Événements publiés", evenements, "/admin/contenus/evenements"],
    ["Signalements en attente", signalements, "/admin/signalements"], ["Messages reçus", `${messages} (${messagesNonLus} non lus)`, "/admin/messages"], ["Pages vues (30 jours)", vues._sum.vues ?? 0, "#audience"],
  ] as const;
  return (
    <div>
      {sp.refus && <Message>Votre rôle ne permet pas d'accéder à cette section.</Message>}
      <Titre>Bonjour {u.name} <span className="text-base font-normal text-slate-500">({ROLE_LABELS[u.role]})</span></Titre>
      {u.role === "ADMIN" && <ListeMiseEnLigne />}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ind.map(([l, v, h]) => <Link key={l} href={h}><Carte className="hover:ring-2 ring-bleu"><p className="text-sm text-slate-600">{l}</p><p className="text-3xl font-black text-bleu-fonce mt-1">{v}</p></Carte></Link>)}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Carte>
          <h2 className="font-bold mb-3">Centres par région</h2>
          {parRegion.length === 0 ? <p className="text-slate-500 text-sm">Aucun centre.</p> : (
            <ul className="space-y-1.5 text-sm">{parRegion.map((r) => (
              <li key={r.region} className="grid grid-cols-[140px_minmax(0,1fr)_30px] items-center gap-2"><span className="truncate">{r.region}</span><span className="h-3 rounded bg-slate-100"><span className="block h-3 rounded bg-rouge" style={{ width: `${(r._count / maxR) * 100}%` }} /></span><span className="text-right font-semibold">{r._count}</span></li>
            ))}</ul>
          )}
        </Carte>
        <Carte>
          <h2 className="font-bold mb-3">À traiter</h2>
          <ul className="text-sm space-y-2">
            <li>Contenus en attente de validation scientifique : <strong>{enValidation.reduce((a, b) => a + b, 0)}</strong> (FAQ {enValidation[0]}, ressources {enValidation[1]}, chiffres {enValidation[2]}, témoignages {enValidation[3]}, articles {enValidation[4]})</li>
            <li>Centres publiés dont la vérification date de plus de 6 mois : <strong>{verifAnciennes}</strong></li>
            <li>Signalements en attente : <strong>{signalements}</strong></li>
          </ul>
          <h2 id="audience" className="font-bold mt-6 mb-2">Pages les plus consultées (30 jours)</h2>
          <p className="text-xs text-slate-500 mb-2">Mesure sans cookie ni adresse IP.</p>
          <ul className="text-sm space-y-1">{topPages.map((p) => <li key={p.chemin} className="flex justify-between"><span>{p.chemin}</span><strong>{p._sum.vues}</strong></li>)}{topPages.length === 0 && <li className="text-slate-500">Pas encore de données.</li>}</ul>
        </Carte>
      </div>
    </div>
  );
}
