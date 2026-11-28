"use client";
import Link from "next/link";
import { useState } from "react";
import type { Noeud } from "@/content/simulateur";

export function Simulateur({ arbre }: { arbre: Record<string, Noeud> }) {
  const [chemin, setChemin] = useState<string[]>(["debut"]);
  const n = arbre[chemin[chemin.length - 1]];
  return (
    <div className="rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
      {n.question && (
        <>
          <h2 className="text-2xl font-extrabold text-bleu-fonce">{n.question}</h2>
          <div className="mt-5 grid gap-3">
            {n.options!.map((o) => (
              <button key={o.label} type="button" onClick={() => setChemin([...chemin, o.suivant])} className="text-left min-h-12 rounded-xl border-2 border-slate-200 px-4 py-3 font-semibold hover:border-bleu hover:bg-bleu-clair">{o.label}</button>
            ))}
          </div>
        </>
      )}
      {n.conseil && (
        <div role="status" className={`rounded-2xl p-6 ${n.conseil.urgence ? "bg-rouge text-white" : "bg-vert-clair"}`}>
          <h2 className="text-2xl font-extrabold">{n.conseil.titre}</h2>
          <p className="mt-3 text-lg">{n.conseil.texte}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {n.conseil.liens?.map((l) => <Link key={l.href} href={l.href} className={`rounded-full px-5 py-2.5 font-bold ${n.conseil!.urgence ? "bg-white text-rouge" : "bg-vert text-white"}`}>{l.label}</Link>)}
          </div>
        </div>
      )}
      <div className="mt-6 flex gap-3">
        {chemin.length > 1 && <button type="button" onClick={() => setChemin(chemin.slice(0, -1))} className="rounded-full border-2 border-slate-300 px-4 py-2 font-semibold">← Retour</button>}
        {chemin.length > 1 && <button type="button" onClick={() => setChemin(["debut"])} className="rounded-full border-2 border-slate-300 px-4 py-2 font-semibold">Recommencer</button>}
      </div>
    </div>
  );
}
