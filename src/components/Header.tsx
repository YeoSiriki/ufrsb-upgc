import Image from "next/image";
import Link from "next/link";
import { MenuMobile } from "./MenuMobile";
import { NavPrincipale } from "./NavPrincipale";
import { BarreLangues } from "./Traduction";

export function Header() {
  return (
    <>
      <BarreLangues />
      <header className="sticky top-0 z-[1600] bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="h-1 bg-gradient-to-r from-rouge via-bleu to-vert" />
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-3 py-2">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Accueil de la plateforme VIH/SIDA de l'UPGC">
            <Image src="/images/logo-upgc.png" alt="Logo de l'Université Peleforo GON COULIBALY" width={52} height={52} priority className="h-12 w-12 object-contain" />
            <Image src="/images/logo-ufr-sb.png" alt="Logo de l'UFR des Sciences Biologiques" width={70} height={52} priority className="h-12 w-auto object-contain hidden sm:block" />
            <span className="leading-tight hidden md:block">
              <span className="block font-titre font-extrabold text-bleu-fonce text-[15px]">Stop VIH/SIDA</span>
              <span className="block text-xs text-slate-600">UFR des Sciences Biologiques · UPGC</span>
            </span>
          </Link>
          <NavPrincipale className="hidden xl:flex flex-1" />
          <div className="ml-auto flex items-center gap-2">
            <Link href="/centres" className="inline-flex items-center gap-2 rounded-full bg-rouge px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-rouge-fonce">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
              <span className="hidden sm:inline">Trouver un centre de dépistage</span><span className="sm:hidden">Trouver un centre</span>
            </Link>
            <MenuMobile />
          </div>
        </div>
        {/* Tablettes et petits ordinateurs : les mêmes onglets, sur une seconde ligne */}
        <NavPrincipale className="hidden md:flex xl:hidden border-t border-slate-100 px-4" />
      </header>
    </>
  );
}

