import Link from "next/link";
import type { Source } from "@/content/types";

export function Sources({ sources, miseAJour, validation = "Contenu rédigé à partir des sources ci-dessous ; soumis à la validation du responsable scientifique de l'UFR des Sciences Biologiques." }: { sources: Source[]; miseAJour: string; validation?: string }) {
  return (
    <aside className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm" aria-label="Sources et mise à jour">
      <h2 className="font-bold text-bleu-fonce text-base">Sources et mise à jour</h2>
      <ul className="mt-3 list-disc pl-5 space-y-1">
        {sources.map((s) => <li key={s.nom}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-bleu underline">{s.nom}</a> : s.nom}</li>)}
      </ul>
      <p className="mt-3 text-slate-600">Dernière mise à jour : <strong>{miseAJour}</strong>. {validation}</p>
      <p className="mt-2"><Link href="/signaler?type=info-medicale" className="text-rouge font-semibold underline">Signaler une information erronée</Link></p>
    </aside>
  );
}
