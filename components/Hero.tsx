"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-20 sm:px-6 lg:px-8">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute right-1/4 top-20 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
          <Sparkles className="h-4 w-4" />
          <span>100% Gratuit - Aucune inscription requise</span>
        </div>

        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Créez des QR codes{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            professionnels
          </span>{" "}
          en quelques secondes
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-600">
          Générez, personnalisez et téléchargez des QR codes gratuits pour votre
          site web, vos réseaux sociaux, cartes de visite, WiFi et bien plus
          encore.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-base font-semibold shadow-xl shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
            onClick={() =>
              document
                .getElementById("generator")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Créer un QR code
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 text-base font-semibold"
          >
            Voir les exemples
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-200 pt-8">
          {[
            { value: "10M+", label: "QR codes créés" },
            { value: "16", label: "Types disponibles" },
            { value: "100%", label: "Gratuit" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
