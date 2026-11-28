import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { estProvisoire, getEvenementDuJour, getParametres } from "@/lib/data";
import { Carte } from "./ui";

// Ce qu'il reste à faire avant d'annoncer le site au public, calculé à partir des données réelles
export async function ListeMiseEnLigne() {
  const pasValide = { statut: "PUBLIE" as const, valideParScientifique: false };
  const [p, centresReels, evenement, pageJournee, sourcesAVerifier, ...nonValides] = await Promise.all([
    getParametres(),
    prisma.centre.count({ where: { publie: true, statut: "VERIFIE" } }),
    getEvenementDuJour(),
    prisma.page.findUnique({ where: { slug: "journee-mondiale-2026" }, select: { id: true, contenu: true } }),
    prisma.statistique.count({ where: { statut: "PUBLIE", source: { contains: "à vérifier", mode: "insensitive" } } }),
    prisma.faq.count({ where: pasValide }),
    prisma.ressource.count({ where: pasValide }),
    prisma.statistique.count({ where: pasValide }),
    prisma.temoignage.count({ where: pasValide }),
  ]);
  const modulesNonValides = ["faq", "ressources", "statistiques", "temoignages"];

  const etapes = [
    { ok: !estProvisoire(p.contact_telephone) && !estProvisoire(p.contact_email), titre: "Coordonnées officielles", detail: "Téléphone et adresse électronique de l'UFR, affichés en bas de chaque page.", href: "/admin/parametres" },
    { ok: !estProvisoire(p.responsables_scientifiques), titre: "Responsables scientifiques", detail: "Noms et fonctions, affichés sur la page À propos.", href: "/admin/parametres" },
    { ok: !estProvisoire(p.directeur_publication) && !estProvisoire(p.hebergeur), titre: "Mentions légales", detail: "Directeur de la publication et hébergeur du site.", href: "/admin/parametres" },
    { ok: !!evenement?.deroule.length, titre: "Programme de la cérémonie", detail: evenement ? `Horaires des activités de « ${evenement.titre} ».` : "Aucun événement publié.", href: "/admin/programme" },
    { ok: !!pageJournee && !estProvisoire(pageJournee.contenu), titre: "Page de la Journée mondiale", detail: "Thème 2026 et intervenants (page « journee-mondiale-2026 »).", href: pageJournee ? `/admin/contenus/pages/${pageJournee.id}` : "/admin/contenus/pages" },
    {
      ok: nonValides.every((n) => n === 0), titre: "Validation scientifique",
      detail: nonValides.some((n) => n > 0) ? `Publiés sans la case « validé » : FAQ ${nonValides[0]}, ressources ${nonValides[1]}, chiffres clés ${nonValides[2]}, témoignages ${nonValides[3]}.` : "Tous les contenus médicaux publiés sont validés.",
      href: `/admin/contenus/${modulesNonValides[Math.max(0, nonValides.findIndex((n) => n > 0))]}?statut=PUBLIE`,
    },
    { ok: sourcesAVerifier === 0, titre: "Sources des chiffres clés", detail: sourcesAVerifier ? `${sourcesAVerifier} chiffre(s) publié(s) dont la source indique encore « à vérifier ».` : "Aucune source marquée « à vérifier ».", href: "/admin/contenus/statistiques?statut=PUBLIE" },
    { ok: centresReels > 0, titre: "Centres de dépistage", detail: `${centresReels} centre(s) vérifié(s) et publié(s). Importez la liste officielle (PNLS) puis vérifiez chaque fiche.`, href: "/admin/centres/import" },
  ];
  const faites = etapes.filter((e) => e.ok).length;

  if (faites === etapes.length) return <p className="mb-6 rounded-lg bg-vert-clair p-3 text-sm font-semibold text-vert-fonce">✓ Tout est prêt pour la mise en ligne.</p>;
  return (
    <Carte className="mb-6 ring-2 ring-amber-300">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold">Avant la mise en ligne</h2>
        <p className="text-sm font-semibold text-slate-600">{`${faites} / ${etapes.length} prêts`}</p>
      </div>
      <ul className="mt-2 divide-y divide-slate-100">
        {etapes.map((e) => (
          <li key={e.titre} className="flex flex-wrap items-start gap-x-3 gap-y-1 py-2.5 text-sm">
            <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-black ${e.ok ? "bg-vert-clair text-vert-fonce" : "bg-amber-100 text-amber-800"}`}>{e.ok ? "✓" : "!"}</span>
            <span className="min-w-0 flex-1"><strong>{e.titre}</strong><span className="sr-only">{e.ok ? " : fait." : " : à faire."}</span><span className="block text-slate-600">{e.detail}</span></span>
            {!e.ok && <Link href={e.href} className="font-semibold text-bleu underline">Compléter</Link>}
          </li>
        ))}
      </ul>
    </Carte>
  );
}
