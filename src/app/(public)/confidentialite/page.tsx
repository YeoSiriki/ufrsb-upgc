import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { getParametresPublics } from "@/lib/data";

export const metadata: Metadata = { title: "Confidentialité et mentions légales" };
export const revalidate = 300;

const TEXTE = `### Une plateforme d'information, pas un service médical
Cette plateforme est un outil d'information et d'orientation. Elle ne pose aucun diagnostic et ne remplace pas une consultation auprès d'un professionnel de santé.

### Les données que nous ne collectons pas
- **Aucun formulaire ne demande votre statut sérologique.**
- **Aucun résultat de dépistage n'est enregistré.**
- **Aucune donnée médicale individuelle n'est conservée.**
- Le quiz, le jeu « Vrai ou Faux » et le simulateur pédagogique fonctionnent entièrement dans votre navigateur : vos réponses ne sont ni enregistrées ni transmises.

### Géolocalisation
La recherche des centres proches est **facultative** et soumise à votre consentement explicite. Votre position est utilisée **uniquement dans votre navigateur** pour calculer les distances ; elle n'est jamais envoyée à nos serveurs ni enregistrée.

### Formulaire de contact et signalements
Les informations transmises (nom, adresse électronique, message ; contact facultatif pour les signalements) servent uniquement à vous répondre et à corriger les informations signalées. Les messages de contact sont accessibles aux seuls administrateurs autorisés et **supprimés automatiquement au bout de 12 mois**.

### Mesure d'audience
Nous comptons le nombre de pages vues par jour, **sans cookie, sans adresse IP et sans identifiant**. Le paramètre « Ne pas me pister » (Do Not Track) de votre navigateur est respecté.

### Services tiers
Les fonds de carte sont fournis par OpenStreetMap. Les boutons de partage et d'itinéraire ouvrent les services choisis (WhatsApp, Facebook, LinkedIn, X, Google Maps, OpenStreetMap) uniquement lorsque vous cliquez dessus.

### Traduction
Le site est rédigé en français. Si vous choisissez une autre langue (English, Español, العربية), le texte des pages que vous consultez est envoyé au service **Google Traduction** pour être traduit automatiquement, et votre choix est mémorisé dans un cookie (« googtrans ») sur votre appareil. Tant que vous restez en français, aucun service de traduction n'est chargé. Les traductions automatiques peuvent comporter des erreurs : **seule la version française, validée par l'UFR, fait foi**.

### Vos droits
Conformément à la réglementation ivoirienne relative à la protection des données à caractère personnel (loi n° 2013-450 du 19 juin 2013), vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour l'exercer, utilisez le formulaire de contact.`;

export default async function Page() {
  const p = await getParametresPublics();
  // Éditeur, directeur de la publication et hébergeur : renseignés dans Administration › Paramètres
  const mentions = [
    `### Éditeur\nUniversité Peleforo GON COULIBALY — UFR des Sciences Biologiques, Korhogo, Côte d'Ivoire.${p.contact_adresse ? `\n\nAdresse : ${p.contact_adresse}` : ""}`,
    p.directeur_publication && `### Directeur de la publication\n${p.directeur_publication}`,
    p.hebergeur && `### Hébergement\n${p.hebergeur}`,
  ].filter(Boolean).join("\n\n");
  return (
    <>
      <Hero titre="Confidentialité et mentions légales" couleur="bleu" />
      <div className="mx-auto max-w-3xl px-4 py-10"><Markdown>{`${TEXTE}\n\n${mentions}`}</Markdown></div>
    </>
  );
}
