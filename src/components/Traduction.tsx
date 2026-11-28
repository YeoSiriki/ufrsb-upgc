"use client";
import { useEffect, useState } from "react";

const LANGUES = [
  { code: "fr", nom: "Français" },
  { code: "en", nom: "English" },
  { code: "es", nom: "Español" },
  { code: "ar", nom: "العربية" },
];

declare global {
  interface Window {
    initTraduction?: () => void;
    google?: { translate: { TranslateElement: new (options: object, conteneur: string) => unknown } };
  }
}

// Google Traduction lit la langue choisie dans le cookie « googtrans » (valeur « /fr/en »).
export function langueActive() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/fr\/([\w-]+)/);
  return m && LANGUES.some((l) => l.code === m[1]) ? m[1] : "fr";
}

function changerLangue(code: string) {
  // Google peut aussi poser le cookie sur le domaine parent : on efface toutes les variantes.
  const parties = location.hostname.split(".");
  for (const domaine of ["", ...parties.map((_, i) => parties.slice(i).join("."))]) {
    document.cookie = `googtrans=; path=/; max-age=0${domaine ? `; domain=${domaine}` : ""}`;
  }
  if (code !== "fr") document.cookie = `googtrans=/fr/${code}; path=/; max-age=31536000; SameSite=Lax`;
  location.reload();
}

// Google remplace les textes de la page par ses propres balises : sans ce garde-fou, React plante
// lorsqu'il retire ou insère un nœud que Google a déplacé (facebook/react#11538).
function protegerDom() {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, enfant: T): T {
    return enfant.parentNode === this ? (removeChild.call(this, enfant) as T) : enfant;
  };
  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, nouveau: T, reference: Node | null): T {
    return reference && reference.parentNode !== this ? nouveau : (insertBefore.call(this, nouveau, reference) as T);
  };
}

// Le script de Google n'est chargé que si le visiteur a choisi une autre langue que le français.
function chargerGoogle() {
  if (document.getElementById("google-traduction")) return;
  protegerDom();
  window.initTraduction = () => {
    if (!window.google) return;
    const langues = LANGUES.filter((l) => l.code !== "fr").map((l) => l.code).join(",");
    new window.google.translate.TranslateElement({ pageLanguage: "fr", includedLanguages: langues, autoDisplay: false }, "google_translate_element");
  };
  const script = document.createElement("script");
  script.id = "google-traduction";
  script.src = "https://translate.google.com/translate_a/element.js?cb=initTraduction";
  document.body.append(script);
}

// Barre des langues en haut de page, toutes affichées côte à côte.
export function BarreLangues() {
  const [langue, setLangue] = useState("fr");
  useEffect(() => setLangue(langueActive()), []);
  useEffect(() => {
    if (langue === "fr") return;
    document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
    chargerGoogle();
  }, [langue]);
  return (
    <div className="bg-bleu-fonce notranslate" translate="no">
      <nav aria-label="Langue du site / Language" className="barre-langues mx-auto max-w-7xl px-4 flex justify-end">
        <ul className="flex gap-x-4 sm:gap-x-6">
          {LANGUES.map((l) => (
            <li key={l.code}>
              <button lang={l.code} onClick={() => l.code !== langue && changerLangue(l.code)} aria-current={l.code === langue}
                className={`block py-1.5 border-b-2 text-xs font-bold uppercase tracking-wider ${l.code === langue ? "border-rouge text-white" : "border-transparent text-blue-200 hover:text-white"}`}>{l.nom}</button>
            </li>
          ))}
        </ul>
      </nav>
      <div id="google_translate_element" hidden />
    </div>
  );
}
