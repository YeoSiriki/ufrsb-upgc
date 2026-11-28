import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { jeunes } from "@/content/rubriques";

export const metadata: Metadata = { title: jeunes.titre, description: jeunes.sousTitre };

export default function Page() {
  return <RubriquePage r={jeunes} />;
}
