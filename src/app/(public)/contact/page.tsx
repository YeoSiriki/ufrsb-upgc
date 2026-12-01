import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FormContact } from "@/components/public/Formulaires";
import { ReseauxSociaux } from "@/components/ReseauxSociaux";
import { getParametresPublics } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Contacter l'équipe de la plateforme VIH/SIDA de l'UFR des Sciences Biologiques de l'UPGC." };
export const revalidate = 300;

export default async function Page() {
  const p = await getParametresPublics();
  return (
    <>
      <Hero titre="Nous contacter" sousTitre="Une question sur la plateforme, une proposition de partenariat, une ressource à partager ?" couleur="bleu" />
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <FormContact />
        <aside className="space-y-4">
          <div className="rounded-2xl bg-bleu-clair p-5">
            <h2 className="font-bold text-bleu-fonce">Coordonnées officielles</h2>
            <p className="mt-2">{p.contact_adresse || "UFR des Sciences Biologiques, Université Peleforo GON COULIBALY, BP 1328 Korhogo"}</p>
            {p.contact_telephone && <p>Tél. : {p.contact_telephone}</p>}
            {p.contact_email && <p>Courriel : {p.contact_email}</p>}
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <h2 className="font-bold text-bleu-fonce">Suivre l&apos;université</h2>
            <ReseauxSociaux avecNoms className="mt-3" />
          </div>
          <div className="rounded-2xl bg-rouge text-white p-5">
            <h2 className="font-bold">Urgence médicale ou exposition au VIH ?</h2>
            <p className="mt-1">Ce formulaire n'est pas adapté. Rendez-vous immédiatement dans une structure de santé ou aux urgences, au plus tard dans les 72 heures après une exposition.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
