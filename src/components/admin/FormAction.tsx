"use client";
import { startTransition, useActionState } from "react";
import type { EtatFormulaire } from "@/lib/admin/actions";

// Petit formulaire générique avec retour d'état (succès / erreur)
export function FormAction({ action, children, bouton = "Enregistrer", className = "space-y-3" }: { action: (e: EtatFormulaire, f: FormData) => Promise<EtatFormulaire>; children: React.ReactNode; bouton?: string; className?: string }) {
  const [etat, agir, enCours] = useActionState(action, undefined);
  return (
    <form method="post" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => agir(fd)); }} className={className}>
      {etat?.ok && <p role="status" className="rounded bg-vert-clair p-2 text-sm font-semibold text-vert-fonce">{etat.ok}</p>}
      {etat?.erreur && <p role="alert" className="rounded bg-rouge-clair p-2 text-sm font-semibold text-rouge">{etat.erreur}</p>}
      {children}
      <button disabled={enCours} className="rounded-lg bg-bleu px-4 py-2 text-sm font-bold text-white disabled:opacity-60">{enCours ? "…" : bouton}</button>
    </form>
  );
}
