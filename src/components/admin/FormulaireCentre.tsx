"use client";
import dynamic from "next/dynamic";
import { startTransition, useActionState, useState } from "react";
import { DISTRICTS, SERVICES, TYPES_STRUCTURE } from "@/lib/geo";
import type { EtatFormulaire } from "@/lib/admin/actions";

const ChoixPosition = dynamic(() => import("./ChoixPosition"), { ssr: false });
const inp = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 bg-white disabled:bg-slate-100";

type V = Partial<{ nom: string; type: string; district: string; region: string; departement: string; ville: string; adresse: string; telephone: string | null; email: string | null; latitude: number; longitude: number; horaires: string | null; services: string[]; coutInfo: string | null; sourceVerification: string | null; notesInternes: string | null }>;

export function FormulaireCentre({ v, action, lectureSeule, cree }: { v: V; action: (e: EtatFormulaire, f: FormData) => Promise<EtatFormulaire>; lectureSeule: boolean; cree?: boolean }) {
  const [etat, agir, enCours] = useActionState(action, undefined);
  const [district, setDistrict] = useState(v.district ?? "");
  const [lat, setLat] = useState<string>(v.latitude?.toString() ?? "");
  const [lng, setLng] = useState<string>(v.longitude?.toString() ?? "");
  const regions = DISTRICTS.find((d) => d.nom === district)?.regions ?? DISTRICTS.flatMap((d) => d.regions);
  const services = [...new Set([...SERVICES, ...(v.services ?? [])])];
  return (
    <form method="post" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => agir(fd)); }} className="space-y-5">
      {cree && !etat && <p className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">Centre créé avec le statut « À vérifier ». Il ne sera visible du public qu'après vérification et publication.</p>}
      {etat?.ok && <p role="status" className="rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">{etat.ok}</p>}
      {etat?.erreur && <p role="alert" className="rounded-lg bg-rouge-clair p-3 text-sm font-semibold text-rouge">{etat.erreur}</p>}
      <fieldset disabled={lectureSeule} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-semibold md:col-span-2">Nom de la structure *<input name="nom" required defaultValue={v.nom} className={inp} /></label>
          <label className="block text-sm font-semibold">Type de structure *
            <select name="type" required defaultValue={v.type ?? ""} className={inp}><option value="" disabled>Choisir…</option>{[...new Set([...TYPES_STRUCTURE, ...(v.type ? [v.type] : [])])].map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">District *
            <select name="district" required value={district} onChange={(e) => setDistrict(e.target.value)} className={inp}><option value="" disabled>Choisir…</option>{DISTRICTS.map((d) => <option key={d.nom}>{d.nom}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Région *
            <select name="region" required defaultValue={v.region ?? ""} key={district} className={inp}><option value="">Choisir…</option>{regions.map((r) => <option key={r}>{r}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Département *<input name="departement" required defaultValue={v.departement} className={inp} /></label>
          <label className="block text-sm font-semibold">Ville ou commune *<input name="ville" required defaultValue={v.ville} className={inp} /></label>
          <label className="block text-sm font-semibold">Adresse géographique *<input name="adresse" required defaultValue={v.adresse} className={inp} /></label>
          <label className="block text-sm font-semibold">Téléphone<input name="telephone" defaultValue={v.telephone ?? ""} className={inp} placeholder="+225 …" /></label>
          <label className="block text-sm font-semibold">Adresse électronique<input name="email" type="email" defaultValue={v.email ?? ""} className={inp} /></label>
          <label className="block text-sm font-semibold md:col-span-2">Horaires d'ouverture (uniquement s'ils sont confirmés)<input name="horaires" defaultValue={v.horaires ?? ""} className={inp} /></label>
          <label className="block text-sm font-semibold md:col-span-2">Gratuité / coût (uniquement si vérifié)<input name="coutInfo" defaultValue={v.coutInfo ?? ""} className={inp} /></label>
        </div>
        <div>
          <p className="text-sm font-semibold">Coordonnées GPS * <span className="font-normal text-slate-500">(saisissez-les ou cliquez sur la carte)</span></p>
          <div className="mt-1 grid gap-3 sm:grid-cols-2">
            <input name="latitude" required value={lat} onChange={(e) => setLat(e.target.value)} placeholder="Latitude (ex. 9.4580)" className={inp} inputMode="decimal" />
            <input name="longitude" required value={lng} onChange={(e) => setLng(e.target.value)} placeholder="Longitude (ex. -5.6296)" className={inp} inputMode="decimal" />
          </div>
          <div className="mt-3"><ChoixPosition lat={parseFloat(lat) || null} lng={parseFloat(lng) || null} onChange={(a, b) => { if (!lectureSeule) { setLat(String(a)); setLng(String(b)); } }} /></div>
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Services de dépistage et de prise en charge proposés</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <label key={s} className="flex gap-2 text-sm"><input type="checkbox" name="services" value={s} defaultChecked={v.services?.includes(s)} className="h-4 w-4 mt-0.5" />{s}</label>)}</div>
        </fieldset>
        <label className="block text-sm font-semibold">Source de vérification<input name="sourceVerification" defaultValue={v.sourceVerification ?? ""} className={inp} placeholder="Ex. Liste officielle PNLS 2026 ; appel au responsable le …" /></label>
        <label className="block text-sm font-semibold">Notes internes (non publiées)<textarea name="notesInternes" defaultValue={v.notesInternes ?? ""} rows={3} className={inp} /></label>
      </fieldset>
      {!lectureSeule && <button disabled={enCours} className="rounded-lg bg-bleu px-6 py-2.5 font-bold text-white disabled:opacity-60">{enCours ? "Enregistrement…" : "Enregistrer"}</button>}
    </form>
  );
}
