import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUser, journaliser } from "@/lib/auth";
import { peutEcrire } from "@/lib/permissions";
import { DOSSIER_FICHIERS, TAILLE_MAX, TYPES_AUTORISES, signatureValide } from "@/lib/fichiers";
import { slugify } from "@/lib/utils";

export async function POST(req: Request) {
  const u = await getUser();
  if (!u || !peutEcrire(u.role, "fichiers")) return NextResponse.json({ erreur: "Non autorisé" }, { status: 403 });
  const f = (await req.formData()).get("fichier");
  if (!(f instanceof File)) return NextResponse.json({ erreur: "Aucun fichier." }, { status: 400 });
  const ext = TYPES_AUTORISES[f.type];
  if (!ext) return NextResponse.json({ erreur: "Type non autorisé (PDF, PNG, JPEG, WebP, MP4)." }, { status: 400 });
  if (f.size > TAILLE_MAX) return NextResponse.json({ erreur: "Fichier trop volumineux (20 Mo max)." }, { status: 400 });
  const buf = Buffer.from(await f.arrayBuffer());
  if (!signatureValide(buf, f.type)) return NextResponse.json({ erreur: "Le contenu du fichier ne correspond pas à son type." }, { status: 400 });
  const nom = `${slugify(f.name.replace(/\.[^.]+$/, "")).slice(0, 50) || "fichier"}-${randomBytes(4).toString("hex")}${ext}`;
  await mkdir(DOSSIER_FICHIERS, { recursive: true });
  await writeFile(path.join(DOSSIER_FICHIERS, nom), buf);
  await journaliser(u, "televersement", "fichier", nom, { taille: f.size, type: f.type });
  return NextResponse.json({ url: `/api/fichiers/${nom}` });
}
