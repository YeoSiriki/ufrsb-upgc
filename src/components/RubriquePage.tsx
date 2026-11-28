import Link from "next/link";
import type { Rubrique } from "@/content/types";
import { Hero } from "./Hero";
import { Markdown } from "./Markdown";
import { Partage } from "./Partage";
import { Sources } from "./Sources";

export function RubriquePage({ r, apres }: { r: Rubrique; apres?: React.ReactNode }) {
  return (
    <>
      <Hero titre={r.titre} sousTitre={r.sousTitre} couleur={r.couleur} />
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="Sommaire de la rubrique" className="lg:sticky lg:top-24 self-start">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">Sommaire</p>
          <ol className="space-y-1 text-[15px] border-l-2 border-slate-200">
            {r.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block pl-3 py-1.5 -ml-0.5 border-l-2 border-transparent hover:border-rouge hover:text-rouge">{s.titre}</a></li>)}
          </ol>
          <Link href="/centres" className="mt-6 block rounded-xl bg-rouge-clair p-4 text-sm"><strong className="text-rouge block">Besoin de vous faire dépister ?</strong>Trouvez une structure près de chez vous →</Link>
        </nav>
        <div className="min-w-0">
          {r.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-12 scroll-mt-28">
              <h2 className="text-2xl md:text-3xl font-extrabold text-bleu-fonce mb-4 pb-2 border-b-2 border-rouge/20">{s.titre}</h2>
              <Markdown>{s.md}</Markdown>
            </section>
          ))}
          {apres}
          <Partage titre={`${r.titre} — Plateforme VIH/SIDA UPGC`} />
          <Sources sources={r.sources} miseAJour={r.miseAJour} />
        </div>
      </div>
    </>
  );
}
