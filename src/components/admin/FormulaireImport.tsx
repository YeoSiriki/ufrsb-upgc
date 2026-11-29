"use client";
import { startTransition, useActionState } from "react";
import type { RapportImport } from "@/lib/admin/centres";

export function FormulaireImport({ action }: { action: (e: RapportImport, f: FormData) => Promise<RapportImport> }) {
  const [r, agir, enCours] = useActionState(action, undefined);
  return (
    <form method="post" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => agir(fd)); }} className="space-y-4">
      <input type="file" name="fichier" accept=".csv,.xlsx,.xls" required className="block" />
      <label className="flex gap-2 text-sm"><input type="checkbox" name="simulation" className="h-4 w-4 mt-0.5" /> Simulation : vérifier le fichier sans rien enregistrer</label>
      <button disabled={enCours} className="rounded-lg bg-bleu px-5 py-2.5 font-bold text-white disabled:opacity-60">{enCours ? "Import en cours…" : "Importer"}</button>
      {r && "erreur" in r && <p role="alert" className="rounded-lg bg-rouge-clair p-3 text-sm font-semibold text-rouge">{r.erreur}</p>}
      {r && "crees" in r && (
        <div role="status" className="rounded-lg bg-slate-50 p-4 text-sm">
          <p className="font-bold">{r.simulation
            ? `Simulation : ${r.crees} nouveau(x) centre(s) à créer · ${r.maj} centre(s) déjà présent(s), à mettre à jour · ${r.erreurs.length} erreur(s). Rien n'a été enregistré.`
            : `${r.crees} centre(s) créé(s) · ${r.maj} centre(s) existant(s) mis à jour · ${r.erreurs.length} erreur(s)`}</p>
          {r.erreurs.length > 0 && <ul className="mt-2 max-h-72 overflow-y-auto list-disc pl-5 text-rouge">{r.erreurs.map((e) => <li key={e.ligne}>Ligne {e.ligne} : {e.message}</li>)}</ul>}
        </div>
      )}
    </form>
  );
}
