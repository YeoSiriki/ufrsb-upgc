import Image from "next/image";
import Link from "next/link";
import { getParametresPublics } from "@/lib/data";
import { LIENS_OFFICIELS } from "@/content/accueil";
import { ReseauxSociaux } from "./ReseauxSociaux";

export async function Footer() {
  let p: Record<string, string | undefined> = {};
  try { p = await getParametresPublics(); } catch {}
  return (
    <footer className="bg-bleu-fonce text-white mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 bg-white rounded-xl p-2 w-fit">
            <Image src="/images/logo-upgc.png" alt="Logo UPGC" width={56} height={56} className="h-14 w-14 object-contain" />
            <Image src="/images/logo-ufr-sb.png" alt="Logo UFR des Sciences Biologiques" width={76} height={56} className="h-14 w-auto object-contain" />
          </div>
          <p className="mt-4 text-sm text-blue-100">Plateforme de sensibilisation, d'information et d'orientation sur le VIH/SIDA en Côte d'Ivoire, portée par l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY.</p>
        </div>
        <div>
          <h2 className="font-bold mb-3">S'informer</h2>
          <ul className="space-y-2 text-sm text-blue-100">
            {[["/comprendre", "Comprendre le VIH/SIDA"], ["/prevention", "Prévention"], ["/depistage", "Dépistage"], ["/traitement", "Traitement"], ["/mythes-et-realites", "Mythes et réalités"], ["/faq", "FAQ"], ["/quiz", "Quiz"]].map(([h, l]) => <li key={h}><Link className="hover:underline" href={h}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-bold mb-3">Liens utiles</h2>
          <ul className="space-y-2 text-sm text-blue-100">
            <li><Link className="hover:underline" href="/centres">Trouver un centre de dépistage</Link></li>
            <li><Link className="hover:underline" href="/signaler">Signaler une information incorrecte</Link></li>
            <li><Link className="hover:underline" href="/ressources">Ressources documentaires</Link></li>
            <li><Link className="hover:underline" href="/confidentialite">Confidentialité et mentions légales</Link></li>
            {LIENS_OFFICIELS.map((l) => <li key={l.url}><a className="hover:underline" href={l.url} target="_blank" rel="noopener noreferrer">{l.nom} ↗</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-bold mb-3">Contact</h2>
          <address className="not-italic text-sm text-blue-100 space-y-1">
            <p>{p.contact_adresse || "UFR des Sciences Biologiques, UPGC, BP 1328 Korhogo"}</p>
            {p.contact_telephone && <p>Tél. : {p.contact_telephone}</p>}
            {p.contact_email && <p>Courriel : {p.contact_email}</p>}
          </address>
          <Link href="/contact" className="mt-4 inline-block rounded-full bg-white text-bleu-fonce px-4 py-2 text-sm font-bold">Nous écrire</Link>
          <h2 className="font-bold mt-6 mb-3">Suivre l&apos;université</h2>
          <ReseauxSociaux />
        </div>
      </div>
      <div className="border-t border-white/15">
        {/* pb-20 : le bouton de musique, fixé en bas de l'écran, ne cache pas cette ligne */}
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-20 text-xs text-blue-200 flex flex-wrap gap-2 justify-between">
          <p>© 2026 Université Peleforo GON COULIBALY — UFR des Sciences Biologiques.</p>
          <p>Cette plateforme informe et oriente ; elle ne remplace pas une consultation médicale.</p>
        </div>
      </div>
    </footer>
  );
}
