import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { cleClient, limiter } from "@/lib/ratelimit";

import { TYPES_SIGNALEMENT as TYPES_SIGNALEMENT_LOCAL } from "@/lib/signalement";

const schema = z.object({
  type: z.enum(Object.keys(TYPES_SIGNALEMENT_LOCAL) as [string, ...string[]]),
  centre: z.string().max(120).optional().or(z.literal("")),
  pageUrl: z.string().max(500).optional().or(z.literal("")),
  description: z.string().trim().min(5).max(3000),
  contact: z.string().trim().max(200).optional().or(z.literal("")),
  site: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  if (!limiter("signal:" + cleClient(req), 8)) return NextResponse.json({ erreur: "Trop de signalements envoyés. Réessayez plus tard." }, { status: 429 });
  const data = schema.safeParse(await req.json().catch(() => null));
  if (!data.success) return NextResponse.json({ erreur: "Veuillez vérifier les champs du formulaire." }, { status: 400 });
  const d = data.data;
  const centre = d.centre ? await prisma.centre.findUnique({ where: { slug: d.centre } }) : null;
  await prisma.signalement.create({ data: { type: d.type, centreId: centre?.id, pageUrl: d.pageUrl || null, description: d.description, contact: d.contact || null } });
  return NextResponse.json({ ok: true });
}
