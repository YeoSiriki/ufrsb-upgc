"use client";
import { startTransition, useActionState, useEffect, useState } from "react";
import type { EtatFormulaire } from "@/lib/admin/actions";

// Les cases à cocher des lignes du tableau sont rattachées à ce formulaire par l'attribut form="centres-groupe".
const cases = () => [...document.querySelectorAll<HTMLInputElement>("input[name=ids][form=centres-groupe]")];

export function ActionsGroupeesCentres({ action, total }: { action: (e: EtatFormulaire, f: FormData) => Promise<EtatFormulaire>; total: number }) {
  const [etat, agir, enCours] = useActionState(action, undefined);
  const [coches, setCoches] = useState(0);
  useEffect(() => {
    const compter = () => setCoches(cases().filter((c) => c.checked).length);
    document.addEventListener("change", compter);
    return () => document.removeEventListener("change", compter);
  }, []);
  const toutCocher = (oui: boolean) => { for (const c of cases()) c.checked = oui; setCoches(oui ? cases().length : 0); };

  return (
    <form id="centres-groupe" method="post" className="mb-4 space-y-3 rounded-xl bg-white p-4 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const bouton = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        const question = bouton?.value === "depublier"
          ? `Retirer du site les ${coches} centre(s) coché(s) ?`
          : `Marquer comme vérifiés et publier ${coches} centre(s) ? Ils seront visibles par tous sur le site.`;
        if (!confirm(question)) return;
        const fd = new FormData(e.currentTarget, bouton);
        startTransition(() => agir(fd));
      }}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={total > 0 && coches === total} onChange={(e) => toutCocher(e.target.checked)} className="h-4 w-4" /> Tout cocher ({total})
        </label>
        <span className="text-sm text-slate-600">{coches} centre(s) coché(s)</span>
        <span className="text-xs text-slate-500">Utilisez les filtres ci-dessus pour ne cocher qu&apos;une partie (statut, district, recherche).</span>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-60 flex-1 text-sm">Source de la vérification <span className="text-slate-500">(utilisée pour les centres qui n&apos;en ont pas)</span>
          <input name="source" placeholder="ex. Liste officielle PNLS 2026, appel au centre le …" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <button name="action" value="verifier-publier" disabled={enCours || coches === 0} className="rounded-lg bg-vert px-4 py-2.5 text-sm font-bold text-white hover:bg-vert-fonce disabled:opacity-50">
          {enCours ? "En cours…" : "✓ Vérifier et publier la sélection"}
        </button>
        <button name="action" value="depublier" disabled={enCours || coches === 0} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50">Retirer du site</button>
      </div>
      {etat?.erreur && <p role="alert" className="rounded-lg bg-rouge-clair p-3 text-sm font-semibold text-rouge">{etat.erreur}</p>}
      {etat?.ok && <p role="status" className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">{etat.ok}</p>}
    </form>
  );
}
