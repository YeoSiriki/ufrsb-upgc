import Image from "next/image";
import Link from "next/link";
import { BoutonProgramme } from "@/components/BoutonProgramme";
import { CarteRealisation } from "@/components/CarteRealisation";
import { Compteur } from "@/components/Compteur";
import { Ruban } from "@/components/Ruban";
import { getArticles, getCentresPublics, getEvenementDuJour, getRealisations, getRessources, getRubriques, getStatistiques } from "@/lib/data";
import { AppelDoyen, BandeauTheme } from "@/components/ThemeJournee";
import { CREDITS_SAVIEZ, JOURNEE_MONDIALE, PARTENAIRES, PREVENTION_CARTES, SAVIEZ_VOUS } from "@/content/accueil";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;

export default async function Accueil() {
  const [stats, articles, ressources, centres, evenement, realisations, rubriques] = await Promise.all([getStatistiques(), getArticles(3), getRessources(), getCentresPublics(), getEvenementDuJour(), getRealisations(undefined, 3), getRubriques()]);
  const statsCI = stats.filter((s) => s.perimetre === "Côte d'Ivoire");
  const statsMonde = stats.filter((s) => s.perimetre !== "Côte d'Ivoire");
  return (
    <>
      {/* Bannière */}
      <section className="relative overflow-hidden bg-bleu-fonce text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,16,46,.55),transparent_55%),radial-gradient(circle_at_10%_90%,rgba(46,139,87,.45),transparent_50%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-20 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold ring-1 ring-white/25">
              <span className="h-2 w-2 rounded-full bg-rouge" /> {JOURNEE_MONDIALE.edition} Journée mondiale de lutte contre le sida · 1er décembre 2026
            </p>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-[1.05] text-balance">Informés, dépistés, solidaires : ensemble contre le VIH</h1>
            <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-2xl">
              La plateforme de l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY pour comprendre le VIH/SIDA, se protéger, se faire dépister et lutter contre la stigmatisation en Côte d'Ivoire.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/centres" className="rounded-full bg-rouge px-6 py-3.5 text-lg font-bold shadow-lg hover:bg-rouge-fonce ring-2 ring-white/30">Trouver un centre de dépistage</Link>
              <Link href="/comprendre" className="rounded-full bg-white px-6 py-3.5 text-lg font-bold text-bleu-fonce hover:bg-blue-50">Comprendre le VIH/SIDA</Link>
              <BoutonProgramme evenement={evenement} className="border-2 border-white/70 text-white hover:bg-white/10" />
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl text-encre w-full max-w-sm">
              <div className="flex items-center justify-center gap-4">
                <Image src="/images/logo-upgc.png" alt="Logo de l'UPGC" width={110} height={110} className="h-24 w-24 object-contain" />
                <Ruban className="h-24 w-16" />
                <Image src="/images/logo-ufr-sb.png" alt="Logo de l'UFR des Sciences Biologiques" width={130} height={96} className="h-20 w-auto object-contain" />
              </div>
              <p className="mt-5 text-center font-titre font-extrabold text-xl text-bleu-fonce">UFR des Sciences Biologiques</p>
              <p className="text-center text-sm text-slate-600">Université Peleforo GON COULIBALY, Korhogo</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                <span className="rounded-lg bg-rouge-clair text-rouge py-2">S'informer</span>
                <span className="rounded-lg bg-vert-clair text-vert-fonce py-2">Se protéger</span>
                <span className="rounded-lg bg-bleu-clair text-bleu py-2">Se faire dépister</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BandeauTheme />

      {/* Présentation succincte */}
      <section className="mx-auto max-w-7xl px-4 py-14 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-extrabold text-bleu-fonce">Le VIH/SIDA en quelques mots</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Le <strong>VIH</strong> (Virus de l'Immunodéficience Humaine) affaiblit le système immunitaire. Sans traitement, il peut évoluer vers le <strong>sida</strong>, le stade avancé de l'infection. Aujourd'hui, <strong>le VIH se prévient, se dépiste et se traite</strong> : une personne dépistée tôt et traitée peut vivre longtemps, en bonne santé, et ne transmet pas le virus lorsque sa charge virale est indétectable.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu hover:bg-bleu-clair" href="/comprendre#transmission">Modes de transmission</Link>
            <Link className="rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu hover:bg-bleu-clair" href="/depistage">Le dépistage</Link>
            <Link className="rounded-full border-2 border-bleu px-5 py-2 font-bold text-bleu hover:bg-bleu-clair" href="/traitement">Les traitements</Link>
          </div>
        </div>
        <div className="rounded-2xl bg-rouge text-white p-6">
          <p className="font-titre text-xl font-extrabold">Exposition récente au VIH ?</p>
          <p className="mt-2">Rapport non protégé, préservatif rompu, piqûre accidentelle : <strong>consultez immédiatement</strong>. Un traitement post-exposition peut être prescrit, au plus tard dans les <strong>72 heures</strong>.</p>
          <Link href="/prevention#apres-exposition" className="mt-4 inline-block rounded-full bg-white text-rouge px-4 py-2 font-bold">Que faire ?</Link>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="bg-slate-50 border-y border-slate-200" aria-labelledby="chiffres">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 id="chiffres" className="text-3xl font-extrabold text-bleu-fonce">Chiffres clés</h2>
          <p className="mt-2 text-slate-600">Chaque indicateur est présenté avec son année de référence et sa source officielle.</p>
          <h3 className="mt-8 font-bold text-lg">En Côte d'Ivoire</h3>
          {statsCI.length ? (
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{statsCI.map((s) => <CarteStat key={s.id} s={s} />)}</div>
          ) : (
            <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-slate-700">Les chiffres nationaux (PNLS, ONUSIDA) seront affichés dès leur validation par le responsable scientifique de l'UFR, afin de ne présenter que des données officielles et datées.</p>
          )}
          {statsMonde.length > 0 && <>
            <h3 className="mt-10 font-bold text-lg">Dans le monde</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{statsMonde.map((s) => <CarteStat key={s.id} s={s} />)}</div>
          </>}
        </div>
      </section>

      {/* Le saviez-vous */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-labelledby="saviez">
        <h2 id="saviez" className="text-3xl font-extrabold text-bleu-fonce">Le saviez-vous ?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAVIEZ_VOUS.map((s) => (
            <Link key={s.titre} href={s.lien} className="group overflow-hidden rounded-2xl border border-slate-200 hover:border-rouge hover:shadow-md transition">
              {/* Photo d'illustration : le titre de la carte suffit aux lecteurs d'écran */}
              <div className="overflow-hidden">
                <Image src={s.photo} alt="" width={640} height={400} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg group-hover:text-rouge">{s.titre}</h3>
                <p className="mt-2 text-slate-700 text-[15px]">{s.texte}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Photos via Wikimedia Commons :{" "}
          {CREDITS_SAVIEZ.map((c, i) => (
            <span key={c.source}>
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-bleu">{c.sujet}</a>, {c.auteur} ({c.licenceUrl ? <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-bleu">{c.licence}</a> : c.licence}){i < CREDITS_SAVIEZ.length - 1 ? " ; " : "."}
            </span>
          ))}
        </p>
      </section>

      {/* Prévention */}
      <section className="bg-vert-clair" aria-labelledby="prev">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="prev" className="text-3xl font-extrabold text-vert-fonce">Se protéger : la prévention combinée</h2>
              <p className="mt-2 text-slate-700">Plusieurs moyens efficaces, à choisir selon sa situation.</p>
            </div>
            <Link href="/prevention" className="font-bold text-vert-fonce underline">Toute la prévention →</Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PREVENTION_CARTES.map((c) => (
              <Link key={c.titre} href={c.href} className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md border-l-4 border-vert">
                <h3 className="font-bold text-lg text-vert-fonce">{c.titre}</h3>
                <p className="text-slate-700">{c.texte}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Centres */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-rouge to-rouge-fonce text-white p-8 md:p-12 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] items-center">
          <div>
            <h2 className="text-3xl font-extrabold">Où se faire dépister en Côte d'Ivoire ?</h2>
            <p className="mt-3 text-lg text-white/90">Recherchez une structure par ville, région, district ou à proximité de vous, et obtenez l'itinéraire. Seules les structures dont les informations ont été vérifiées sont affichées.</p>
            <p className="mt-2 text-sm text-white/80">{centres.length} structure(s) vérifiée(s) référencée(s) à ce jour. L'annuaire s'enrichit au fil des vérifications.</p>
          </div>
          <Link href="/centres" className="rounded-full bg-white text-rouge px-7 py-4 text-lg font-extrabold text-center">Ouvrir la carte</Link>
        </div>
      </section>

      {/* Actualités */}
      <section className="mx-auto max-w-7xl px-4 pb-14" aria-labelledby="actus">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="actus" className="text-3xl font-extrabold text-bleu-fonce">Actualités et campagnes</h2>
          <Link href="/actualites" className="font-bold text-bleu underline">Toutes les actualités →</Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.id} href={`/actualites/${a.slug}`} className="rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md">
              <div className="h-2 bg-bleu" />
              <div className="p-5">
                <p className="text-xs font-semibold text-slate-500">{formatDate(a.datePublication ?? a.createdAt)}</p>
                <h3 className="mt-1 font-bold text-lg">{a.titre}</h3>
                <p className="mt-2 text-slate-700 text-[15px] line-clamp-3">{a.resume}</p>
              </div>
            </Link>
          ))}
          {articles.length === 0 && <p className="text-slate-600">Aucune actualité pour le moment.</p>}
        </div>
      </section>

      {/* Réalisations de l'UFR */}
      {realisations.length > 0 && (
        <section className="bg-vert-clair" aria-labelledby="realisations">
          <div className="mx-auto max-w-7xl px-4 py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="realisations" className="text-3xl font-extrabold text-vert-fonce">Réalisations de l'UFR</h2>
                <p className="mt-2 text-slate-700">Projets, fabrications, cérémonies et distinctions de l'UFR des Sciences Biologiques.</p>
              </div>
              <Link href="/realisations" className="font-bold text-vert-fonce underline">Toutes les réalisations →</Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">{realisations.map((r) => <CarteRealisation key={r.id} r={r} rubrique={r.categorie ? rubriques[r.categorie] : undefined} />)}</div>
          </div>
        </section>
      )}

      {/* 1er décembre */}
      <section className="bg-bleu-clair">
        <div className="mx-auto max-w-7xl px-4 py-14 grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] items-center">
          <div className="rounded-3xl bg-white shadow p-6 text-center w-48 mx-auto">
            <p className="text-6xl font-black text-rouge leading-none">1<sup className="text-2xl">er</sup></p>
            <p className="text-xl font-extrabold text-bleu-fonce uppercase">décembre</p>
            <Ruban className="h-14 w-10 mx-auto mt-2" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-bleu-fonce">La {JOURNEE_MONDIALE.edition} Journée mondiale de lutte contre le sida</h2>
            <p className="mt-3 text-lg">Célébrée chaque 1er décembre depuis 1988, elle rappelle l'importance de la prévention, du dépistage, de l'accès aux traitements et de la solidarité avec les personnes vivant avec le VIH. Le thème de cette {JOURNEE_MONDIALE.edition} édition est <strong>« {JOURNEE_MONDIALE.theme} »</strong> : l'accès aux services, aux ressources et au leadership politique. En 2026, l'UFR des Sciences Biologiques de l'UPGC organise une cérémonie de montée des couleurs et lance cette plateforme.</p>
            <AppelDoyen className="mt-6" />
            <Link href="/1er-decembre" className="mt-6 inline-block rounded-full bg-bleu text-white px-5 py-3 font-bold">Le thème, le programme et les activités →</Link>
          </div>
        </div>
      </section>

      {/* Ressources */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-labelledby="res">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="res" className="text-3xl font-extrabold text-bleu-fonce">Ressources à consulter</h2>
          <Link href="/ressources" className="font-bold text-bleu underline">Bibliothèque complète →</Link>
        </div>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {ressources.slice(0, 4).map((r) => (
            <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer" className="flex gap-3 rounded-xl border border-slate-200 p-4 hover:border-bleu">
              <span className="shrink-0 rounded-lg bg-bleu-clair text-bleu font-bold text-xs px-2 py-1 h-fit">{r.format}</span>
              <span><span className="font-bold block">{r.titre}</span><span className="text-sm text-slate-600">{r.source}</span></span>
            </a></li>
          ))}
        </ul>
      </section>

      {/* Partenaires */}
      <section className="border-t border-slate-200" aria-labelledby="part">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h2 id="part" className="text-2xl font-extrabold text-bleu-fonce">Partenaires et références institutionnelles</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTENAIRES.map((p) => <li key={p.nom} className="rounded-xl bg-slate-50 p-4"><p className="font-bold">{p.nom}</p><p className="text-sm text-slate-600">{p.role}</p></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

function CarteStat({ s }: { s: { libelle: string; valeur: string; annee: number; source: string; sourceUrl: string | null; precision: string | null } }) {
  return (
    <figure className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200 flex flex-col">
      <p className="text-3xl md:text-4xl font-black text-rouge"><Compteur valeur={s.valeur} /></p>
      <figcaption className="mt-1 font-semibold">{s.libelle} <span className="text-slate-500 font-normal">({s.annee})</span></figcaption>
      {s.precision && <p className="text-xs text-slate-500 mt-1">{s.precision}</p>}
      <p className="mt-auto pt-3 text-xs text-slate-600">Source : {s.sourceUrl ? <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{s.source}</a> : s.source}</p>
    </figure>
  );
}
