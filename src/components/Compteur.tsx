"use client";
import { useEffect, useRef, useState } from "react";
import { langueActive } from "./Traduction";

const NOMBRE = /\d{1,3}(?:[   ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/;
const ESPACE = /[   ]/;

// Fait défiler de 0 à sa valeur le premier nombre d'un texte (« 41,0 millions », « 570 000 », « 77 % »)
// quand il apparaît à l'écran, en gardant le format français et le texte qui l'entoure.
export function Compteur({ valeur, duree = 2000 }: { valeur: string; duree?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [texte, setTexte] = useState(valeur);
  useEffect(() => {
    const m = valeur.match(NOMBRE);
    const el = ref.current;
    // Pas d'animation sur une page traduite : Google retraduirait le texte à chaque image.
    if (!m || m.index === undefined || !el || langueActive() !== "fr" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const separateur = m[0].match(ESPACE)?.[0] ?? "";
    const [entier, decimales = ""] = m[0].replace(new RegExp(ESPACE, "g"), "").split(",");
    const cible = Number(`${entier}.${decimales || 0}`);
    const avant = valeur.slice(0, m.index), apres = valeur.slice(m.index + m[0].length);
    const afficher = (n: number) => {
      const [e, d] = n.toFixed(decimales.length).split(".");
      return avant + (separateur ? e.replace(/\B(?=(\d{3})+(?!\d))/g, separateur) : e) + (d ? `,${d}` : "") + apres;
    };
    setTexte(afficher(0));
    let raf = 0;
    const obs = new IntersectionObserver(([entree]) => {
      if (!entree.isIntersecting) return;
      obs.disconnect();
      const debut = performance.now();
      const pas = (t: number) => {
        const p = Math.min((t - debut) / duree, 1);
        setTexte(p < 1 ? afficher(cible * (1 - (1 - p) ** 3)) : valeur);
        if (p < 1) raf = requestAnimationFrame(pas);
      };
      raf = requestAnimationFrame(pas);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [valeur, duree]);
  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{texte}</span>
      <span className="sr-only">{valeur}</span>
    </>
  );
}
