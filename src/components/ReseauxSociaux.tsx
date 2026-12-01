import { getReseauxSociaux } from "@/lib/data";

// Liens vers les comptes officiels de l'université : icônes rondes (pied de page) ou icône + nom (page Contact).
export async function ReseauxSociaux({ avecNoms = false, className = "" }: { avecNoms?: boolean; className?: string }) {
  const reseaux = await getReseauxSociaux();
  if (reseaux.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {reseaux.map((r) => (
        <li key={r.cle}>
          <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={avecNoms ? undefined : `Université Peleforo GON COULIBALY sur ${r.nom} (nouvel onglet)`}
            className={avecNoms
              ? "inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-bleu-fonce hover:bg-bleu-clair"
              : "grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-bleu-fonce"}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d={r.icone} /></svg>
            {avecNoms && <>{r.nom}<span className="sr-only"> (nouvel onglet)</span></>}
          </a>
        </li>
      ))}
    </ul>
  );
}
