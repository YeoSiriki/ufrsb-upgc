"use client";
import { useState } from "react";
import { televerser } from "./televersement";

const IMAGE = /\.(png|jpe?g|webp|gif|avif)(\?|$)/i;

// Une image (image principale, affiche) ou un document (ressource) : envoyé depuis le formulaire et visible aussitôt.
// L'adresse reste modifiable pour un fichier hébergé ailleurs ou, pour un document, un lien vers un site.
export function ChampFichier({ nom, valeur, desactive, image }: { nom: string; valeur: string | null; desactive: boolean; image: boolean }) {
  const [url, setUrl] = useState(valeur ?? "");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champAdresse = <input name={nom} value={url} onChange={(e) => setUrl(e.target.value.trim())} disabled={desactive} placeholder="https://…" className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 disabled:bg-slate-100" />;
  return (
    <div className="mt-2 space-y-2 font-normal">
      {url && IMAGE.test(url) ? <img src={url} alt="" className="max-h-64 rounded-lg border border-slate-200 bg-slate-100 object-contain" />
        : url ? <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-bleu underline">Ouvrir le fichier ↗</a>
        : <p className="rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">{image ? "Aucune image" : "Aucun fichier"}</p>}
      {!desactive && (
        <div className="flex flex-wrap items-center gap-3">
          <label className={`inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-bleu px-4 py-2 font-semibold text-bleu ${envoi ? "opacity-60" : "cursor-pointer hover:bg-bleu-clair"}`}>
            {url ? (image ? "Changer l'image" : "Changer le fichier") : (image ? "+ Choisir une image" : "+ Choisir un fichier")}
            <input type="file" accept={image ? "image/*" : ".pdf,.png,.jpg,.jpeg,.webp,.mp4"} disabled={envoi} className="sr-only"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                setEnvoi(true); setErreur(null);
                const r = await televerser(f);
                setEnvoi(false);
                if ("url" in r) setUrl(r.url); else setErreur(r.erreur);
              }} />
          </label>
          {url && <button type="button" onClick={() => setUrl("")} className="text-sm text-rouge underline">{image ? "Retirer l'image" : "Retirer"}</button>}
          {envoi && <span role="status" className="text-sm font-semibold">Envoi en cours…</span>}
        </div>
      )}
      {erreur && <p role="alert" className="text-sm font-semibold text-rouge">{erreur}</p>}
      {image
        ? <details className="text-xs"><summary className="cursor-pointer text-slate-600">Utiliser une image hébergée ailleurs (adresse)</summary>{champAdresse}</details>
        : <label className="block text-xs text-slate-600">… ou adresse d'un document ou d'un site en ligne{champAdresse}</label>}
    </div>
  );
}
