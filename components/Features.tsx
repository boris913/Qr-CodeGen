"use client";

import {
  Palette,
  Download,
  Pencil,
  Shield,
  Zap,
  Globe,
  Smartphone,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Personnalisation complète",
    description:
      "Choisissez vos couleurs, ajoutez votre logo et adaptez le style à votre identité de marque.",
  },
  {
    icon: Download,
    title: "Téléchargement multiple",
    description:
      "Exportez vos QR codes en PNG ou JPG avec une résolution optimale pour l'impression.",
  },
  {
    icon: Pencil,
    title: "QR codes dynamiques",
    description:
      "Modifiez le contenu de votre QR code à tout moment sans avoir à le réimprimer.",
  },
  {
    icon: Shield,
    title: "Sécurisé & fiable",
    description:
      "Vos données sont traitées localement dans votre navigateur. Aucune donnée stockée sur nos serveurs.",
  },
  {
    icon: Zap,
    title: "Génération instantanée",
    description:
      "Créez votre QR code en temps réel avec un aperçu immédiat et des mises à jour instantanées.",
  },
  {
    icon: Globe,
    title: "Multilingue",
    description:
      "Interface disponible en français, anglais et plusieurs autres langues.",
  },
  {
    icon: Smartphone,
    title: "Compatible tous appareils",
    description:
      "Vos QR codes fonctionnent parfaitement sur iPhone, Android et tous les lecteurs QR.",
  },
  {
    icon: BarChart3,
    title: "Statistiques (Pro)",
    description:
      "Suivez les scans, la localisation et les performances de vos QR codes dynamiques.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Fonctionnalités puissantes
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Tout ce dont vous avez besoin pour créer des QR codes professionnels
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 transition-colors group-hover:from-blue-600 group-hover:to-indigo-600">
              <feature.icon className="h-6 w-6 text-blue-600 transition-colors group-hover:text-white" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-900">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}