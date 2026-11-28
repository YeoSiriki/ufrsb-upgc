"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import type { CentrePublic } from "@/lib/data";
import { DISTRICTS, TYPES_STRUCTURE, distanceKm } from "@/lib/geo";
import { formatDate } from "@/lib/utils";

const Carte = dynamic(() => import("./CarteCentres"), { ssr: false, loading: () => <div className="h-full grid place-items-center bg-slate-100 rounded-2xl text-slate-500">Chargement de la carte…</div> });

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function AnnuaireCentres({ centres }: { centres: CentrePublic[] }) {
  const [q, setQ] = useState("");
  const [ville, setVille] = useState("");
  const [district, setDistrict] = useState("");
  const [region, setRegion] = useState("");
  const [departement, setDepartement] = useState("");
  const [type, setType] = useState("");
  const [service, setService] = useState("");
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [rayon, setRayon] = useState(50);
  const [geoEtat, setGeoEtat] = useState<"" | "attente" | "refus" | "ok" | "consentement">("");
  const [selection, setSelection] = useState<string | null>(null);
  const [vue, setVue] = useState<"liste" | "carte">("liste");

  const regions = useMemo(() => (district ? DISTRICTS.find((d) => d.nom === district)?.regions ?? [] : DISTRICTS.flatMap((d) => d.regions)).sort((a, b) => a.localeCompare(b, "fr")), [district]);
  const departements = useMemo(() => [...new Set(centres.filter((c) => (!region || c.region === region) && (!district || c.district === district)).map((c) => c.departement))].sort((a, b) => a.localeCompare(b, "fr")), [centres, region, district]);
  const services = useMemo(() => [...new Set(centres.flatMap((c) => c.services))].sort(), [centres]);

  const resultats = useMemo(() => {
    const r = centres.filter((c) =>
      (!q || norm(c.nom).includes(norm(q))) &&
      (!ville || norm(c.ville).includes(norm(ville))) &&
      (!district || c.district === district) &&
      (!region || c.region === region) &&
      (!departement || c.departement === departement) &&
      (!type || c.type === type) &&
      (!service || c.services.includes(service)));
    let avecDist = r.map((c) => ({ ...c, distance: position ? distanceKm(position, [c.latitude, c.longitude]) : null }));
    if (position) avecDist = avecDist.filter((c) => c.distance! <= rayon).sort((a, b) => a.distance! - b.distance!);
    return avecDist;
  }, [centres, q, ville, district, region, departement, type, service, position, rayon]);

  const onSelect = useCallback((id: string) => {
    setSelection(id);
    document.getElementById(`centre-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const localiser = () => {
    if (!navigator.geolocation) { setGeoEtat("refus"); return; }
    setGeoEtat("attente");
    navigator.geolocation.getCurrentPosition(
      (p) => { setPosition([p.coords.latitude, p.coords.longitude]); setGeoEtat("ok"); },
      () => setGeoEtat("refus"),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }
    );
  };

  const reinit = () => { setQ(""); setVille(""); setDistrict(""); setRegion(""); setDepartement(""); setType(""); setService(""); setPosition(null); setGeoEtat(""); setSelection(null); };
  const champ = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base bg-white";

  return (
    <div>
      <form role="search" aria-label="Rechercher un centre" onSubmit={(e) => e.preventDefault()} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 md:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm font-semibold">Nom du centre<input className={champ} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex. CHR, centre de santé…" /></label>
          <label className="block text-sm font-semibold">Ville ou commune<input className={champ} value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Ex. Korhogo" /></label>
          <label className="block text-sm font-semibold">District
            <select className={champ} value={district} onChange={(e) => { setDistrict(e.target.value); setRegion(""); setDepartement(""); }}>
              <option value="">Tous les districts</option>
              <optgroup label="Districts autonomes">{DISTRICTS.filter((d) => d.autonome).map((d) => <option key={d.nom}>{d.nom}</option>)}</optgroup>
              <optgroup label="Districts">{DISTRICTS.filter((d) => !d.autonome).map((d) => <option key={d.nom}>{d.nom}</option>)}</optgroup>
            </select>
          </label>
          <label className="block text-sm font-semibold">Région
            <select className={champ} value={region} onChange={(e) => { setRegion(e.target.value); setDepartement(""); }}>
              <option value="">Toutes les régions</option>{regions.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Département
            <select className={champ} value={departement} onChange={(e) => setDepartement(e.target.value)}>
              <option value="">Tous les départements</option>{departements.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Type de structure
            <select className={champ} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Tous les types</option>{TYPES_STRUCTURE.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Service proposé
            <select className={champ} value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Tous les services</option>{services.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <div className="flex items-end"><button type="button" onClick={reinit} className="w-full rounded-lg border-2 border-slate-300 bg-white px-3 py-2.5 font-semibold">Réinitialiser</button></div>
        </div>

        <div className="mt-4 rounded-xl bg-white border border-slate-200 p-4">
          <p className="font-semibold">Recherche par proximité</p>
          {geoEtat === "" && <button type="button" onClick={() => setGeoEtat("consentement")} className="mt-2 rounded-full bg-bleu text-white px-4 py-2 font-semibold">Trouver les centres proches de moi</button>}
          {geoEtat === "consentement" && (
            <div className="mt-2 text-[15px]">
              <p>Pour trouver les centres proches, votre navigateur va vous demander l'autorisation d'utiliser votre position. <strong>Votre position reste sur votre appareil</strong> : elle n'est ni envoyée à nos serveurs, ni enregistrée.</p>
              <div className="mt-3 flex gap-2"><button type="button" onClick={localiser} className="rounded-full bg-bleu text-white px-4 py-2 font-semibold">J'accepte, me localiser</button><button type="button" onClick={() => setGeoEtat("")} className="rounded-full border-2 border-slate-300 px-4 py-2 font-semibold">Annuler</button></div>
            </div>
          )}
          {geoEtat === "attente" && <p className="mt-2" role="status">Localisation en cours…</p>}
          {geoEtat === "refus" && <p className="mt-2 text-rouge" role="status">Position indisponible ou refusée. Vous pouvez rechercher par ville, région ou district. <button type="button" className="underline" onClick={() => setGeoEtat("")}>Réessayer</button></p>}
          {geoEtat === "ok" && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="text-[15px]">Rayon : <select className="rounded-lg border border-slate-300 px-2 py-1.5" value={rayon} onChange={(e) => setRayon(+e.target.value)}>{[10, 25, 50, 100, 200, 1000].map((r) => <option key={r} value={r}>{r === 1000 ? "Tout le pays" : `${r} km`}</option>)}</select></label>
              <button type="button" onClick={() => { setPosition(null); setGeoEtat(""); }} className="underline text-[15px]">Ne plus utiliser ma position</button>
            </div>
          )}
        </div>
      </form>

      <div className="mt-6 flex items-center justify-between gap-3 flex-wrap">
        <p className="font-semibold" aria-live="polite">{`${resultats.length} structure${resultats.length > 1 ? "s" : ""} trouvée${resultats.length > 1 ? "s" : ""}`}</p>
        <div className="lg:hidden inline-flex rounded-full border border-slate-300 p-1" role="tablist">
          {(["liste", "carte"] as const).map((v) => <button key={v} role="tab" aria-selected={vue === v} onClick={() => setVue(v)} className={`rounded-full px-4 py-1.5 font-semibold ${vue === v ? "bg-bleu text-white" : ""}`}>{v === "liste" ? "Liste" : "Carte"}</button>)}
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <ul className={`space-y-4 lg:max-h-[75vh] lg:overflow-y-auto lg:pr-2 ${vue === "carte" ? "hidden lg:block" : ""}`}>
          {resultats.map((c) => <FicheCentre key={c.id} c={c} active={selection === c.id} onVoir={() => { setSelection(c.id); setVue("carte"); document.getElementById("carte")?.scrollIntoView({ behavior: "smooth" }); }} />)}
          {resultats.length === 0 && (
            <li className="rounded-xl border border-dashed border-slate-300 p-6 text-slate-700">
              {centres.length === 0 ? "Aucune structure vérifiée n'est encore publiée. L'annuaire est en cours de constitution à partir des données officielles." : "Aucune structure ne correspond à ces critères. Élargissez votre recherche."}
              <p className="mt-2 text-sm">Vous connaissez une structure qui propose le dépistage ? <Link href="/signaler?type=autre" className="underline text-bleu">Signalez-la-nous</Link> pour vérification.</p>
            </li>
          )}
        </ul>
        <div id="carte" className={`h-[70vh] lg:h-[75vh] lg:sticky lg:top-24 ${vue === "liste" ? "hidden lg:block" : ""}`}>
          <Carte centres={resultats} selection={selection} onSelect={onSelect} position={position} />
        </div>
      </div>
    </div>
  );
}

function FicheCentre({ c, active, onVoir }: { c: CentrePublic & { distance: number | null }; active: boolean; onVoir: () => void }) {
  const itineraire = `https://www.openstreetmap.org/directions?route=%3B${c.latitude}%2C${c.longitude}#map=14/${c.latitude}/${c.longitude}`;
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${c.latitude},${c.longitude}`;
  return (
    <li id={`centre-${c.id}`} className={`rounded-2xl border-2 p-5 scroll-mt-28 bg-white ${active ? "border-rouge shadow-md" : "border-slate-200"}`}>
      <div className="flex justify-between gap-3">
        <h3 className="font-extrabold text-lg text-bleu-fonce"><Link href={`/centres/${c.slug}`} className="hover:underline">{c.nom}</Link></h3>
        {c.distance !== null && <span className="shrink-0 rounded-full bg-bleu-clair text-bleu px-2.5 py-0.5 text-sm font-bold h-fit">{`${c.distance < 10 ? c.distance.toFixed(1) : Math.round(c.distance)} km`}</span>}
      </div>
      <p className="text-sm text-slate-600">{c.type}</p>
      <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[15px]">
        <dt className="text-slate-500">Adresse</dt><dd>{c.adresse}, {c.ville}</dd>
        <dt className="text-slate-500">Localisation</dt><dd>Dép. {c.departement} · Région {c.region} · {c.district}</dd>
        {c.horaires && <><dt className="text-slate-500">Horaires</dt><dd>{c.horaires}</dd></>}
        {c.telephone && <><dt className="text-slate-500">Téléphone</dt><dd>{c.telephone}</dd></>}
        {c.email && <><dt className="text-slate-500">Courriel</dt><dd className="break-all">{c.email}</dd></>}
        {c.coutInfo && <><dt className="text-slate-500">Coût</dt><dd>{c.coutInfo}</dd></>}
        <dt className="text-slate-500">GPS</dt><dd>{c.latitude.toFixed(5)}, {c.longitude.toFixed(5)}</dd>
      </dl>
      {c.services.length > 0 && <ul className="mt-3 flex flex-wrap gap-1.5">{c.services.map((s) => <li key={s} className="rounded-full bg-vert-clair text-vert-fonce px-2.5 py-0.5 text-xs font-semibold">{s}</li>)}</ul>}
      <p className="mt-3 text-xs text-slate-500">{`Informations vérifiées le ${formatDate(c.dateVerification)}.`}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onVoir} className="rounded-full bg-bleu text-white px-4 py-2 text-sm font-bold">Voir sur la carte</button>
        <a href={gmaps} target="_blank" rel="noopener noreferrer" className="rounded-full bg-vert text-white px-4 py-2 text-sm font-bold">Obtenir l'itinéraire</a>
        <a href={itineraire} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-vert text-vert-fonce px-3 py-1.5 text-sm font-bold">Itinéraire OSM</a>
        {c.telephone && <a href={`tel:${c.telephone.replace(/[^+\d]/g, "")}`} className="rounded-full bg-rouge text-white px-4 py-2 text-sm font-bold">Appeler</a>}
        <Link href={`/signaler?centre=${c.slug}`} className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700">Signaler une erreur</Link>
      </div>
    </li>
  );
}
