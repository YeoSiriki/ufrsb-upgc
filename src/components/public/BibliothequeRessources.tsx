"use client";
import { useMemo, useState } from "react";

type R = { id: string; titre: string; description: string; categorie: string; format: string; url: string; telechargeable: boolean; source: string; dateDocument: string | null; valideParScientifique: boolean };

export function BibliothequeRessources({ ressources, categories }: { ressources: R[]; categories: { slug: string; nom: string }[] }) {
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const liste = useMemo(() => ressources.filter((r) => (!cat || r.categorie === cat) && (!q || (r.titre + r.description).toLowerCase().includes(q.toLowerCase()))), [ressources, cat, q]);
  const utilisees = categories.filter((c) => ressources.some((r) => r.categorie === c.slug));
  return (
    <div>
      <div className="flex flex-wrap gap-3 items-end">
        <label className="text-sm font-semibold">Rechercher<input value={q} onChange={(e) => setQ(e.target.value)} className="block mt-1 rounded-lg border border-slate-300 px-3 py-2.5 text-base w-72 max-w-full" /></label>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setCat("")} className={`rounded-full px-4 py-2 text-sm font-semibold border ${!cat ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>Toutes</button>
          {utilisees.map((c) => <button key={c.slug} type="button" onClick={() => setCat(c.slug)} className={`rounded-full px-4 py-2 text-sm font-semibold border ${cat === c.slug ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>{c.nom}</button>)}
        </div>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {liste.map((r) => (
          <li key={r.id} className="rounded-2xl border border-slate-200 p-5 flex flex-col">
            <div className="flex gap-2 flex-wrap text-xs font-bold">
              <span className="rounded bg-bleu-clair text-bleu px-2 py-0.5">{r.format}</span>
              <span className="rounded bg-slate-100 px-2 py-0.5">{categories.find((c) => c.slug === r.categorie)?.nom ?? r.categorie}</span>
            </div>
            <h2 className="mt-2 font-bold text-lg">{r.titre}</h2>
            <p className="text-slate-700 text-[15px]">{r.description}</p>
            <p className="mt-2 text-sm text-slate-500">Source : {r.source}{r.dateDocument && ` · ${r.dateDocument}`}</p>
            <div className="mt-auto pt-4">
              <a href={r.url} target="_blank" rel="noopener noreferrer" {...(r.telechargeable ? { download: "" } : {})} className="inline-block rounded-full bg-bleu text-white px-4 py-2 text-sm font-bold">{r.telechargeable ? "Télécharger" : "Consulter"}</a>
            </div>
          </li>
        ))}
        {liste.length === 0 && <li className="text-slate-600">Aucune ressource ne correspond.</li>}
      </ul>
    </div>
  );
}
