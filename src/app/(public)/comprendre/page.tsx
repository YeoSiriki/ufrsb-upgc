import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { comprendre } from "@/content/rubriques";

export const metadata: Metadata = { title: comprendre.titre, description: comprendre.sousTitre };

export default function Page() {
  return <RubriquePage r={comprendre} />;
}
