// Composant client : il réagit au clic et utilise le routeur.
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  // loading évite un double clic pendant la requête.
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      // On appelle la route de déconnexion. Le navigateur supprime le cookie.
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      // Dans tous les cas, on retourne à la connexion.
      // router.refresh() vide le cache de Next.js pour ne pas garder d'anciennes données.
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="cursor-pointer text-white bg-red-500 hover:bg-red-600 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 disabled:opacity-50"
    >
      {loading ? "Déconnexion..." : "Se déconnecter"}
    </button>
  );
}