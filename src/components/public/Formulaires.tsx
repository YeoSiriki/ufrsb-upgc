"use client";
import { useState } from "react";

const champ = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base bg-white";

async function envoyer(url: string, data: unknown) {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    return r.ok ? { ok: true } : { ok: false, erreur: j.erreur || "Une erreur est survenue." };
  } catch {
    return { ok: false, erreur: "Envoi impossible pour le moment (connexion indisponible)." };
  }
}

export function FormContact() {
  const [etat, setEtat] = useState<{ ok?: boolean; erreur?: string; envoi?: boolean }>({});
  if (etat.ok) return <p role="status" className="rounded-xl bg-vert-clair p-5 font-semibold text-vert-fonce">Merci, votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.</p>;
  return (
    <form method="post" className="space-y-4" onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      setEtat({ envoi: true });
      setEtat(await envoyer("/api/contact", { nom: f.get("nom"), email: f.get("email"), sujet: f.get("sujet"), message: f.get("message"), site: f.get("site") || undefined, consentement: f.get("consentement") === "on" }));
    }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">Nom <span aria-hidden="true">*</span><input name="nom" required minLength={2} maxLength={100} className={champ} autoComplete="name" /></label>
        <label className="block font-semibold">Adresse électronique <span aria-hidden="true">*</span><input name="email" type="email" required maxLength={200} className={champ} autoComplete="email" /></label>
      </div>
      <label className="block font-semibold">Sujet <span aria-hidden="true">*</span><input name="sujet" required minLength={2} maxLength={150} className={champ} /></label>
      <label className="block font-semibold">Message <span aria-hidden="true">*</span><textarea name="message" required minLength={10} maxLength={4000} rows={6} className={champ} /></label>
      <input name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p className="rounded-lg bg-amber-50 border border-amber-300 p-3 text-sm">Merci de <strong>ne pas indiquer d'information sur votre santé</strong> ou votre statut sérologique dans ce message. Pour une question médicale personnelle, adressez-vous à un professionnel de santé.</p>
      <label className="flex gap-2 items-start text-sm"><input type="checkbox" name="consentement" required className="mt-1 h-5 w-5" /> J'accepte que mes coordonnées soient utilisées uniquement pour répondre à ce message. Elles sont conservées 12 mois au maximum.</label>
      {etat.erreur && <p role="alert" className="text-rouge font-semibold">{etat.erreur}</p>}
      <button disabled={etat.envoi} className="rounded-full bg-bleu text-white px-6 py-3 font-bold disabled:opacity-60">{etat.envoi ? "Envoi…" : "Envoyer le message"}</button>
    </form>
  );
}

export function FormSignalement({ types, centre, typeInitial, centres }: { types: Record<string, string>; centre?: string; typeInitial?: string; centres: { slug: string; nom: string }[] }) {
  const [etat, setEtat] = useState<{ ok?: boolean; erreur?: string; envoi?: boolean }>({});
  if (etat.ok) return <p role="status" className="rounded-xl bg-vert-clair p-5 font-semibold text-vert-fonce">Merci ! Votre signalement a été transmis à l'équipe. Il sera vérifié avant toute modification.</p>;
  return (
    <form method="post" className="space-y-4" onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      setEtat({ envoi: true });
      setEtat(await envoyer("/api/signalement", { type: f.get("type"), centre: f.get("centre") || "", pageUrl: f.get("pageUrl") || "", description: f.get("description"), contact: f.get("contact") || "", site: f.get("site") || undefined }));
    }}>
      <label className="block font-semibold">Type de signalement <span aria-hidden="true">*</span>
        <select name="type" defaultValue={typeInitial && types[typeInitial] ? typeInitial : centre ? "adresse" : "info-medicale"} className={champ}>{Object.entries(types).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </label>
      <label className="block font-semibold">Centre concerné (le cas échéant)
        <select name="centre" defaultValue={centre || ""} className={champ}><option value="">— Aucun —</option>{centres.map((c) => <option key={c.slug} value={c.slug}>{c.nom}</option>)}</select>
      </label>
      <label className="block font-semibold">Page ou lien concerné<input name="pageUrl" maxLength={500} className={champ} placeholder="Ex. adresse de la page ou du lien inaccessible" /></label>
      <label className="block font-semibold">Description <span aria-hidden="true">*</span><textarea name="description" required minLength={5} maxLength={3000} rows={5} className={champ} placeholder="Décrivez l'information incorrecte et, si possible, la bonne information." /></label>
      <label className="block font-semibold">Contact (facultatif)<input name="contact" maxLength={200} className={champ} placeholder="Courriel ou téléphone, si vous souhaitez être recontacté" /></label>
      <input name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p className="text-sm text-slate-600">N'indiquez aucune information sur votre santé. Les signalements sont examinés par l'équipe d'administration avant toute modification.</p>
      {etat.erreur && <p role="alert" className="text-rouge font-semibold">{etat.erreur}</p>}
      <button disabled={etat.envoi} className="rounded-full bg-rouge text-white px-6 py-3 font-bold disabled:opacity-60">{etat.envoi ? "Envoi…" : "Envoyer le signalement"}</button>
    </form>
  );
}
