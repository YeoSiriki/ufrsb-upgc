import Link from "next/link";
import { Ruban } from "./Ruban";
import { lirePhoto } from "@/lib/photos";
import { formatDate } from "@/lib/utils";

type Realisation = { slug: string; titre: string; resume: string; photos: string[]; date: Date | null; distinction: string | null };

export function CarteRealisation({ r, rubrique }: { r: Realisation; rubrique?: string }) {
  const couverture = r.photos[0] ? lirePhoto(r.photos[0]) : null;
  return (
    <Link href={`/realisations/${r.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-bleu-clair to-vert-clair">
        {couverture
          ? <img src={couverture.url} alt="" loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
          : <Ruban className="absolute inset-0 m-auto h-16 w-12 opacity-40" />}
        {rubrique && <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-bleu-fonce">{rubrique}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {r.date && <p className="text-xs font-semibold text-slate-500">{formatDate(r.date)}</p>}
        <h3 className="mt-1 font-bold text-lg group-hover:text-rouge">{r.titre}</h3>
        {r.distinction && <p className="mt-1 text-sm font-semibold text-rouge">{`🏆 ${r.distinction}`}</p>}
        <p className="mt-2 text-[15px] text-slate-700 line-clamp-3">{r.resume}</p>
        {r.photos.length > 1 && <p className="mt-auto pt-3 text-xs text-slate-500">{`${r.photos.length} photos`}</p>}
      </div>
    </Link>
  );
}
