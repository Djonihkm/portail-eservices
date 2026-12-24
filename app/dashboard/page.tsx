// Import du bouton client dans une page serveur : c'est autorisé.
import LogoutButton from "./logout-button";

export default function DashboardPage() {
  return (
    <main className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tableau de bord</h1>
        <LogoutButton />
      </div>
    </main>
  );
}
