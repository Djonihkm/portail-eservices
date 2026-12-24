"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const isDisabled = !email || !password || loading;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message ?? "Une erreur est survenue");
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Impossible de joindre le serveur. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      {/* onSubmit : appelle handleSubmit au clic sur le bouton ou à la touche Entrée.
          Utiliser <form> garde ce comportement clavier gratuitement. */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow"
      >
        <h1 className="text-xl font-semibold text-slate-900">Connexion</h1>

        <div className="space-y-1">
          {/* htmlFor doit être identique à l'id du champ.
              Les lecteurs d'écran annoncent ainsi le nom du champ. */}
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          {/* value + onChange : le champ est "contrôlé" par React.
              Chaque frappe met à jour l'état email. */}
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="password"
            className="text-sm font-medium text-slate-700"
          >
            Mot de passe
          </label>
          {/* type="password" masque les caractères saisis. */}
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>

        {/* aria-live="polite" : un lecteur d'écran annonce le message dès qu'il apparaît.
            min-h-5 réserve la place pour éviter que le formulaire ne saute. */}
        <div aria-live="polite" className="min-h-5 text-sm text-red-700">
          {error}
        </div>

        {/* disabled : le bouton n'est plus cliquable quand isDisabled est vrai.
            Le texte change selon loading (condition ? si vrai : si faux). */}
        <button
          type="submit"
          disabled={isDisabled}
          className="w-full cursor-pointer rounded-lg bg-slate-900 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
