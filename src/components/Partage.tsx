"use client";
import { useEffect, useState } from "react";

export function Partage({ titre }: { titre: string }) {
  const [url, setUrl] = useState("");
  const [copie, setCopie] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titre);
  const liens = [
    { nom: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, c: "bg-[#25D366]" },
    { nom: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, c: "bg-[#1877F2]" },
    { nom: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, c: "bg-[#0A66C2]" },
    { nom: "X", href: `https://x.com/intent/post?text=${t}&url=${u}`, c: "bg-black" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Partager cette page">
      <span className="text-sm font-semibold text-slate-700 mr-1">Partager :</span>
      {liens.map((l) => (
        <a key={l.nom} href={l.href} target="_blank" rel="noopener noreferrer" className={`${l.c} text-white text-sm font-semibold rounded-full px-3 py-1.5 hover:opacity-90`}>{l.nom}</a>
      ))}
      <button type="button" className="text-sm font-semibold rounded-full px-3 py-1.5 border border-slate-300 hover:bg-slate-50"
        onClick={async () => {
          try {
            if (navigator.share) await navigator.share({ title: titre, url });
            else { await navigator.clipboard.writeText(url); setCopie(true); setTimeout(() => setCopie(false), 2000); }
          } catch {}
        }}>
        {copie ? "Lien copié ✓" : "Autres applications"}
      </button>
    </div>
  );
}
