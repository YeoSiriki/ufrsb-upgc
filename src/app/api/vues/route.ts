import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Compteur de pages vues agrégé par jour : aucun cookie, aucune IP, aucun identifiant n'est conservé.
export async function POST(req: Request) {
  try {
    const { chemin } = JSON.parse(await req.text());
    if (typeof chemin !== "string" || !chemin.startsWith("/") || chemin.length > 200 || chemin.startsWith("/admin")) return new NextResponse(null, { status: 204 });
    const jour = new Date(new Date().toISOString().slice(0, 10));
    await prisma.vuePage.upsert({ where: { jour_chemin: { jour, chemin } }, update: { vues: { increment: 1 } }, create: { jour, chemin, vues: 1 } });
  } catch {}
  return new NextResponse(null, { status: 204 });
}
