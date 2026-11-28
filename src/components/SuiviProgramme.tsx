"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { heureGMT, type Activite } from "@/lib/programme";

const plage = (a: Activite) => `${heureGMT(a.debut)} – ${heureGMT(a.fin)}`;
const jourGMT = (t: number) => new Date(t).toISOString().slice(0, 10);

// Programme minute par minute : l'activité en cours est mise en avant et l'affichage se met à jour seul.
// L'heure n'est lue qu'après le chargement (côté navigateur), pour ne pas figer l'état au moment de la mise en cache.
// En mode « direct », la page se place sur l'activité en cours et recharge le programme toutes les 2 minutes
// (un horaire décalé dans l'administration apparaît ainsi sans recharger la page).
export function SuiviProgramme({ activites, jour, direct = false }: { activites: Activite[]; jour: string; direct?: boolean }) {
  const [maintenant, setMaintenant] = useState<number | null>(null);
  const enCours = useRef<HTMLLIElement>(null);
  const defile = useRef(false);
  const router = useRouter();
  useEffect(() => {
    setMaintenant(Date.now());
    const t = setInterval(() => setMaintenant(Date.now()), 30_000);
    const r = direct ? setInterval(() => router.refresh(), 120_000) : undefined;
    return () => { clearInterval(t); clearInterval(r); };
  }, [direct, router]);
  useEffect(() => {
    if (!direct || defile.current || !enCours.current) return;
    defile.current = true;
    enCours.current.scrollIntoView({ block: "center" });
  }, [direct, maintenant]);

  const etat = (a: Activite) => maintenant === null ? null : a.fin <= maintenant ? "termine" : a.debut <= maintenant ? "en-cours" : "a-venir";
  const courante = activites.find((a) => etat(a) === "en-cours");
  const suivante = activites.find((a) => etat(a) === "a-venir");
  const fini = maintenant !== null && activites.length > 0 && activites.every((a) => etat(a) === "termine");

  return (
    <div>
      {maintenant !== null && (
        <div role="status" className={`rounded-2xl p-5 ${courante ? "bg-rouge text-white" : "bg-bleu-clair text-bleu-fonce"}`}>
          {courante ? <>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" aria-hidden="true" />En ce moment</p>
            <p className="mt-1 text-2xl font-extrabold">{courante.titre}</p>
            <p className="mt-1 text-white/90">{`Jusqu'à ${heureGMT(courante.fin)}${courante.detail ? ` · ${courante.detail}` : ""}`}</p>
            {suivante && <p className="mt-3 text-sm text-white/90">{`Ensuite, à ${heureGMT(suivante.debut)} : ${suivante.titre}`}</p>}
          </> : fini ? (
            <p className="text-lg font-bold">Le programme de la journée est terminé. Merci de l'avoir suivi !</p>
          ) : suivante ? <>
            <p className="text-sm font-bold uppercase tracking-wider">Prochaine activité</p>
            <p className="mt-1 text-2xl font-extrabold">{suivante.titre}</p>
            <p className="mt-1">{`${jourGMT(suivante.debut) === jourGMT(maintenant) ? "Aujourd'hui" : `Le ${jour}`} à ${heureGMT(suivante.debut)}`}</p>
          </> : null}
        </div>
      )}
      <ol className="mt-6 space-y-3">
        {activites.map((a) => {
          const e = etat(a);
          return (
            <li key={`${a.debut}-${a.titre}`} ref={e === "en-cours" ? enCours : undefined}
              className={`flex flex-wrap items-start gap-x-4 gap-y-1 rounded-2xl border-2 p-4 ${e === "en-cours" ? "border-rouge bg-rouge-clair" : e === "termine" ? "border-slate-200 opacity-60" : "border-slate-200 bg-white"}`}>
              <span className={`shrink-0 font-bold tabular-nums sm:w-28 ${e === "en-cours" ? "text-rouge" : "text-bleu-fonce"}`}>{plage(a)}</span>
              {/* Téléphone : horaire et état sur la première ligne, activité en dessous */}
              <span className="order-last min-w-0 basis-full sm:order-none sm:basis-0 sm:flex-1">
                <span className="block font-bold text-lg">{a.titre}</span>
                {a.detail && <span className="block text-slate-600">{a.detail}</span>}
                {e === "en-cours" && maintenant !== null && (
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
                    <span className="block h-full bg-rouge" style={{ width: `${Math.round(((maintenant - a.debut) / (a.fin - a.debut)) * 100)}%` }} />
                  </span>
                )}
              </span>
              {e && <span className={`ms-auto h-fit shrink-0 rounded-full sm:ms-0 px-2.5 py-0.5 text-xs font-bold ${e === "en-cours" ? "bg-rouge text-white" : e === "termine" ? "bg-slate-200 text-slate-600" : "bg-bleu-clair text-bleu"}`}>{e === "en-cours" ? "En cours" : e === "termine" ? "Terminé ✓" : "À venir"}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
