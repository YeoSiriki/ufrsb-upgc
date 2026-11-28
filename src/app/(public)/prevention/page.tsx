import type { Metadata } from "next";
import { RubriquePage } from "@/components/RubriquePage";
import { prevention } from "@/content/rubriques";

export const metadata: Metadata = { title: prevention.titre, description: prevention.sousTitre };

export default function Page() {
  return <RubriquePage r={prevention} />;
}
