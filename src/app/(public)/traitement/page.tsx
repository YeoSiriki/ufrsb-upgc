import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { traitement } from "@/content/rubriques";

export const metadata: Metadata = { title: traitement.titre, description: traitement.sousTitre };

export default function Page() {
  return <RubriquePage r={traitement} />;
}
