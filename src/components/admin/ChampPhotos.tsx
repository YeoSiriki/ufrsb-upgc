"use client";
import { useState } from "react";
import { ecrirePhoto, legendeSaisie, lirePhoto } from "@/lib/photos";
import { televerser } from "./televersement";

export function ChampPhotos({ nom, valeur, desactive }: { nom: string; valeur: string[]; desactive: boolean }) {
  const [lignes, setLignes] = useState(valeur);
  const [envoi, setEnvoi] = useState<string | null>(null);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const photos = lignes.map((l, i) => ({ ...lirePhoto(l), i })).filter((p) => p.url);

  async function ajouter(fichiers: File[]) {
    setErreurs([]);
    for (const [k, f] of fichiers.entries()) {
      setEnvoi(`Envoi de la photo ${k + 1} sur ${fichiers.length}…`);
      const r = await televerser(f);
      if ("url" in r) setLignes((l) => [...l, r.url]);
      else setErreurs((e) => [...e, r.erreur]);
    }
    setEnvoi(null);
  }

  return (
    <div className="mt-2 space-y-3 font-normal">
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {photos.map((p) => (
            <li key={`${p.i}-${p.url}`} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <img src={p.url} alt={p.legende ?? ""} className="aspect-[4/3] w-full object-cover bg-slate-100" />
              <div className="space-y-1.5 p-2 text-xs">
                <input value={legendeSaisie(lignes[p.i])} placeholder="Légende (facultatif)" disabled={desactive} aria-label="Légende de la photo"
                  onChange={(e) => setLignes((l) => l.map((x, k) => (k === p.i ? ecrirePhoto(p.url, e.target.value) : x)))}
                  className="w-full rounded border border-slate-300 px-2 py-1" />
                {!desactive && (
                  <div className="flex justify-between gap-2">
                    {p.i === photos[0].i
                      ? <span className="font-semibold text-vert-fonce">Couverture</span>
                      : <button type="button" onClick={() => setLignes((l) => [l[p.i], ...l.filter((_, k) => k !== p.i)])} className="text-bleu underline">Mettre en couverture</button>}
                    <button type="button" onClick={() => setLignes((l) => l.filter((_, k) => k !== p.i))} className="text-rouge underline">Retirer</button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {!desactive && (
        <label className={`inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-bleu px-4 py-2.5 font-semibold text-bleu ${envoi ? "opacity-60" : "cursor-pointer hover:bg-bleu-clair"}`}>
          + Ajouter des photos
          <input type="file" accept="image/*" multiple disabled={!!envoi} className="sr-only"
            onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; if (f.length) ajouter(f); }} />
        </label>
      )}
      <p className="text-xs text-slate-500">Vous pouvez en sélectionner plusieurs à la fois. Elles sont réduites automatiquement avant l'envoi. La première photo sert de couverture.</p>
      {envoi && <p role="status" className="text-sm font-semibold">{envoi}</p>}
      {erreurs.map((e) => <p key={e} role="alert" className="text-sm font-semibold text-rouge">{e}</p>)}
      <details className="text-xs">
        <summary className="cursor-pointer text-slate-600">Modifier les adresses à la main (photos hébergées ailleurs)</summary>
        <textarea name={nom} value={lignes.join("\n")} onChange={(e) => setLignes(e.target.value.split("\n"))} disabled={desactive} rows={4}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-[12px]" />
        <span className="mt-1 block text-slate-500">Une photo par ligne : adresse, ou « adresse | légende ».</span>
      </details>
    </div>
  );
}
