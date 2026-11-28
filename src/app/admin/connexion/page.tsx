"use client";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";

export default function Connexion() {
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  // Bouton inactif tant que la page n'est pas prête : sur une connexion lente, un envoi trop tôt rechargerait la page sans connecter
  const [pret, setPret] = useState(false);
  useEffect(() => setPret(true), []);
  return (
    <div className="min-h-screen grid place-items-center px-4">
      <form method="post" className="w-full max-w-sm rounded-2xl bg-white p-8 shadow" onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setEnvoi(true); setErreur("");
        const r = await signIn("credentials", { email: f.get("email"), password: f.get("password"), redirect: false });
        setEnvoi(false);
        if (r?.ok) window.location.href = "/admin";
        else setErreur(r?.error && r.error !== "CredentialsSignin" ? r.error : "Identifiants incorrects.");
      }}>
        <div className="flex justify-center gap-3"><Image src="/images/logo-upgc.png" alt="UPGC" width={56} height={56} /><Image src="/images/logo-ufr-sb.png" alt="UFR SB" width={76} height={56} /></div>
        <h1 className="mt-4 text-center text-xl font-extrabold text-bleu-fonce">Espace d'administration</h1>
        <p className="text-center text-sm text-slate-600">Accès réservé aux responsables autorisés</p>
        <label className="mt-6 block text-sm font-semibold">Adresse électronique<input name="email" type="email" required autoComplete="username" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
        <label className="mt-4 block text-sm font-semibold">Mot de passe<input name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
        {erreur && <p role="alert" className="mt-3 text-sm font-semibold text-rouge">{erreur}</p>}
        <button disabled={envoi || !pret} className="mt-6 w-full rounded-full bg-bleu py-3 font-bold text-white disabled:opacity-60">{envoi ? "Connexion…" : "Se connecter"}</button>
      </form>
    </div>
  );
}
