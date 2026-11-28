"use client";
import { useState } from "react";
import type { Mythe } from "@/content/mythes";

export function VraiFaux({ mythes }: { mythes: Mythe[] }) {
  const [rep, setRep] = useState<Record<number, "vrai" | "faux">>({});
  const score = Object.entries(rep).filter(([i, r]) => mythes[+i].reponse === r).length;
  return (
    <div>
      <p className="mb-6 text-slate-700" aria-live="polite">Répondez « Vrai » ou « Faux » pour découvrir l'explication. {Object.keys(rep).length > 0 && <strong>{`Bonnes réponses : ${score} / ${Object.keys(rep).length}`}</strong>}</p>
      <ol className="grid gap-4 md:grid-cols-2">
        {mythes.map((m, i) => {
          const r = rep[i];
          const juste = r && r === m.reponse;
          return (
            <li key={i} className={`rounded-2xl border-2 p-5 ${!r ? "border-slate-200" : juste ? "border-vert bg-vert-clair" : "border-rouge bg-rouge-clair"}`}>
              <p className="font-bold text-lg">« {m.affirmation} »</p>
              <div className="mt-4 flex gap-3">
                {(["vrai", "faux"] as const).map((v) => (
                  <button key={v} type="button" disabled={!!r} onClick={() => setRep({ ...rep, [i]: v })}
                    className={`min-h-11 rounded-full px-5 font-bold border-2 ${r === v ? "bg-encre text-white border-encre" : "border-slate-300 hover:border-bleu"} disabled:cursor-default`}>
                    {v === "vrai" ? "Vrai" : "Faux"}
                  </button>
                ))}
              </div>
              {r && (
                <div className="mt-4" role="status">
                  <p className={`font-extrabold ${juste ? "text-vert-fonce" : "text-rouge"}`}>{juste ? "Bonne réponse !" : "Pas tout à fait."} C'est {m.reponse === "vrai" ? "VRAI" : "FAUX"}.</p>
                  <p className="mt-1 text-slate-800">{m.explication}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {Object.keys(rep).length > 0 && <button type="button" onClick={() => setRep({})} className="mt-6 rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu">Recommencer</button>}
    </div>
  );
}
