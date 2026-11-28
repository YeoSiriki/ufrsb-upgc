"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Mesure d'audience respectueuse de la vie privée : envoie uniquement le chemin de la page.
// Pas de cookie, pas d'adresse IP conservée, pas d'identifiant. Respecte « Do Not Track ».
export function MesureAudience() {
  const chemin = usePathname();
  useEffect(() => {
    if (!chemin || chemin.startsWith("/admin")) return;
    if (navigator.doNotTrack === "1") return;
    try { navigator.sendBeacon?.("/api/vues", JSON.stringify({ chemin })); } catch {}
  }, [chemin]);
  return null;
}
