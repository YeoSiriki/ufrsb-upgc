"use client";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

// Vignettes cliquables ; une photo s'ouvre en grand (flèches, clavier, glissement du doigt, Échap pour fermer).
export function Galerie({ photos, titre }: { photos: Photo[]; titre: string }) {
  const [ouverte, setOuverte] = useState<number | null>(null);
  const fermer = useRef<HTMLButtonElement>(null);
  const toucher = useRef<number | null>(null);
  const n = photos.length;
  const aller = (pas: number) => setOuverte((i) => (i === null ? i : (i + pas + n) % n));

  useEffect(() => {
    if (ouverte === null) return;
    fermer.current?.focus();
    const clavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuverte(null);
      if (e.key === "ArrowRight") setOuverte((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setOuverte((i) => (i === null ? i : (i - 1 + n) % n));
    };
    document.addEventListener("keydown", clavier);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", clavier); document.body.style.overflow = ""; };
  }, [ouverte, n]);

  const p = ouverte === null ? null : photos[ouverte];
  return (
    <>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {photos.map((ph, i) => (
          <li key={`${i}-${ph.url}`}>
            <button type="button" onClick={() => setOuverte(i)} className="group block w-full overflow-hidden rounded-xl bg-slate-100">
              <img src={ph.url} alt={ph.legende ?? `${titre} — photo ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105" />
            </button>
            {ph.legende && <p className="mt-1.5 text-sm text-slate-600">{ph.legende}</p>}
          </li>
        ))}
      </ul>
      {p && (
        <div role="dialog" aria-modal="true" aria-label={`${titre} — photo agrandie`} className="fixed inset-0 z-[2000] flex flex-col bg-black/95 text-white"
          onClick={(e) => { if (e.target === e.currentTarget) setOuverte(null); }}
          onTouchStart={(e) => { toucher.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (toucher.current ?? 0); if (Math.abs(d) > 50) aller(d < 0 ? 1 : -1); toucher.current = null; }}>
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span>{`${(ouverte ?? 0) + 1} / ${n}`}</span>
            <button ref={fermer} type="button" onClick={() => setOuverte(null)} className="rounded-full bg-white/10 px-4 py-2 font-bold hover:bg-white/20">Fermer ✕</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={(e) => { if (e.target === e.currentTarget) setOuverte(null); }}>
            <img src={p.url} alt={p.legende ?? `${titre} — photo ${(ouverte ?? 0) + 1}`} className="max-h-full max-w-full object-contain" />
            {n > 1 && <>
              <button type="button" onClick={() => aller(-1)} aria-label="Photo précédente" className="absolute start-2 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl hover:bg-white/30">‹</button>
              <button type="button" onClick={() => aller(1)} aria-label="Photo suivante" className="absolute end-2 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-4 py-3 text-2xl hover:bg-white/30">›</button>
            </>}
          </div>
          <p className="min-h-12 px-4 py-3 text-center">{p.legende ?? ""}</p>
        </div>
      )}
    </>
  );
}
