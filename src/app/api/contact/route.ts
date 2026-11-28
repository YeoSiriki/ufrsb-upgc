import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { cleClient, limiter } from "@/lib/ratelimit";

const schema = z.object({
  nom: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  sujet: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(4000),
  site: z.string().max(0).optional(), // pot de miel anti-robots
  consentement: z.literal(true),
});

export async function POST(req: Request) {
  if (!limiter("contact:" + cleClient(req), 5)) return NextResponse.json({ erreur: "Trop de messages envoyés. Réessayez plus tard." }, { status: 429 });
  const data = schema.safeParse(await req.json().catch(() => null));
  if (!data.success) return NextResponse.json({ erreur: "Veuillez vérifier les champs du formulaire." }, { status: 400 });
  const { nom, email, sujet, message } = data.data;
  await prisma.messageContact.create({ data: { nom, email, sujet, message } });
  return NextResponse.json({ ok: true });
}
