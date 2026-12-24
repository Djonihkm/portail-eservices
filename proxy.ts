// NextResponse : permet de laisser passer ou de rediriger la requête.
// NextRequest : type TypeScript décrivant la requête reçue.
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const session = request.cookies.get("session")?.value;

  // La session est valide si le cookie existe et correspond à la valeur attendue.
  // Un cookie inventé avec une mauvaise valeur sera refusé.
  const isLoggedIn = session !== undefined && session === process.env.SESSION_TOKEN;

  // On récupère le chemin demandé, par exemple "/dashboard" ou "/login".
  const { pathname } = request.nextUrl;

  // Page protégée sans session valide : retour à la page de connexion.
  // new URL(..., request.url) construit une adresse complète pour la redirection.
  if (pathname.startsWith("/dashboard") && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Déjà connecté et demande /login : on l'envoie directement au tableau de bord.
  if (pathname === "/login" && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Dans tous les autres cas, la requête continue normalement.
  return NextResponse.next();
}

// Le matcher limite le proxy à ces chemins.
// ":path*" signifie "ce chemin et tout ce qui se trouve en dessous".
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};