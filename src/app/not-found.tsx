import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center px-4 text-center">
      <div>
        <p className="text-6xl font-black text-rouge">404</p>
        <h1 className="mt-2 text-2xl font-extrabold">Page introuvable</h1>
        <p className="mt-2 text-slate-600">La page demandée n'existe pas ou n'est plus disponible.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-bleu text-white px-5 py-2.5 font-bold">Retour à l'accueil</Link>
      </div>
    </div>
  );
}
