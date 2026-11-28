import path from "node:path";
import { prisma } from "./prisma";

export const DOSSIER_FICHIERS = path.resolve(process.env.UPLOAD_DIR || "./storage/uploads");
export const TYPES_AUTORISES: Record<string, string> = {
  "application/pdf": ".pdf", "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "video/mp4": ".mp4",
};
export const TAILLE_MAX = 20 * 1024 * 1024;

// Vérifie la signature binaire réelle du fichier (et pas seulement l'extension annoncée)
export function signatureValide(buf: Buffer, type: string) {
  const h = buf.subarray(0, 12);
  switch (type) {
    case "application/pdf": return h.subarray(0, 4).toString() === "%PDF";
    case "image/png": return h[0] === 0x89 && h.subarray(1, 4).toString() === "PNG";
    case "image/jpeg": return h[0] === 0xff && h[1] === 0xd8;
    case "image/webp": return h.subarray(0, 4).toString() === "RIFF" && h.subarray(8, 12).toString() === "WEBP";
    case "video/mp4": return h.subarray(4, 8).toString() === "ftyp";
    default: return false;
  }
}
export const nomSur = (n: string) => /^[a-z0-9-]+\.(pdf|png|jpg|webp|mp4)$/.test(n);

// Noms des fichiers cités par au moins une publication (adresse /api/fichiers/<nom> dans n'importe quel champ)
export async function fichiersUtilises() {
  const contenus = await Promise.all([
    prisma.article.findMany({ select: { imageUrl: true, videoUrl: true, galerie: true, contenu: true } }),
    prisma.evenement.findMany({ select: { afficheUrl: true, description: true, programme: true } }),
    prisma.realisation.findMany({ select: { photos: true, videoUrl: true, description: true } }),
    prisma.ressource.findMany({ select: { url: true } }),
    prisma.page.findMany({ select: { contenu: true } }),
  ]);
  return new Set([...JSON.stringify(contenus).matchAll(/\/api\/fichiers\/([a-z0-9-]+\.(?:pdf|png|jpg|webp|mp4))/g)].map((m) => m[1]));
}
