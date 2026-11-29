"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_PLUS, NAV_PRINCIPALE, estActif, type LienNav } from "./nav";

// Menu des téléphones : bouton « hamburger » qui déroule la liste des rubriques sous l'en-tête.
export function MenuMobile() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = () => setOuvert(false);
    const clavier = (e: KeyboardEvent) => { if (e.key === "Escape") { fermer(); bouton.current?.focus(); } };
    // En passant au format tablette (rotation de l'écran), le menu horizontal reprend la main.
    const tablette = matchMedia("(min-width: 768px)");
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", clavier);
    tablette.addEventListener("change", fermer);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", clavier);
      tablette.removeEventListener("change", fermer);
    };
  }, [ouvert]);

  const lien = (n: LienNav) => (
    <li key={n.href}>
      <Link href={n.href} onClick={() => setOuvert(false)} aria-current={estActif(chemin, n) ? "page" : undefined}
        className={`block rounded-lg border-s-4 px-3 py-2.5 ${estActif(chemin, n) ? "border-rouge bg-rouge-clair font-semibold text-rouge" : "border-transparent hover:bg-slate-50"}`}>{n.label}</Link>
    </li>
  );

  return (
    <div className="md:hidden">
      <button ref={bouton} type="button" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-controls="menu-mobile"
        className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-bleu-fonce hover:bg-bleu-clair">
        <span className="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {ouvert ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {ouvert && (
        <div className="absolute inset-x-0 top-full h-[100dvh]">
          <div className="absolute inset-0 bg-encre/40" onClick={() => setOuvert(false)} aria-hidden="true" />
          <nav id="menu-mobile" aria-label="Navigation principale"
            className="relative max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-5 pt-2 shadow-xl">
            <ul className="text-[15px] font-medium">{NAV_PRINCIPALE.map(lien)}</ul>
            <p className="mt-3 border-t border-slate-100 px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wider text-slate-500">Plus</p>
            <ul className="text-[15px] font-medium">{NAV_PLUS.map(lien)}</ul>
          </nav>
        </div>
      )}
    </div>
  );
}
