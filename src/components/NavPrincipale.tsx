"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_PLUS, NAV_PRINCIPALE, estActif } from "./nav";

// Onglets des tablettes et ordinateurs, sur une seule ligne ; l'onglet de la page en cours est souligné en rouge.
// « Centres de dépistage » n'y figure pas : le bouton rouge de l'en-tête y mène déjà.
export function NavPrincipale({ className }: { className: string }) {
  const chemin = usePathname();
  const onglet = (actif: boolean) => `block whitespace-nowrap border-b-2 px-2.5 py-2 ${actif ? "border-rouge font-semibold text-rouge" : "border-transparent hover:border-slate-300 hover:text-bleu-fonce"}`;
  const plusActif = NAV_PLUS.some((n) => estActif(chemin, n));
  return (
    <nav aria-label="Navigation principale" className={`justify-center ${className}`}>
      <ul className="flex flex-nowrap justify-center gap-x-1 text-[14px] font-medium">
        {NAV_PRINCIPALE.filter((n) => n.href !== "/centres").map((n) => (
          <li key={n.href}><Link href={n.href} aria-current={estActif(chemin, n) ? "page" : undefined} className={onglet(estActif(chemin, n))}>{n.court ?? n.label}</Link></li>
        ))}
        <li className="group relative">
          <button type="button" aria-haspopup="true" className={onglet(plusActif)}>Plus ▾</button>
          <ul className="absolute end-0 top-full hidden w-64 rounded-lg border border-slate-200 bg-white py-2 shadow-lg group-focus-within:block group-hover:block">
            {NAV_PLUS.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={estActif(chemin, n) ? "page" : undefined}
                  className={`block px-4 py-2 ${estActif(chemin, n) ? "bg-rouge-clair font-semibold text-rouge" : "hover:bg-bleu-clair"}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
}
