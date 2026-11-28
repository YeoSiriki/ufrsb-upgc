"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { NAV_PLUS, NAV_PRINCIPALE } from "./nav";

// Menu horizontal des téléphones : tous les liens sur une ligne, que l'on fait défiler du doigt.
export function MenuMobile() {
  const chemin = usePathname();
  const liste = useRef<HTMLUListElement>(null);
  useEffect(() => {
    liste.current?.querySelector("[aria-current=page]")?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [chemin]);
  return (
    <nav aria-label="Navigation principale" className="md:hidden relative border-t border-slate-100">
      <ul ref={liste} className="flex gap-1 overflow-x-auto px-4 py-1.5 text-sm font-medium whitespace-nowrap [scrollbar-width:none]">
        {[...NAV_PRINCIPALE, ...NAV_PLUS].filter((n) => n.href !== "/centres").map((n) => (
          <li key={n.href} className="shrink-0">
            <Link href={n.href} aria-current={chemin === n.href ? "page" : undefined} className={`block rounded-full px-3 py-1.5 ${chemin === n.href ? "bg-bleu-clair text-bleu-fonce font-semibold" : "hover:bg-slate-50"}`}>{n.label}</Link>
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-y-0 end-0 w-8 bg-gradient-to-l from-white rtl:bg-gradient-to-r" aria-hidden="true" />
    </nav>
  );
}
