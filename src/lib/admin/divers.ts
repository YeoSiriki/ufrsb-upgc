"use server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { z } from "zod";
import type { Role } from "@prisma/client";
import { prisma } from "../prisma";
import { exigerEcriture, journaliser } from "../auth";
import { DOSSIER_FICHIERS, fichiersUtilises, nomSur } from "../fichiers";
import { ligneDerouleValide, lireLigne } from "../programme";
import type { EtatFormulaire } from "./actions";

// Onglet « Programme du jour » : enregistre le déroulé horaire d'un événement, classé par heure
export async function enregistrerDeroule(id: string, _e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("evenements"); } catch (e) { return { erreur: (e as Error).message }; }
  const lignes = String(f.get("deroule") ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const invalides = lignes.filter((l) => { const x = lireLigne(l); return !ligneDerouleValide(l) || (x.fin !== "" && x.fin <= x.debut); });
  if (invalides.length) return { erreur: `Ligne(s) à corriger : ${invalides.join(" ; ")}` };
  if (!(await prisma.evenement.findUnique({ where: { id }, select: { id: true } }))) return { erreur: "Événement introuvable." };
  const deroule = [...lignes].sort((a, b) => lireLigne(a).debut.localeCompare(lireLigne(b).debut));
  await prisma.evenement.update({ where: { id }, data: { deroule } });
  await journaliser(u, "modification", "evenement", id, { deroule: `${deroule.length} activité(s)` });
  revalidatePath("/", "layout");
  return { ok: "Programme enregistré. Il est visible sur le site." };
}

export async function traiterSignalement(id: string, f: FormData) {
  const u = await exigerEcriture("signalements");
  const statut = String(f.get("statut")) as "EN_ATTENTE" | "EN_COURS" | "TRAITE" | "REJETE";
  if (!["EN_ATTENTE", "EN_COURS", "TRAITE", "REJETE"].includes(statut)) return;
  await prisma.signalement.update({ where: { id }, data: { statut, reponseInterne: String(f.get("reponseInterne") || "") || null, traitePar: u.name } });
  await journaliser(u, "traitement", "signalement", id, { statut });
  revalidatePath("/admin/signalements");
}

export async function marquerMessage(id: string, lu: boolean) {
  const u = await exigerEcriture("messages");
  await prisma.messageContact.update({ where: { id }, data: { lu } });
  await journaliser(u, lu ? "lecture" : "non-lu", "message", id);
  revalidatePath("/admin/messages");
}
export async function supprimerMessage(id: string) {
  const u = await exigerEcriture("messages");
  await prisma.messageContact.delete({ where: { id } });
  await journaliser(u, "suppression", "message", id);
  revalidatePath("/admin/messages");
}

const ROLES = ["ADMIN", "EDITEUR", "SCIENTIFIQUE", "GESTIONNAIRE"] as const;
const mdp = z.string().min(10, "Le mot de passe doit contenir au moins 10 caractères.").regex(/[A-Za-z]/, "Le mot de passe doit contenir une lettre.").regex(/\d/, "Le mot de passe doit contenir un chiffre.");

export async function creerUtilisateur(_e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("utilisateurs"); } catch (e) { return { erreur: (e as Error).message }; }
  const p = z.object({ email: z.string().trim().toLowerCase().email(), nom: z.string().trim().min(2).max(100), role: z.enum(ROLES), password: mdp }).safeParse(Object.fromEntries(f));
  if (!p.success) return { erreur: p.error.issues.map((i) => i.message).join(" ") };
  if (await prisma.user.findUnique({ where: { email: p.data.email } })) return { erreur: "Un compte existe déjà avec cette adresse." };
  const n = await prisma.user.create({ data: { email: p.data.email, nom: p.data.nom, role: p.data.role, passwordHash: await bcrypt.hash(p.data.password, 12) } });
  await journaliser(u, "creation", "utilisateur", n.id, { email: n.email, role: n.role });
  revalidatePath("/admin/utilisateurs");
  return { ok: `Compte créé pour ${n.email}. Transmettez le mot de passe de manière sécurisée.` };
}

export async function modifierUtilisateur(id: string, _e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("utilisateurs"); } catch (e) { return { erreur: (e as Error).message }; }
  const role = String(f.get("role")) as Role;
  const actif = f.get("actif") === "on";
  const password = String(f.get("password") || "");
  if (!ROLES.includes(role as never)) return { erreur: "Rôle invalide." };
  if (id === u.id && (!actif || role !== "ADMIN")) return { erreur: "Vous ne pouvez pas retirer vos propres droits d'administrateur ni désactiver votre compte." };
  const data: Record<string, unknown> = { role, actif, nom: String(f.get("nom") || "").trim() || undefined };
  if (password) {
    const p = mdp.safeParse(password);
    if (!p.success) return { erreur: p.error.issues[0].message };
    data.passwordHash = await bcrypt.hash(password, 12);
  }
  await prisma.user.update({ where: { id }, data });
  await journaliser(u, "modification", "utilisateur", id, { role, actif, motDePasseChange: !!password });
  revalidatePath("/admin/utilisateurs");
  return { ok: "Compte mis à jour." };
}

export async function changerMonMotDePasse(_e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  const { getUser } = await import("../auth");
  const u = await getUser();
  if (!u) return { erreur: "Session expirée." };
  const db = await prisma.user.findUniqueOrThrow({ where: { id: u.id } });
  if (!(await bcrypt.compare(String(f.get("actuel") || ""), db.passwordHash))) return { erreur: "Mot de passe actuel incorrect." };
  const p = mdp.safeParse(String(f.get("nouveau") || ""));
  if (!p.success) return { erreur: p.error.issues[0].message };
  await prisma.user.update({ where: { id: u.id }, data: { passwordHash: await bcrypt.hash(p.data, 12) } });
  await journaliser(u, "changement-mot-de-passe", "utilisateur", u.id);
  return { ok: "Mot de passe modifié." };
}

export async function enregistrerParametres(_e: EtatFormulaire, f: FormData): Promise<EtatFormulaire> {
  let u;
  try { u = await exigerEcriture("parametres"); } catch (e) { return { erreur: (e as Error).message }; }
  // Les liens des réseaux sont affichés tels quels : uniquement des adresses https (ou vide pour masquer)
  for (const [cle, valeur] of f.entries()) {
    const v = String(valeur).trim();
    if (cle.startsWith("p_reseau_") && v && !/^https:\/\/[^\s"<>]+$/.test(v)) return { erreur: `Lien invalide pour ${cle.slice(9)} : il doit commencer par https:// et ne pas contenir d'espace.` };
  }
  for (const [cle, valeur] of f.entries()) {
    if (!cle.startsWith("p_")) continue;
    const k = cle.slice(2);
    await prisma.parametre.upsert({ where: { cle: k }, update: { valeur: String(valeur).slice(0, 2000) }, create: { cle: k, valeur: String(valeur).slice(0, 2000) } });
  }
  await journaliser(u, "modification", "parametres");
  revalidatePath("/", "layout");
  return { ok: "Paramètres enregistrés." };
}

// Fichier envoyé qui n'illustre plus aucune publication (photo retirée, essai…)
export async function supprimerFichier(nom: string) {
  const u = await exigerEcriture("fichiers");
  if (!nomSur(nom) || (await fichiersUtilises()).has(nom)) return;
  await unlink(path.join(DOSSIER_FICHIERS, nom)).catch(() => {});
  await journaliser(u, "suppression", "fichier", nom);
  revalidatePath("/admin/fichiers");
}

export async function purgerMessagesAnciens() {
  // Conservation limitée : 12 mois maximum
  await prisma.messageContact.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 365 * 864e5) } } });
}

