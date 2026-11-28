"use client";
import { signOut } from "next-auth/react";
export function Deconnexion() {
  return <button onClick={() => signOut({ callbackUrl: "/admin/connexion" })} className="w-full rounded-lg border border-white/30 px-3 py-2 text-sm hover:bg-white/10">Se déconnecter</button>;
}
