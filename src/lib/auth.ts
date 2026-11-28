import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import type { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";
import { peutEcrire, peutLire, type Module } from "./permissions";

// Limitation simple des tentatives de connexion (mémoire du processus)
const tentatives = new Map<string, { n: number; t: number }>();

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin/connexion" },
  providers: [
    CredentialsProvider({
      name: "Identifiants",
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Mot de passe", type: "password" } },
      async authorize(creds) {
        const email = (creds?.email || "").toLowerCase().trim();
        const password = creds?.password || "";
        if (!email || !password) return null;
        const t = tentatives.get(email);
        if (t && t.n >= 5 && Date.now() - t.t < 15 * 60 * 1000) throw new Error("Trop de tentatives. Réessayez dans 15 minutes.");
        const user = await prisma.user.findUnique({ where: { email } });
        const ok = user && user.actif && (await bcrypt.compare(password, user.passwordHash));
        if (!ok) {
          tentatives.set(email, { n: (t && Date.now() - t.t < 15 * 60 * 1000 ? t.n : 0) + 1, t: Date.now() });
          return null;
        }
        tentatives.delete(email);
        await prisma.user.update({ where: { id: user.id }, data: { derniereConnexion: new Date() } });
        await prisma.auditLog.create({ data: { userId: user.id, userEmail: user.email, action: "connexion", entite: "session" } });
        return { id: user.id, email: user.email, name: user.nom, role: user.role } as never;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as unknown as { role: Role }).role;
        token.uid = (user as unknown as { id: string }).id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as SessionUser).role = token.role as Role;
        (session.user as SessionUser).id = token.uid as string;
      }
      return session;
    },
  },
};

export type SessionUser = { id: string; email: string; name: string; role: Role };

export async function getUser(): Promise<SessionUser | null> {
  const s = await getServerSession(authOptions);
  if (!s?.user) return null;
  const u = s.user as SessionUser;
  // Vérifie que le compte est toujours actif et récupère le rôle à jour
  const db = await prisma.user.findUnique({ where: { id: u.id } });
  if (!db || !db.actif) return null;
  return { id: db.id, email: db.email, name: db.nom, role: db.role };
}

export async function exigerLecture(m: Module) {
  const u = await getUser();
  if (!u) redirect("/admin/connexion");
  if (!peutLire(u.role, m)) redirect("/admin?refus=1");
  return u;
}

export async function exigerEcriture(m: Module) {
  const u = await getUser();
  if (!u || !peutEcrire(u.role, m)) throw new Error("Action non autorisée pour votre rôle.");
  return u;
}

export async function journaliser(u: SessionUser | null, action: string, entite: string, entiteId?: string, details?: unknown) {
  await prisma.auditLog.create({
    data: { userId: u?.id, userEmail: u?.email, action, entite, entiteId, details: details as never },
  });
}
