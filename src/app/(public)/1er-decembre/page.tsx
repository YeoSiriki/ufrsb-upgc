import type { Metadata } from "next";
import Link from "next/link";
import { BoutonProgramme } from "@/components/BoutonProgramme";
import { Galerie } from "@/components/Galerie";
import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { Partage } from "@/components/Partage";
import { SuiviProgramme } from "@/components/SuiviProgramme";
import { AppelDoyen } from "@/components/ThemeJournee";
import { JOURNEE_MONDIALE } from "@/content/accueil";
import { getArticles, getEvenements, getPage } from "@/lib/data";
import { lirePhoto } from "@/lib/photos";
import { lireDeroule } from "@/lib/programme";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: `${JOURNEE_MONDIALE.edition} Journée mondiale de lutte contre le sida, 1er décembre 2026`, description: `Thème de l'année : « ${JOURNEE_MONDIALE.theme} ». Cérémonie de montée des couleurs, objectifs, activités et messages de sensibilisation de l'UFR des Sciences Biologiques de l'UPGC.` };
export const revalidate = 60;

const MESSAGES = [
  "Faites-vous dépister : c'est simple, rapide et confidentiel.",
  "Le VIH ne se transmet pas en partageant un repas, une salle de cours ou une poignée de main.",
  "Indétectable = Intransmissible : le traitement protège.",
  "Préservatif à chaque rapport, dépistage régulier : je me protège et je protège l'autre.",
  "Non à la stigmatisation : solidarité avec les personnes vivant avec le VIH.",
];

export default async function Page() {
  const [page, evts, articles] = await Promise.all([getPage("journee-mondiale-2026"), getEvenements(), getArticles(6, "journee-internationale")]);
  const evts2026 = evts.filter((e) => e.dateDebut.getUTCFullYear() === 2026 && e.dateDebut.getUTCMonth() === 11);
  const ceremonie = evts2026.find((e) => e.slug.includes("montee-des-couleurs")) ?? evts2026[0];
  const deroule = ceremonie ? lireDeroule(ceremonie.deroule, ceremonie.dateDebut, ceremonie.dateFin) : [];
  const photos = articles.flatMap((a) => a.galerie).map(lirePhoto);
  // La cérémonie de l'UFR n'a pas forcément lieu le 1er décembre : sa date vient de l'événement
  const jourCeremonie = ceremonie?.dateDebut.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Abidjan" }).replace(/\b1 /, "1er ");
  return (
    <>
      <Hero titre={<><span className="block">1er décembre 2026</span><span className="block">{JOURNEE_MONDIALE.edition} Journée mondiale de lutte contre le sida</span></>} sousTitre={`Cérémonie de montée des couleurs de l'UFR des Sciences Biologiques${jourCeremonie ? ` le ${jourCeremonie}` : ""}, Université Peleforo GON COULIBALY, Korhogo.`} couleur="rouge">
        <p className="mt-6 inline-block rounded-2xl bg-white/15 px-5 py-3 ring-1 ring-white/30">
          <span className="block text-sm font-bold uppercase tracking-wider text-white/85">Thème de l&apos;année</span>
          <span className="block text-2xl font-extrabold leading-tight md:text-3xl">« {JOURNEE_MONDIALE.theme} »</span>
        </p>
      </Hero>
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          {ceremonie && (
            <section className="rounded-3xl border-2 border-rouge p-6 md:p-8">
              <h2 className="text-2xl font-extrabold text-rouge">{ceremonie.titre}</h2>
              <p className="mt-2 text-lg"><strong>{formatDate(ceremonie.dateDebut, true)}</strong> · {ceremonie.lieu}</p>
              <p className="mt-3">{ceremonie.description}</p>
              {ceremonie.programme && <div className="mt-5"><h3 className="text-xl font-bold text-bleu-fonce mb-2">Programme de la cérémonie</h3><Markdown>{ceremonie.programme}</Markdown></div>}
              {deroule.length > 0 && <div className="mt-5"><SuiviProgramme activites={deroule} jour={formatDate(ceremonie.dateDebut)} /></div>}
              <BoutonProgramme evenement={ceremonie} className="mt-6 bg-rouge text-white hover:bg-rouge-fonce" />
            </section>
          )}
          {page && <section className="mt-10"><Markdown>{page.contenu}</Markdown></section>}
          <AppelDoyen className="mt-10" />
          {evts2026.length > 1 && (
            <section className="mt-10">
              <h2 className="text-2xl font-extrabold text-bleu-fonce">Les activités prévues</h2>
              <ul className="mt-4 space-y-3">{evts2026.filter((e) => e.id !== ceremonie?.id).map((e) => <li key={e.id}><Link href={`/evenements/${e.slug}`} className="block rounded-xl border border-slate-200 p-4 hover:border-bleu"><strong>{e.titre}</strong><span className="block text-sm text-slate-600">{formatDate(e.dateDebut, true)} · {e.lieu}</span></Link></li>)}</ul>
            </section>
          )}
          <section className="mt-10">
            <h2 className="text-2xl font-extrabold text-bleu-fonce">Photographies et vidéos de la cérémonie</h2>
            {photos.length > 0 ? (
              <div className="mt-4"><Galerie photos={photos} titre={`Cérémonie de montée des couleurs${jourCeremonie ? ` du ${jourCeremonie}` : ""}`} /></div>
            ) : <p className="mt-3 text-slate-600">Les photographies et vidéos seront publiées après la cérémonie.</p>}
            {articles.length > 0 && <ul className="mt-4 space-y-2">{articles.map((a) => <li key={a.id}><Link className="text-bleu underline" href={`/actualites/${a.slug}`}>{a.titre}</Link></li>)}</ul>}
            <p className="mt-4"><Link href="/realisations" className="font-bold text-bleu underline">Revoir les cérémonies et réalisations de l'UFR →</Link></p>
          </section>
          <div className="mt-10"><Partage titre={`${JOURNEE_MONDIALE.edition} Journée mondiale de lutte contre le sida : « ${JOURNEE_MONDIALE.theme} » (UPGC)`} /></div>
        </div>
        <aside>
          <div className="rounded-3xl bg-bleu-fonce text-white p-6">
            <h2 className="text-xl font-extrabold">Messages de sensibilisation</h2>
            <ul className="mt-4 space-y-3">{MESSAGES.map((m) => <li key={m} className="rounded-xl bg-white/10 p-3">{m}</li>)}</ul>
          </div>
          <div className="mt-6 rounded-3xl bg-vert-clair p-6">
            <h2 className="text-xl font-extrabold text-vert-fonce">Et après la journée ?</h2>
            <p className="mt-2">Continuez à vous informer et faites-vous dépister.</p>
            <div className="mt-4 flex flex-col gap-2">
              <Link href="/centres" className="rounded-full bg-rouge text-white px-4 py-2.5 font-bold text-center">Trouver un centre</Link>
              <Link href="/quiz" className="rounded-full bg-white px-4 py-2.5 font-bold text-center text-vert-fonce">Faire le quiz</Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
