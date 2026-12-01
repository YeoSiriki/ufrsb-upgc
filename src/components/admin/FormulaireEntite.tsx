"use client";
import { startTransition, useActionState } from "react";
import type { Champ } from "@/lib/admin/entites";
import type { EtatFormulaire } from "@/lib/admin/actions";
import { ChampFichier } from "./ChampFichier";
import { ChampPhotos } from "./ChampPhotos";

type Props = {
  champs: (Champ & { optionsResolues?: [string, string][] })[];
  valeurs: Record<string, unknown>;
  action: (e: EtatFormulaire, f: FormData) => Promise<EtatFormulaire>;
  lectureSeule: boolean;
  peutValider: boolean;
  cree?: boolean;
};

const inp = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 bg-white disabled:bg-slate-100";

function valDate(v: unknown) {
  if (!v) return "";
  const d = new Date(v as string);
  return isNaN(+d) ? "" : d.toISOString().slice(0, 16);
}

export function FormulaireEntite({ champs, valeurs, action, lectureSeule, peutValider, cree }: Props) {
  const [etat, agir, enCours] = useActionState(action, undefined);
  return (
    <form method="post" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => agir(fd)); }} className="space-y-5">
      {cree && !etat && <p className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">Élément créé.</p>}
      {etat?.ok && <p role="status" className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">{etat.ok}</p>}
      {etat?.erreur && <p role="alert" className="rounded-lg bg-rouge-clair p-3 text-sm font-semibold text-rouge">{etat.erreur}</p>}
      {champs.map((c) => {
        const v = valeurs[c.nom];
        const dis = lectureSeule || (c.scientifique && !peutValider);
        const aide = c.aide && <span className="block text-xs font-normal text-slate-500 mt-1">{c.aide}</span>;
        if (c.type === "checkbox")
          return <label key={c.nom} className="flex gap-2 items-start text-sm font-semibold"><input type="checkbox" name={c.nom} defaultChecked={!!v} disabled={dis} className="mt-0.5 h-5 w-5" /><span>{c.label}{aide}</span></label>;
        if (c.type === "image" || c.type === "fichier")
          return <div key={c.nom} className="text-sm font-semibold">{c.label}{c.requis && " *"}{aide}<ChampFichier nom={c.nom} valeur={(v as string) ?? null} desactive={!!dis} image={c.type === "image"} /></div>;
        if (c.type === "photos")
          return <div key={c.nom} className="text-sm font-semibold">{c.label}{aide}<ChampPhotos nom={c.nom} valeur={(v as string[]) ?? []} desactive={!!dis} /></div>;
        return (
          <label key={c.nom} className="block text-sm font-semibold">
            {c.label}{c.requis && " *"}
            {c.type === "select" ? (
              <select name={c.nom} defaultValue={(v as string) ?? ""} required={c.requis} disabled={dis} className={inp}>
                {!c.requis && <option value="">Aucune</option>}
                {(c.optionsResolues ?? []).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            ) : c.type === "textarea" || c.type === "markdown" || c.type === "liste" ? (
              <textarea name={c.nom} defaultValue={c.type === "liste" ? ((v as string[]) ?? []).join("\n") : ((v as string) ?? "")} required={c.requis} disabled={dis} rows={c.type === "markdown" ? 16 : 5} className={`${inp} ${c.type === "markdown" ? "font-mono text-[13px]" : ""}`} />
            ) : (
              <input name={c.nom} type={c.type === "datetime" ? "datetime-local" : c.type === "number" ? "number" : "text"} defaultValue={c.type === "datetime" ? valDate(v) : ((v as string) ?? "")} required={c.requis} disabled={dis} className={inp} />
            )}
            {c.type === "markdown" && <span className="block text-xs font-normal text-slate-500 mt-1">Mise en forme Markdown : **gras**, *italique*, ### Intertitre, - liste, [lien](https://…). Le HTML n'est pas interprété.</span>}
            {c.type === "datetime" && <span className="block text-xs font-normal text-slate-500 mt-1">Heure de Côte d'Ivoire (GMT).</span>}
            {aide}
          </label>
        );
      })}
      {!lectureSeule && <button disabled={enCours} className="rounded-lg bg-bleu px-6 py-2.5 font-bold text-white disabled:opacity-60">{enCours ? "Enregistrement…" : "Enregistrer"}</button>}
    </form>
  );
}
