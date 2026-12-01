import type { Metadata, Viewport } from "next";
// Polices auto-hébergées (aucun appel à un service externe, adapté aux connexions lentes)
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/source-sans-3/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Plateforme VIH/SIDA de l'UFR des Sciences Biologiques (UPGC)", template: "%s | Plateforme VIH/SIDA UPGC" },
  description: "Informations fiables sur le VIH/SIDA, prévention, dépistage, traitement et annuaire des centres de dépistage en Côte d'Ivoire. Une initiative de l'UFR des Sciences Biologiques de l'Université Peleforo GON COULIBALY.",
  openGraph: { type: "website", locale: "fr_CI", siteName: "Plateforme VIH/SIDA UPGC" },
};

export const viewport: Viewport = { themeColor: "#C8102E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased font-sans text-[17px]">{children}</body>
    </html>
  );
}
