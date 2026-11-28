import { prisma } from "../prisma";
import type { Champ } from "./entites";

export async function resoudreOptions(champs: Champ[]): Promise<(Champ & { optionsResolues?: [string, string][] })[]> {
  return Promise.all(champs.map(async (c) => {
    if (c.type !== "select") return c;
    if (typeof c.options === "string") {
      const usage = c.options.split("-")[1];
      const cats = await prisma.categorie.findMany({ where: { usage }, orderBy: { ordre: "asc" } });
      return { ...c, optionsResolues: cats.map((x) => [x.slug, x.nom] as [string, string]) };
    }
    return { ...c, optionsResolues: c.options ?? [] };
  }));
}
