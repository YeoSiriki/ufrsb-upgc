"use client";
import { useState } from "react";

export function BoutonSupprimer({ action, libelle = "Supprimer définitivement" }: { action: () => Promise<void>; libelle?: string }) {
  const [confirmer, setConfirmer] = useState(false);
  if (!confirmer) return <button type="button" onClick={() => setConfirmer(true)} className="rounded-lg border border-rouge px-4 py-2 text-sm font-bold text-rouge">{libelle}</button>;
  return (
    <form action={action} className="flex flex-wrap items-center gap-2 rounded-lg bg-rouge-clair p-3 text-sm">
      <span className="font-semibold text-rouge">Confirmer la suppression ? Cette action est irréversible.</span>
      <button className="rounded-lg bg-rouge px-4 py-2 font-bold text-white">Oui, supprimer</button>
      <button type="button" onClick={() => setConfirmer(false)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold">Annuler</button>
    </form>
  );
}
