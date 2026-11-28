import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { filtreCentresPublics } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const revalidate = 120;

async function charger(slug: string) {
  return prisma.centre.findFirst({ where: { AND: [{ slug }, filtreCentresPublics()] } });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await charger((await params).slug);
  return { title: c ? `${c.nom} — dépistage du VIH` : "Centre introuvable" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = await charger((await params).slug);
  if (!c) notFound();
  const osm = `https://www.openstreetmap.org/?mlat=${c.latitude}&mlon=${c.longitude}#map=16/${c.latitude}/${c.longitude}`;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/centres" className="text-bleu underline">← Tous les centres</Link>
      <h1 className="mt-4 text-3xl font-extrabold text-bleu-fonce">{c.nom}</h1>
      <p className="text-slate-600">{c.type}</p>
      <dl className="mt-6 grid sm:grid-cols-[180px_minmax(0,1fr)] gap-x-4 gap-y-2">
        {[["Adresse", c.adresse], ["Ville / commune", c.ville], ["Département", c.departement], ["Région", c.region], ["District", c.district], ["Téléphone", c.telephone], ["Courriel", c.email], ["Horaires", c.horaires], ["Coût / gratuité", c.coutInfo], ["Coordonnées GPS", `${c.latitude}, ${c.longitude}`], ["Dernière vérification", formatDate(c.dateVerification)]]
          .filter(([, v]) => v).map(([k, v]) => <div key={k} className="contents"><dt className="font-semibold text-slate-600">{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <h2 className="mt-6 font-bold">Services proposés</h2>
      <ul className="mt-2 flex flex-wrap gap-2">{c.services.map((s) => <li key={s} className="rounded-full bg-vert-clair text-vert-fonce px-3 py-1 text-sm font-semibold">{s}</li>)}</ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={osm} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bleu text-white px-5 py-2.5 font-bold">Voir sur la carte</a>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${c.latitude},${c.longitude}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-vert text-white px-5 py-2.5 font-bold">Obtenir l'itinéraire</a>
        {c.telephone && <a href={`tel:${c.telephone.replace(/[^+\d]/g, "")}`} className="rounded-full bg-rouge text-white px-5 py-2.5 font-bold">Appeler</a>}
        <Link href={`/signaler?centre=${c.slug}`} className="rounded-full border-2 border-slate-300 px-5 py-2.5 font-bold">Signaler une information incorrecte</Link>
      </div>
    </div>
  );
}
