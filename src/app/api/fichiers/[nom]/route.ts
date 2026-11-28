import { readFile } from "node:fs/promises";
import path from "node:path";
import { DOSSIER_FICHIERS, TYPES_AUTORISES, nomSur } from "@/lib/fichiers";

const MIME = Object.fromEntries(Object.entries(TYPES_AUTORISES).map(([m, e]) => [e, m]));

export async function GET(_: Request, { params }: { params: Promise<{ nom: string }> }) {
  const { nom } = await params;
  if (!nomSur(nom)) return new Response("Introuvable", { status: 404 });
  try {
    const buf = await readFile(path.join(DOSSIER_FICHIERS, nom));
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": MIME[path.extname(nom)] ?? "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Introuvable", { status: 404 });
  }
}
