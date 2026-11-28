"use client";
import { startTransition, useActionState, useState } from "react";
import type { EtatFormulaire } from "@/lib/admin/actions";
import { ecrireLigne, lireDeroule, lireLigne, type LigneProgramme } from "@/lib/programme";
import { SuiviProgramme } from "@/components/SuiviProgramme";

const VIDE: LigneProgramme = { debut: "", fin: "", titre: "", detail: "" };
const inp = "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 disabled:bg-slate-100";
const estVide = (l: LigneProgramme) => !l.debut && !l.fin && !l.titre.trim() && !l.detail.trim();

// Saisie du déroulé, une activité par ligne ; les activités sont classées par heure à l'enregistrement.
export function EditeurProgramme({ lignes, jour, jourTexte, action, lectureSeule }: {
  lignes: string[]; jour: string; jourTexte: string; lectureSeule: boolean;
  action: (e: EtatFormulaire, f: FormData) => Promise<EtatFormulaire>;
}) {
  const [etat, agir, enCours] = useActionState(action, undefined);
  const [activites, setActivites] = useState<LigneProgramme[]>(lignes.length ? lignes.map(lireLigne) : [{ ...VIDE }]);
  const maj = (i: number, champ: keyof LigneProgramme, v: string) => setActivites((a) => a.map((x, k) => (k === i ? { ...x, [champ]: v } : x)));

  const erreurs = activites.flatMap((a, i) => estVide(a) ? [] : [
    ...(!a.debut ? [`Activité ${i + 1} : indiquez l'heure de début.`] : []),
    ...(!a.titre.trim() ? [`Activité ${i + 1} : indiquez l'intitulé de l'activité.`] : []),
    ...(a.debut && a.fin && a.fin <= a.debut ? [`Activité ${i + 1} : l'heure de fin doit être après l'heure de début.`] : []),
  ]);
  const valides = activites.filter((a) => !estVide(a)).sort((a, b) => a.debut.localeCompare(b.debut));
  const apercu = erreurs.length ? [] : lireDeroule(valides.map(ecrireLigne), new Date(jour), null);

  return (
    <form method="post" className="space-y-5" onSubmit={(e) => {
      e.preventDefault();
      if (erreurs.length) return;
      setActivites(valides.length ? valides : [{ ...VIDE }]);
      const fd = new FormData();
      fd.set("deroule", valides.map(ecrireLigne).join("\n"));
      startTransition(() => agir(fd));
    }}>
      {etat?.ok && <p role="status" className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">{etat.ok}</p>}
      {etat?.erreur && <p role="alert" className="rounded-lg bg-rouge-clair p-3 text-sm font-semibold text-rouge">{etat.erreur}</p>}

      <ol className="space-y-3">
        {activites.map((a, i) => (
          <li key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="grid gap-3 sm:grid-cols-[8rem_8rem_minmax(0,1.3fr)_minmax(0,1fr)_auto] sm:items-end">
              <label className="text-xs font-semibold">Début *<input type="time" value={a.debut} disabled={lectureSeule} onChange={(e) => maj(i, "debut", e.target.value)} className={inp} /></label>
              <label className="text-xs font-semibold">Fin (facultatif)<input type="time" value={a.fin} disabled={lectureSeule} onChange={(e) => maj(i, "fin", e.target.value)} className={inp} /></label>
              <label className="text-xs font-semibold">Activité *<input value={a.titre} disabled={lectureSeule} onChange={(e) => maj(i, "titre", e.target.value)} placeholder="Ex. : Montée des couleurs" className={inp} /></label>
              <label className="text-xs font-semibold">Lieu ou intervenant<input value={a.detail} disabled={lectureSeule} onChange={(e) => maj(i, "detail", e.target.value)} placeholder="Ex. : Esplanade de l'UFR" className={inp} /></label>
              {!lectureSeule && (
                <button type="button" onClick={() => setActivites((x) => (x.length > 1 ? x.filter((_, k) => k !== i) : [{ ...VIDE }]))}
                  aria-label={`Supprimer l'activité ${i + 1}`} className="rounded-lg border border-rouge px-3 py-2 text-sm font-bold text-rouge hover:bg-rouge-clair">Supprimer</button>
              )}
            </div>
          </li>
        ))}
      </ol>

      {!lectureSeule && (
        <button type="button" onClick={() => setActivites((x) => [...x, { ...VIDE, debut: x.at(-1)?.fin ?? "" }])}
          className="rounded-lg border-2 border-dashed border-bleu px-4 py-2.5 font-semibold text-bleu hover:bg-bleu-clair">+ Ajouter une activité</button>
      )}
      <p className="text-xs text-slate-500">Heures de Côte d'Ivoire (GMT). Sans heure de fin, une activité dure jusqu'à la suivante. Les activités sont classées automatiquement par heure.</p>

      {erreurs.length > 0 && <ul role="alert" className="space-y-1 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{erreurs.map((e) => <li key={e}>{e}</li>)}</ul>}
      {!lectureSeule && <button disabled={enCours || erreurs.length > 0} className="rounded-lg bg-bleu px-6 py-2.5 font-bold text-white disabled:opacity-60">{enCours ? "Enregistrement…" : "Enregistrer le programme"}</button>}

      {apercu.length > 0 && (
        <section className="border-t border-slate-200 pt-5">
          <h2 className="mb-3 text-lg font-bold text-bleu-fonce">Aperçu : ce que verront les visiteurs</h2>
          <SuiviProgramme activites={apercu} jour={jourTexte} />
        </section>
      )}
    </form>
  );
}
