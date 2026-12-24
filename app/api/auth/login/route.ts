import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  // On lit les identifiants attendus depuis les variables d'environnement.
  // Ces valeurs viennent de .env.local et n'apparaissent plus dans le code.
  const expectedEmail = process.env.DEMO_EMAIL;
  const expectedPassword = process.env.DEMO_PASSWORD;
  const sessionToken = process.env.SESSION_TOKEN;

  // Si une variable manque, c'est une erreur de configuration du serveur.
  // On répond 500 (erreur serveur) plutôt que de laisser passer n'importe qui.
  if (!expectedEmail || !expectedPassword || !sessionToken) {
    return NextResponse.json(
      { message: "Configuration serveur manquante" },
      { status: 500 }
    );
  }

  // Comparaison avec les valeurs du fichier .env.local.
  // Le message reste générique pour ne pas révéler ce qui est faux.
  if (email !== expectedEmail || password !== expectedPassword) {
    return NextResponse.json(
      { message: "Email ou mot de passe incorrect" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ ok: true });

  // Le cookie utilise maintenant la valeur venant de l'environnement.
  response.cookies.set("session", sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 30,
  });

  return response;
}