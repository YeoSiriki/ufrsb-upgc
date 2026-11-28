import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const fixes = ["", "/comprendre", "/prevention", "/depistage", "/centres", "/traitement", "/mythes-et-realites", "/jeunes", "/temoignages", "/actualites", "/realisations", "/1er-decembre", "/programme", "/ressources", "/faq", "/quiz", "/simulateur", "/a-propos", "/contact", "/confidentialite"];
  const [articles, centres, pages, realisations] = await Promise.all([
    prisma.article.findMany({ where: { statut: "PUBLIE" }, select: { slug: true, updatedAt: true } }),
    prisma.centre.findMany({ where: { publie: true, statut: "VERIFIE" }, select: { slug: true, updatedAt: true } }),
    prisma.page.findMany({ where: { statut: "PUBLIE" }, select: { slug: true, updatedAt: true } }),
    prisma.realisation.findMany({ where: { statut: "PUBLIE" }, select: { slug: true, updatedAt: true } }),
  ]).catch(() => [[], [], [], []] as const);
  return [
    ...fixes.map((f) => ({ url: base + f, changeFrequency: "weekly" as const })),
    ...articles.map((a) => ({ url: `${base}/actualites/${a.slug}`, lastModified: a.updatedAt })),
    ...centres.map((c) => ({ url: `${base}/centres/${c.slug}`, lastModified: c.updatedAt })),
    ...pages.map((p) => ({ url: `${base}/pages/${p.slug}`, lastModified: p.updatedAt })),
    ...realisations.map((r) => ({ url: `${base}/realisations/${r.slug}`, lastModified: r.updatedAt })),
  ];
}
