import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { depistage } from "@/content/rubriques";

export const metadata: Metadata = { title: depistage.titre, description: depistage.sousTitre };

export default function Page() {
  return <RubriquePage r={depistage} />;
}
