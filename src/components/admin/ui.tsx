import Link from "next/link";
import { LIBELLES_VALEURS } from "@/lib/admin/entites";

export function Titre({ children, actions }: { children: React.ReactNode; actions?: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 mb-6"><h1 className="text-2xl font-extrabold text-bleu-fonce">{children}</h1><div className="flex gap-2 flex-wrap">{actions}</div></div>;
}
export function Bouton({ href, children, variante = "bleu" }: { href: string; children: React.ReactNode; variante?: "bleu" | "rouge" | "gris" }) {
  const c = { bleu: "bg-bleu text-white", rouge: "bg-rouge text-white", gris: "bg-white border border-slate-300" }[variante];
  return <Link href={href} className={`rounded-lg px-4 py-2 text-sm font-bold ${c}`}>{children}</Link>;
}
export function Carte({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}
const COUL: Record<string, string> = { PUBLIE: "bg-vert-clair text-vert-fonce", VERIFIE: "bg-vert-clair text-vert-fonce", TRAITE: "bg-vert-clair text-vert-fonce", EN_VALIDATION: "bg-amber-100 text-amber-800", A_VERIFIER: "bg-amber-100 text-amber-800", EN_ATTENTE: "bg-amber-100 text-amber-800", EN_COURS: "bg-bleu-clair text-bleu", DESACTIVE: "bg-slate-200 text-slate-700", ARCHIVE: "bg-slate-200 text-slate-700", REJETE: "bg-slate-200 text-slate-700", BROUILLON: "bg-slate-100 text-slate-700" };
export function Badge({ v }: { v: string }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-bold ${COUL[v] ?? "bg-slate-100"}`}>{LIBELLES_VALEURS[v] ?? v}</span>;
}
export function Message({ ok, children }: { ok?: boolean; children: React.ReactNode }) {
  return <p role="status" className={`mb-4 rounded-lg p-3 text-sm font-semibold ${ok ? "bg-vert-clair text-vert-fonce" : "bg-rouge-clair text-rouge"}`}>{children}</p>;
}
