import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { VraiFaux } from "@/components/public/VraiFaux";
import { MYTHES } from "@/content/mythes";
import { Sources } from "@/components/Sources";
import { S } from "@/content/sources";
import { Partage } from "@/components/Partage";

export const metadata: Metadata = { title: "Mythes et réalités", description: "Vrai ou faux : déconstruisons les idées reçues sur le VIH/SIDA." };

export default function Page() {
  return (
    <>
      <Hero titre="Mythes et réalités" sousTitre="Les fausses informations nourrissent la peur et la discrimination. Testez vos idées reçues." couleur="rouge" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <VraiFaux mythes={MYTHES} />
        <div className="mt-10"><Partage titre="Vrai ou faux sur le VIH/SIDA — testez vos connaissances" /></div>
        <Sources sources={[S.omsVih, S.onusida]} miseAJour="27 novembre 2026" />
      </div>
    </>
  );
}
