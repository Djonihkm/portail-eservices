// NextResponse : permet de construire la réponse et de modifier les cookies.
import { NextResponse } from "next/server";

// Répond aux requêtes POST envoyées à /api/auth/logout.
// POST car l'action modifie l'état de la session.
export async function POST() {
  const response = NextResponse.json({ ok: true });

  // On réécrit le cookie "session" avec une valeur vide et maxAge à 0.
  // Le navigateur le supprime immédiatement.
  response.cookies.set("session", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}