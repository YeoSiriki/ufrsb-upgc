import Link from "next/link";

// « Suivre le programme du jour » le jour de l'événement ; avant, lien vers le programme annoncé ; après, rien.
export function BoutonProgramme({ evenement, className = "" }: { evenement: { dateDebut: Date } | null; className?: string }) {
  if (!evenement) return null;
  const jour = (d: Date) => d.toISOString().slice(0, 10);
  const aujourdhui = jour(evenement.dateDebut) === jour(new Date());
  if (!aujourdhui && evenement.dateDebut < new Date()) return null;
  const date = evenement.dateDebut.toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Africa/Abidjan" }).replace(/^1 /, "1er ");
  return (
    <Link href="/programme" className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-lg font-bold ${className}`}>
      <span className={`h-2.5 w-2.5 rounded-full bg-rouge ring-2 ring-white ${aujourdhui ? "animate-pulse" : ""}`} aria-hidden="true" />
      {aujourdhui ? "Suivre le programme du jour" : `Programme du ${date}`}
    </Link>
  );
}
