import Link from "next/link";
import { JOURNEE_MONDIALE } from "@/content/accueil";

// Bandeau du thème de l'année, sous la bannière de l'accueil
export function BandeauTheme() {
  return (
    <section className="bg-rouge text-white" aria-labelledby="theme-annee">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-6">
        <div>
          <p id="theme-annee" className="text-sm font-bold uppercase tracking-wider text-white/85"><span className="normal-case">{JOURNEE_MONDIALE.edition}</span> Journée mondiale de lutte contre le sida · Thème de l&apos;année</p>
          <p className="mt-1 text-2xl font-extrabold leading-tight md:text-3xl">« {JOURNEE_MONDIALE.theme} »</p>
        </div>
        <Link href="/1er-decembre" className="shrink-0 rounded-full bg-white px-5 py-3 font-bold text-rouge hover:bg-rouge-clair">Découvrir le thème →</Link>
      </div>
    </section>
  );
}

// Appel du Doyen à la communauté universitaire
export function AppelDoyen({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-3xl border-s-8 border-rouge bg-white p-6 shadow-sm md:p-8 ${className}`}>
      <blockquote className="text-xl font-bold leading-snug text-bleu-fonce md:text-2xl">« {JOURNEE_MONDIALE.appel} »</blockquote>
      <figcaption className="mt-3 font-semibold text-slate-600">— {JOURNEE_MONDIALE.auteurAppel}</figcaption>
    </figure>
  );
}
