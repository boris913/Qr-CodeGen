"use client";

import { useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import TypeSelector, { type QrType } from "./TypeSelector";
import QrCustomizer, { type QrStyle } from "./QrCustomizer";
import QrPreview from "./QrPreview";

// Type-specific form configurations
const typeConfigs: Record<
  QrType,
  {
    fields: {
      name: string;
      label: string;
      placeholder: string;
      type?: string;
    }[];
  }
> = {
  url: {
    fields: [
      { name: "url", label: "URL du site", placeholder: "https://exemple.com" },
    ],
  },
  pdf: {
    fields: [
      {
        name: "url",
        label: "Lien PDF",
        placeholder: "https://exemple.com/document.pdf",
      },
    ],
  },
  image: {
    fields: [
      {
        name: "url",
        label: "Lien de l'image",
        placeholder: "https://exemple.com/image.jpg",
      },
    ],
  },
  video: {
    fields: [
      {
        name: "url",
        label: "Lien vidéo (YouTube, Vimeo...)",
        placeholder: "https://youtube.com/watch?v=...",
      },
    ],
  },
  vcard: {
    fields: [
      { name: "firstName", label: "Prénom", placeholder: "Jean" },
      { name: "lastName", label: "Nom", placeholder: "Dupont" },
      {
        name: "phone",
        label: "Téléphone",
        placeholder: "+33 6 12 34 56 78",
      },
      {
        name: "email",
        label: "Email",
        placeholder: "jean.dupont@email.com",
      },
      { name: "company", label: "Entreprise", placeholder: "Ma Société" },
      {
        name: "website",
        label: "Site web",
        placeholder: "https://exemple.com",
      },
    ],
  },
  wifi: {
    fields: [
      {
        name: "ssid",
        label: "Nom du réseau (SSID)",
        placeholder: "MonWiFi",
      },
      {
        name: "password",
        label: "Mot de passe",
        placeholder: "••••••••",
        type: "password",
      },
    ],
  },
  menu: {
    fields: [
      {
        name: "url",
        label: "Lien du menu",
        placeholder: "https://restaurant.com/menu",
      },
    ],
  },
  business: {
    fields: [
      {
        name: "name",
        label: "Nom de l'entreprise",
        placeholder: "Ma Société",
      },
      {
        name: "address",
        label: "Adresse",
        placeholder: "123 Rue Principale, Paris",
      },
      {
        name: "phone",
        label: "Téléphone",
        placeholder: "+33 1 23 45 67 89",
      },
      {
        name: "website",
        label: "Site web",
        placeholder: "https://exemple.com",
      },
    ],
  },
  mp3: {
    fields: [
      {
        name: "url",
        label: "Lien audio",
        placeholder: "https://exemple.com/audio.mp3",
      },
    ],
  },
  links: {
    fields: [
      {
        name: "url",
        label: "Page de liens",
        placeholder: "https://linktr.ee/...",
      },
    ],
  },
  app: {
    fields: [
      {
        name: "appStore",
        label: "App Store",
        placeholder: "https://apps.apple.com/...",
      },
      {
        name: "playStore",
        label: "Play Store",
        placeholder: "https://play.google.com/...",
      },
    ],
  },
  coupon: {
    fields: [
      { name: "code", label: "Code promo", placeholder: "PROMO20" },
      {
        name: "url",
        label: "Lien (optionnel)",
        placeholder: "https://exemple.com/offre",
      },
    ],
  },
  whatsapp: {
    fields: [
      {
        name: "phone",
        label: "Numéro WhatsApp",
        placeholder: "+33 6 12 34 56 78",
      },
      {
        name: "message",
        label: "Message pré-rempli",
        placeholder: "Bonjour, je suis intéressé par...",
      },
    ],
  },
  instagram: {
    fields: [
      {
        name: "username",
        label: "Nom d'utilisateur",
        placeholder: "moncompte",
      },
    ],
  },
  facebook: {
    fields: [
      {
        name: "url",
        label: "Lien Facebook",
        placeholder: "https://facebook.com/...",
      },
    ],
  },
  social: {
    fields: [
      {
        name: "url",
        label: "Lien page sociale",
        placeholder: "https://...",
      },
    ],
  },
};

export default function QrGenerator() {
  const [selectedType, setSelectedType] = useState<QrType>("url");
  const [formData, setFormData] = useState<Record<string, string>>({
    url: "https://exemple.com",
  });
  const [qrData, setQrData] = useState("https://exemple.com");
  const [qrStyle, setQrStyle] = useState<QrStyle>({
    foregroundColor: "#000000",
    backgroundColor: "#ffffff",
    dotStyle: "square",
    cornerStyle: "square",
  });

  const handleTypeChange = (type: QrType) => {
    setSelectedType(type);
    const config = typeConfigs[type];
    const newFormData: Record<string, string> = {};
    config.fields.forEach((field) => {
      newFormData[field.name] = "";
    });
    setFormData(newFormData);
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateQrData = useCallback(() => {
    const values = formData;

    switch (selectedType) {
      case "url":
      case "pdf":
      case "image":
      case "video":
      case "menu":
      case "mp3":
      case "facebook":
      case "social":
        return values.url || "https://exemple.com";

      case "vcard": {
        const vcard = [
          "BEGIN:VCARD",
          "VERSION:3.0",
          `FN:${values.firstName || ""} ${values.lastName || ""}`,
          `N:${values.lastName || ""};${values.firstName || ""};;;`,
          `TEL;TYPE=CELL:${values.phone || ""}`,
          `EMAIL:${values.email || ""}`,
          `ORG:${values.company || ""}`,
          `URL:${values.website || ""}`,
          "END:VCARD",
        ].join("\n");
        return vcard;
      }

      case "wifi": {
        return `WIFI:S:${values.ssid || ""};T:WPA;P:${values.password || ""};;`;
      }

      case "business": {
        const biz = [
          "BEGIN:VCARD",
          "VERSION:3.0",
          `FN:${values.name || ""}`,
          `N:${values.name || ""};;;`,
          `ADR:;;${values.address || ""};;;;`,
          `TEL:${values.phone || ""}`,
          `URL:${values.website || ""}`,
          "END:VCARD",
        ].join("\n");
        return biz;
      }

      case "links":
        return values.url || "https://exemple.com";

      case "app": {
        return (
          values.appStore ||
          values.playStore ||
          "https://exemple.com"
        );
      }

      case "coupon":
        return (
          values.url ||
          `https://exemple.com?code=${values.code || ""}`
        );

      case "whatsapp": {
        const phone = (values.phone || "").replace(/\D/g, "");
        const msg = encodeURIComponent(values.message || "");
        return `https://wa.me/${phone}${msg ? `?text=${msg}` : ""}`;
      }

      case "instagram":
        return `https://instagram.com/${values.username || ""}`;

      default:
        return "https://exemple.com";
    }
  }, [selectedType, formData]);

  const handleGenerate = () => {
    setQrData(generateQrData());
  };

  const config = typeConfigs[selectedType];

  return (
    <section id="generator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Générez votre QR code
        </h2>
        <p className="mt-2 text-slate-600">
          Choisissez un type, remplissez les informations et personnalisez votre
          QR code
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Panel - Type & Form */}
        <div className="space-y-6 lg:col-span-7">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="space-y-6 p-6">
              <TypeSelector
                selectedType={selectedType}
                onSelect={handleTypeChange}
              />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Informations
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {config.fields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <Label
                        htmlFor={field.name}
                        className="text-sm text-slate-700"
                      >
                        {field.label}
                      </Label>
                      <Input
                        id={field.name}
                        type={field.type || "text"}
                        placeholder={field.placeholder}
                        value={formData[field.name] || ""}
                        onChange={(e) =>
                          handleInputChange(field.name, e.target.value)
                        }
                        className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <QrCustomizer style={qrStyle} onChange={setQrStyle} />

              <Button
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 py-6 text-base font-semibold shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
              >
                Générer le QR Code
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <Card className="border-slate-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="mb-6 text-center text-lg font-semibold text-slate-900">
                  Aperçu
                </h3>
                <QrPreview
                  data={qrData}
                  type={selectedType}
                  style={qrStyle}
                />
              </CardContent>
            </Card>

            {/* Quick tips */}
            <div className="mt-6 rounded-xl bg-blue-50 p-4">
              <h4 className="mb-2 text-sm font-semibold text-blue-900">
                Conseils d&apos;utilisation
              </h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Testez toujours votre QR code avant impression</li>
                <li>
                  • Utilisez un contraste élevé pour une meilleure lisibilité
                </li>
                <li>• Gardez une marge blanche autour du QR code</li>
                <li>• Téléchargez en PNG pour une qualité maximale</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
