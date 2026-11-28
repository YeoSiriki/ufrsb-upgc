import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { peutLire, ROLE_LABELS, type Module } from "@/lib/permissions";
import { Deconnexion } from "@/components/admin/Deconnexion";

export const dynamic = "force-dynamic";

const MENU: { titre: string; items: { href: string; label: string; m: Module }[] }[] = [
  { titre: "", items: [{ href: "/admin", label: "Tableau de bord", m: "dashboard" }] },
  { titre: "Centres de dépistage", items: [
    { href: "/admin/centres", label: "Centres", m: "centres" },
    { href: "/admin/centres/import", label: "Importer (CSV / Excel)", m: "centres" },
    { href: "/admin/signalements", label: "Signalements", m: "signalements" },
  ] },
  { titre: "Contenus", items: [
    { href: "/admin/contenus/articles", label: "Articles et actualités", m: "articles" },
    { href: "/admin/contenus/evenements", label: "Événements", m: "evenements" },
    { href: "/admin/programme", label: "Programme du jour", m: "evenements" },
    { href: "/admin/contenus/realisations", label: "Réalisations de l'UFR", m: "realisations" },
    { href: "/admin/contenus/ressources", label: "Ressources", m: "ressources" },
    { href: "/admin/contenus/faq", label: "FAQ", m: "faq" },
    { href: "/admin/contenus/pages", label: "Pages", m: "pages" },
    { href: "/admin/contenus/temoignages", label: "Témoignages", m: "temoignages" },
    { href: "/admin/contenus/statistiques", label: "Chiffres clés", m: "statistiques" },
    { href: "/admin/contenus/categories", label: "Catégories", m: "categories" },
    { href: "/admin/fichiers", label: "Fichiers (images, PDF)", m: "fichiers" },
  ] },
  { titre: "Administration", items: [
    { href: "/admin/messages", label: "Messages reçus", m: "messages" },
    { href: "/admin/utilisateurs", label: "Utilisateurs et rôles", m: "utilisateurs" },
    { href: "/admin/journal", label: "Journal des actions", m: "journal" },
    { href: "/admin/parametres", label: "Paramètres", m: "parametres" },
  ] },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await getUser();
  if (!u) redirect("/admin/connexion");
  return (
    <div className="lg:flex min-h-screen">
      <aside className="lg:w-64 shrink-0 bg-bleu-fonce text-white lg:min-h-screen">
        <div className="p-4 flex items-center gap-2 border-b border-white/10">
          <span className="bg-white rounded p-1"><Image src="/images/logo-upgc.png" alt="" width={32} height={32} /></span>
          <span className="text-sm font-bold leading-tight">Plateforme VIH/SIDA<br /><span className="font-normal text-blue-200">Administration</span></span>
        </div>
        <nav className="p-3 text-sm">
          {MENU.map((g) => {
            const items = g.items.filter((i) => peutLire(u.role, i.m));
            if (!items.length) return null;
            return (
              <div key={g.titre} className="mb-3">
                {g.titre && <p className="px-2 pt-2 pb-1 text-xs uppercase tracking-wide text-blue-300">{g.titre}</p>}
                <ul>{items.map((i) => <li key={i.href}><Link href={i.href} className="block rounded px-2 py-1.5 hover:bg-white/10">{i.label}</Link></li>)}</ul>
              </div>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10 text-sm space-y-2">
          <p className="font-semibold">{u.name}</p>
          <p className="text-blue-200 text-xs">{ROLE_LABELS[u.role]}</p>
          <Link href="/admin/mon-compte" className="block text-blue-200 underline text-xs">Mon compte / mot de passe</Link>
          <Link href="/" target="_blank" className="block text-blue-200 underline text-xs">Voir le site public ↗</Link>
          <Deconnexion />
        </div>
      </aside>
      <div className="flex-1 min-w-0 p-4 md:p-8">{children}</div>
    </div>
  );
}
