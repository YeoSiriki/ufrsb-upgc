"use client";
import { useState } from "react";
import { televerser } from "./televersement";

export function Televerser() {
  const [etat, setEtat] = useState<{ ok?: number; erreurs?: string[]; envoi?: string }>({});
  return (
    <div className="space-y-3">
      <label className={`inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-bleu px-4 py-2.5 font-semibold text-bleu ${etat.envoi ? "opacity-60" : "cursor-pointer hover:bg-bleu-clair"}`}>
        + Envoyer des fichiers
        <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.mp4,image/*" disabled={!!etat.envoi} className="sr-only" onChange={async (e) => {
          const fichiers = [...(e.target.files ?? [])];
          e.target.value = "";
          const erreurs: string[] = [];
          for (const [k, f] of fichiers.entries()) {
            setEtat({ envoi: `Envoi ${k + 1} sur ${fichiers.length}…` });
            const r = await televerser(f);
            if ("erreur" in r) erreurs.push(r.erreur);
          }
          setEtat({ ok: fichiers.length - erreurs.length, erreurs });
          if (!erreurs.length) setTimeout(() => window.location.reload(), 800);
        }} />
      </label>
      {etat.envoi && <p role="status" className="text-sm">{etat.envoi}</p>}
      {etat.erreurs?.map((e) => <p key={e} role="alert" className="text-sm text-rouge font-semibold">{e}</p>)}
      {!!etat.ok && <p className="text-sm text-vert-fonce font-semibold">{`${etat.ok} fichier(s) envoyé(s).`}</p>}
    </div>
  );
}
