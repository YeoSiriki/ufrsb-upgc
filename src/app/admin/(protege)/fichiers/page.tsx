import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { exigerLecture } from "@/lib/auth";
import { supprimerFichier } from "@/lib/admin/divers";
import { DOSSIER_FICHIERS, fichiersUtilises, nomSur } from "@/lib/fichiers";
import { peutEcrire } from "@/lib/permissions";
import { BoutonSupprimer } from "@/components/admin/BoutonSupprimer";
import { Televerser } from "@/components/admin/Televerser";
import { Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

const estImage = (n: string) => /\.(png|jpg|webp)$/.test(n);

export default async function Fichiers() {
  const u = await exigerLecture("fichiers");
  let fichiers: { nom: string; taille: number; date: Date }[] = [];
  try {
    const noms = (await readdir(DOSSIER_FICHIERS)).filter(nomSur);
    fichiers = await Promise.all(noms.map(async (n) => { const s = await stat(path.join(DOSSIER_FICHIERS, n)); return { nom: n, taille: s.size, date: s.mtime }; }));
    fichiers.sort((a, b) => +b.date - +a.date);
  } catch {}
  const utilises = await fichiersUtilises();
  const ecrire = peutEcrire(u.role, "fichiers");
  return (
    <div className="max-w-5xl">
      <Titre>Fichiers (images, affiches, PDF, vidéos)</Titre>
      <p className="mb-4 rounded-lg border border-bleu/30 bg-bleu-clair p-4 text-sm">
        <strong>Pour illustrer un article, un événement ou une réalisation, vous n'avez pas besoin de cette page</strong> : ouvrez la publication et utilisez « + Choisir une image » ou « + Ajouter des photos ». L'image apparaît aussitôt dans le formulaire. Cette page sert à retrouver tous les fichiers déjà envoyés et à supprimer ceux qui ne servent plus (marqués « Non utilisé »).
      </p>
      <Carte className="mb-6">
        <p className="text-sm mb-3">Formats acceptés : PDF, PNG, JPEG, WebP, MP4 (20 Mo max). Les photos sont réduites automatiquement avant l'envoi.</p>
        <Televerser />
      </Carte>
      {fichiers.length === 0 ? <Carte><p className="text-center text-slate-500">Aucun fichier.</p></Carte> : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {fichiers.map((f) => (
            <li key={f.nom} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <a href={`/api/fichiers/${f.nom}`} target="_blank" className="block">
                {estImage(f.nom)
                  ? <img src={`/api/fichiers/${f.nom}`} alt="" loading="lazy" className="aspect-[4/3] w-full bg-slate-100 object-cover" />
                  : <span className="grid aspect-[4/3] place-items-center bg-slate-100 text-2xl font-black text-slate-400">{path.extname(f.nom).slice(1).toUpperCase()}</span>}
              </a>
              <div className="p-2.5 text-xs">
                <p className="truncate font-semibold" title={f.nom}>{f.nom}</p>
                <p className="text-slate-500">{`${Math.round(f.taille / 1024)} Ko · ${formatDate(f.date, true)}`}</p>
                <p className="mt-1 truncate text-slate-500" title={`/api/fichiers/${f.nom}`}><code>{`/api/fichiers/${f.nom}`}</code></p>
                {utilises.has(f.nom)
                  ? <p className="mt-2 font-semibold text-vert-fonce">Utilisé dans une publication</p>
                  : <div className="mt-2 space-y-2"><p className="font-semibold text-amber-800">Non utilisé</p>{ecrire && <BoutonSupprimer action={supprimerFichier.bind(null, f.nom)} libelle="Supprimer" />}</div>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
