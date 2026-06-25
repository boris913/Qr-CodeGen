"use client";

import { QrCode, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600">
                <QrCode className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">
                QR<span className="text-blue-600">Gen</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-600">
              La solution moderne et gratuite pour créer des QR codes
              personnalisés pour tous vos besoins professionnels et personnels.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Types de QR
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Site Web
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Carte de visite
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  WiFi
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Réseaux sociaux
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Entreprise
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Légal
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Conditions d&apos;utilisation
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-blue-600">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © 2026 QRGen. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            Fait avec{" "}
            <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> par Baudouin_dev
          </p>
        </div>
      </div>
    </footer>
  );
}