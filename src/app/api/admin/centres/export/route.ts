import Papa from "papaparse";
import { getUser } from "@/lib/auth";
import { peutLire } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const u = await getUser();
  if (!u || !peutLire(u.role, "centres")) return new Response("Non autorisé", { status: 403 });
  const c = await prisma.centre.findMany({ orderBy: [{ district: "asc" }, { ville: "asc" }] });
  const csv = Papa.unparse(c.map((x) => ({
    nom: x.nom, type: x.type, district: x.district, region: x.region, departement: x.departement, ville: x.ville, adresse: x.adresse,
    telephone: x.telephone ?? "", email: x.email ?? "", latitude: x.latitude, longitude: x.longitude, horaires: x.horaires ?? "", services: x.services.join(";"),
    cout: x.coutInfo ?? "", source: x.sourceVerification ?? "", statut: x.statut, publie: x.publie ? "oui" : "non",
    date_verification: x.dateVerification?.toISOString().slice(0, 10) ?? "",
  })), { delimiter: ";" });
  await prisma.auditLog.create({ data: { userId: u.id, userEmail: u.email, action: "export", entite: "centre" } });
  return new Response("﻿" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="centres-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
