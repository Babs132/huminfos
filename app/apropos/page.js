import Heading from "../../components/Heading";

export default function AproposPage() {
  return (
    <div className="py-10 max-w-3xl mx-auto">
      <Heading title="À propos de Huminfos" />
      <div className="prose lg:prose-xl text-slate-600 space-y-6">
        <p>
          Huminfos est une plateforme indépendante née de la volonté de rendre l'information humanitaire accessible à tous.
        </p>
        <p>
          En utilisant les données de <strong>ReliefWeb (ONU)</strong>, nous centralisons les rapports de crise pour offrir une vue d'ensemble transparente sur les urgences mondiales.
        </p>
        <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
          <p className="text-red-800 font-medium m-0">
            "Le numérique doit être un levier pour l'action humanitaire."
          </p>
        </div>
      </div>
    </div>
  );
}