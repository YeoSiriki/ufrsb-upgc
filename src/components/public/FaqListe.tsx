"use client";
import { useMemo, useState } from "react";

type F = { id: string; question: string; reponse: string; theme: string; source: string | null };
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function FaqListe({ faq, themes }: { faq: F[]; themes: Record<string, string> }) {
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState("");
  const liste = useMemo(() => faq.filter((f) => (!theme || f.theme === theme) && (!q || norm(f.question + " " + f.reponse).includes(norm(q)))), [faq, q, theme]);
  return (
    <div>
      <label className="block text-sm font-semibold max-w-xl">Rechercher dans les questions<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex. autotest, PrEP, moustique…" className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base" /></label>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setTheme("")} className={`rounded-full px-4 py-2 text-sm font-semibold border ${!theme ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>Tous les thèmes</button>
        {Object.entries(themes).map(([k, v]) => <button key={k} type="button" onClick={() => setTheme(k)} className={`rounded-full px-4 py-2 text-sm font-semibold border ${theme === k ? "bg-bleu text-white border-bleu" : "border-slate-300"}`}>{v}</button>)}
      </div>
      <p className="mt-4 text-sm text-slate-600" aria-live="polite">{`${liste.length} question(s)`}</p>
      {Object.entries(themes).filter(([k]) => liste.some((f) => f.theme === k)).map(([k, v]) => (
        <section key={k} className="mt-8">
          <h2 className="text-2xl font-extrabold text-bleu-fonce mb-3">{v}</h2>
          <div className="space-y-2">
            {liste.filter((f) => f.theme === k).map((f) => (
              <details key={f.id} className="group rounded-xl border border-slate-200 p-4 open:border-bleu open:bg-bleu-clair/40">
                <summary className="cursor-pointer font-bold list-none flex justify-between gap-3">{f.question}<span className="text-rouge group-open:rotate-45 transition" aria-hidden="true">+</span></summary>
                <p className="mt-3 whitespace-pre-line">{f.reponse}</p>
                {f.source && <p className="mt-2 text-xs text-slate-500">Source : {f.source}</p>}
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
