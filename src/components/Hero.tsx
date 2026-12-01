import { Ruban } from "./Ruban";

const FONDS = { rouge: "from-rouge to-rouge-fonce", bleu: "from-bleu to-bleu-fonce", vert: "from-vert to-vert-fonce" } as const;

export function Hero({ titre, sousTitre, couleur = "bleu", children }: { titre: React.ReactNode; sousTitre?: string; couleur?: keyof typeof FONDS; children?: React.ReactNode }) {
  return (
    <section className={`bg-gradient-to-br ${FONDS[couleur]} text-white`}>
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-14 flex items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-balance">{titre}</h1>
          {sousTitre && <p className="mt-3 text-lg md:text-xl text-white/90 max-w-3xl">{sousTitre}</p>}
          {children}
        </div>
        <div className="hidden md:block rounded-full bg-white/95 p-5 shadow-xl"><Ruban className="h-20 w-14" /></div>
      </div>
    </section>
  );
}
