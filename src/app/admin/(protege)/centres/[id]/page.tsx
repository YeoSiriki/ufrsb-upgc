import { notFound } from "next/navigation";
import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { peutEcrire } from "@/lib/permissions";
import { changerStatutCentre, enregistrerCentre, supprimerCentre } from "@/lib/admin/centres";
import { FormulaireCentre } from "@/components/admin/FormulaireCentre";
import { BoutonSupprimer } from "@/components/admin/BoutonSupprimer";
import { Badge, Bouton, Carte, Message, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

const MSG: Record<string, string> = { verifier: "Centre marqué comme vérifié.", publier: "Centre publié : il est visible sur le site.", depublier: "Centre dépublié.", desactiver: "Fiche désactivée.", "a-verifier": "Centre repassé « À vérifier »." };

export default async function Centre({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ cree?: string; ok?: string; erreur?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const u = await exigerLecture("centres");
  const c = await prisma.centre.findUnique({ where: { id }, include: { historique: { orderBy: { createdAt: "desc" }, take: 50 }, signalements: { orderBy: { createdAt: "desc" }, take: 20 } } });
  if (!c) notFound();
  const ecrire = peutEcrire(u.role, "centres");
  return (
    <div className="max-w-6xl">
      <Titre actions={<>{c.publie && <Bouton href={`/centres/${c.slug}`} variante="gris">Voir sur le site ↗</Bouton>}<Bouton href="/admin/centres" variante="gris">← Retour</Bouton></>}>{c.nom}</Titre>
      {sp.ok && <Message ok>{MSG[sp.ok] ?? "Action effectuée."}</Message>}
      {sp.erreur && <Message>{sp.erreur}</Message>}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Carte><FormulaireCentre v={c} action={enregistrerCentre.bind(null, id)} lectureSeule={!ecrire} cree={!!sp.cree} /></Carte>
        <div className="space-y-6">
          <Carte>
            <h2 className="font-bold">Vérification et publication</h2>
            <dl className="mt-3 text-sm space-y-1">
              <div className="flex justify-between"><dt>Statut</dt><dd><Badge v={c.statut} /></dd></div>
              <div className="flex justify-between"><dt>Publié</dt><dd className="font-semibold">{c.publie ? "Oui" : "Non"}</dd></div>
              <div className="flex justify-between"><dt>Vérifié le</dt><dd>{formatDate(c.dateVerification)}</dd></div>
              <div className="flex justify-between gap-2"><dt>Par</dt><dd className="text-right">{c.verifiePar ?? "Non renseigné"}</dd></div>
              <div><dt>Source</dt><dd className="text-slate-600">{c.sourceVerification ?? "Non renseignée"}</dd></div>
            </dl>
            {ecrire && (
              <div className="mt-4 space-y-3">
                <form action={changerStatutCentre.bind(null, id, "verifier")} className="space-y-2 rounded-lg bg-slate-50 p-3">
                  <label className="block text-xs font-semibold">Source de la vérification<input name="source" defaultValue={c.sourceVerification ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm" placeholder="Ex. confirmé par téléphone auprès du responsable" /></label>
                  <button className="w-full rounded-lg bg-vert px-3 py-2 text-sm font-bold text-white">Marquer comme vérifié aujourd'hui</button>
                </form>
                {!c.publie ? <form action={changerStatutCentre.bind(null, id, "publier")}><button className="w-full rounded-lg bg-bleu px-3 py-2 text-sm font-bold text-white disabled:opacity-50" disabled={c.statut !== "VERIFIE"}>Publier sur le site</button></form>
                  : <form action={changerStatutCentre.bind(null, id, "depublier")}><button className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">Dépublier</button></form>}
                <form action={changerStatutCentre.bind(null, id, "a-verifier")}><button className="w-full rounded-lg border border-amber-400 px-3 py-2 text-sm font-bold text-amber-800">Repasser « À vérifier »</button></form>
                <form action={changerStatutCentre.bind(null, id, "desactiver")}><button className="w-full rounded-lg border border-slate-400 px-3 py-2 text-sm font-bold text-slate-700">Désactiver (fiche obsolète)</button></form>
                <BoutonSupprimer action={supprimerCentre.bind(null, id)} />
              </div>
            )}
          </Carte>
          <Carte>
            <h2 className="font-bold">Signalements liés ({c.signalements.length})</h2>
            <ul className="mt-2 text-sm space-y-2">{c.signalements.map((s) => <li key={s.id}><Badge v={s.statut} /> <a className="text-bleu underline" href={`/admin/signalements?id=${s.id}`}>{s.description.slice(0, 80)}</a></li>)}{c.signalements.length === 0 && <li className="text-slate-500">Aucun.</li>}</ul>
          </Carte>
          <Carte>
            <h2 className="font-bold">Historique des modifications</h2>
            <ol className="mt-2 text-xs space-y-2 max-h-96 overflow-y-auto">
              {c.historique.map((h) => (
                <li key={h.id} className="border-l-2 border-slate-200 pl-2">
                  <p><strong>{h.action}</strong> · {formatDate(h.createdAt, true)}</p>
                  <p className="text-slate-500">{h.auteur}</p>
                  {h.details && typeof h.details === "object" && Object.keys(h.details).length > 0 && <p className="text-slate-500 break-words">{Object.keys(h.details as object).join(", ")}</p>}
                </li>
              ))}
            </ol>
          </Carte>
        </div>
      </div>
    </div>
  );
}
