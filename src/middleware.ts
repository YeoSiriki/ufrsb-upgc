import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Protection en amont de l'espace d'administration (la vérification des rôles est refaite côté serveur)
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin/connexion")) return NextResponse.next();
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    if (pathname.startsWith("/api/admin")) return NextResponse.json({ erreur: "Non authentifié" }, { status: 401 });
    // Derrière un proxy, req.url peut porter l'hôte interne (localhost) : on préfère l'adresse publique déclarée
    return NextResponse.redirect(new URL("/admin/connexion", process.env.NEXTAUTH_URL || req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
