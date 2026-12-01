import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PARTENAIRES } from "@/content/accueil";
import { getParametresPublics } from "@/lib/data";

export const metadata: Metadata = { title: "À propos", description: "L'Université Peleforo GON COULIBALY, l'UFR des Sciences Biologiques et les objectifs de la plateforme VIH/SIDA." };
export const revalidate = 300;

export default async function Page() {
  const p = await getParametresPublics();
  return (
    <>
      <Hero titre="À propos de la plateforme" sousTitre="Une initiative de l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY." couleur="bleu" />
      <div className="mx-auto max-w-5xl px-4 py-10 space-y-12">
        <section className="grid gap-6 md:grid-cols-[160px_minmax(0,1fr)] items-start">
          <Image src="/images/logo-upgc.png" alt="Logo de l'UPGC" width={150} height={150} className="mx-auto" />
          <div>
            <h2 className="text-2xl font-extrabold text-bleu-fonce">L'Université Peleforo GON COULIBALY</h2>
            <p className="mt-3">Établissement public d'enseignement supérieur situé à <strong>Korhogo</strong>, dans le nord de la Côte d'Ivoire, l'Université Peleforo GON COULIBALY (UPGC) forme et accompagne des milliers d'étudiants et contribue à la recherche et au développement de sa région. Elle porte institutionnellement cette plateforme.</p>
          </div>
        </section>
        <section className="grid gap-6 md:grid-cols-[160px_minmax(0,1fr)] items-start">
          <Image src="/images/logo-ufr-sb.png" alt="Logo de l'UFR des Sciences Biologiques" width={160} height={118} className="mx-auto" />
          <div>
            <h2 className="text-2xl font-extrabold text-bleu-fonce">L'UFR des Sciences Biologiques</h2>
            <p className="mt-3">Dans le cadre de ses activités scientifiques, pédagogiques et de sensibilisation, l'UFR des Sciences Biologiques est à l'initiative de cette plateforme, lancée à l'occasion de la Journée mondiale de lutte contre le sida du 1er décembre 2026. Elle en assure la validation scientifique des contenus.</p>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold text-bleu-fonce">Les objectifs de la plateforme</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 list-disc pl-5">
            <li>Fournir des informations scientifiques et médicales fiables sur le VIH/SIDA.</li>
            <li>Expliquer les modes de transmission et les moyens de prévention.</li>
            <li>Lutter contre les préjugés, la stigmatisation et la discrimination.</li>
            <li>Informer sur le dépistage et orienter vers les structures sanitaires.</li>
            <li>Sensibiliser les jeunes, les étudiants et les populations vulnérables.</li>
            <li>Diffuser les actualités et les ressources pédagogiques.</li>
          </ul>
          <p className="mt-4 rounded-xl bg-slate-50 p-4 text-[15px]">La plateforme est un outil d'<strong>information et d'orientation</strong>. Elle n'est pas un système de diagnostic ou de suivi médical et ne collecte aucune donnée de santé. <Link href="/confidentialite" className="underline text-bleu">En savoir plus</Link>.</p>
        </section>
        {p.responsables_scientifiques && (
          <section>
            <h2 className="text-2xl font-extrabold text-bleu-fonce">Les responsables scientifiques</h2>
            <p className="mt-3 whitespace-pre-line">{p.responsables_scientifiques}</p>
          </section>
        )}
        <section>
          <h2 className="text-2xl font-extrabold text-bleu-fonce">Partenaires et références institutionnelles</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">{PARTENAIRES.map((x) => <li key={x.nom} className="rounded-xl border border-slate-200 p-4"><strong>{x.nom}</strong><span className="block text-sm text-slate-600">{x.role}</span></li>)}</ul>
        </section>
        <section className="rounded-2xl bg-bleu-clair p-6">
          <h2 className="text-2xl font-extrabold text-bleu-fonce">Coordonnées officielles</h2>
          <p className="mt-2">{p.contact_adresse || "UFR des Sciences Biologiques, Université Peleforo GON COULIBALY, BP 1328 Korhogo"}</p>
          {p.contact_telephone && <p>Tél. : {p.contact_telephone}</p>}
          {p.contact_email && <p>Courriel : {p.contact_email}</p>}
          <Link href="/contact" className="mt-4 inline-block rounded-full bg-bleu text-white px-5 py-2.5 font-bold">Formulaire de contact</Link>
        </section>
      </div>
    </>
  );
}
