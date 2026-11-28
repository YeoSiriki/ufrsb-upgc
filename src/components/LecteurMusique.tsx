"use client";
import { useRef, useState } from "react";

// Musique du site, lancée par le visiteur (les navigateurs bloquent le son automatique).
// Placé dans la mise en page publique, le lecteur continue de jouer d'une page à l'autre.
// preload="none" : le fichier n'est téléchargé qu'au premier clic, pour économiser les données mobiles.
export function LecteurMusique() {
  const audio = useRef<HTMLAudioElement>(null);
  const [etat, setEtat] = useState<"arret" | "chargement" | "lecture" | "erreur">("arret");

  const basculer = () => {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) return a.pause();
    setEtat("chargement");
    a.play().catch(() => setEtat("arret"));
  };

  if (etat === "erreur") return null;
  // Un libellé par état, affiché ou masqué : Google Traduction remplace les textes et ne suivrait pas un libellé modifié.
  // Sur téléphone, bouton rond sans texte visible pour ne pas masquer le contenu.
  const libelle = (e: typeof etat) => (etat === e ? "sr-only sm:not-sr-only" : "hidden");
  return (
    <div className="fixed bottom-4 end-4 z-[1500]">
      <audio ref={audio} src="/audio/musique-du-site.mp3" preload="none" loop
        onPlaying={() => setEtat("lecture")} onPause={() => setEtat("arret")} onError={() => setEtat("erreur")} />
      <button type="button" onClick={basculer}
        className="flex items-center gap-2.5 rounded-full bg-bleu-fonce p-2.5 text-sm font-bold text-white shadow-lg ring-2 ring-white hover:bg-bleu sm:ps-3 sm:pe-4">
        <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-bleu-fonce">
          {etat === "lecture"
            ? <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>}
        </span>
        {etat === "lecture" && (
          <span aria-hidden="true" className="egaliseur flex h-4 items-end gap-0.5">
            {[0, 0.3, 0.15].map((d) => <span key={d} className="w-1 rounded-sm bg-white" style={{ height: "100%", animationDelay: `${d}s` }} />)}
          </span>
        )}
        <span className={libelle("arret")}>Écouter la musique</span>
        <span className={libelle("chargement")}>Chargement…</span>
        <span className={libelle("lecture")}>Arrêter la musique</span>
      </button>
    </div>
  );
}
