"use client";

import { useState, useRef } from "react";
import { Upload, X, Palette, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface QrStyle {
  foregroundColor: string;
  backgroundColor: string;
  dotStyle: "square" | "rounded" | "dots";
  cornerStyle: "square" | "rounded" | "circle";
  logo?: string;
}

interface QrCustomizerProps {
  style: QrStyle;
  onChange: (style: QrStyle) => void;
}

const presetColors = [
  "#000000",
  "#1e40af",
  "#7c3aed",
  "#db2777",
  "#dc2626",
  "#ea580c",
  "#ca8a04",
  "#16a34a",
  "#0891b2",
  "#4f46e5",
];

export default function QrCustomizer({
  style,
  onChange,
}: QrCustomizerProps) {
  const [activeTab, setActiveTab] = useState<"colors" | "style" | "logo">(
    "colors"
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateStyle = (updates: Partial<QrStyle>) => {
    onChange({ ...style, ...updates });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateStyle({ logo: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    updateStyle({ logo: undefined });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const tabs = [
    { id: "colors" as const, label: "Couleurs", icon: Palette },
    { id: "style" as const, label: "Style", icon: RotateCcw },
    { id: "logo" as const, label: "Logo", icon: Upload },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
        Personnalisation
      </h3>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
              activeTab === tab.id
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Colors Tab */}
      {activeTab === "colors" && (
        <div className="animate-fade-in space-y-4">
          <div className="space-y-2">
            <Label className="text-sm text-slate-700">Couleur du QR</Label>
            <div className="flex flex-wrap gap-2">
              {presetColors.map((color) => (
                <button
                  key={color}
                  onClick={() => updateStyle({ foregroundColor: color })}
                  className={cn(
                    "h-8 w-8 rounded-full border-2 transition-all",
                    style.foregroundColor === color
                      ? "scale-110 border-slate-900"
                      : "border-transparent hover:scale-105"
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
              <div className="relative">
                <input
                  type="color"
                  value={style.foregroundColor}
                  onChange={(e) =>
                    updateStyle({ foregroundColor: e.target.value })
                  }
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-slate-200 p-0"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-slate-700">Couleur de fond</Label>
            <div className="flex gap-2">
              {["#ffffff", "#f8fafc", "#f1f5f9", "#e2e8f0"].map((color) => (
                <button
                  key={color}
                  onClick={() => updateStyle({ backgroundColor: color })}
                  className={cn(
                    "h-8 w-8 rounded-lg border-2 transition-all",
                    style.backgroundColor === color
                      ? "border-blue-500"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
              <input
                type="color"
                value={style.backgroundColor}
                onChange={(e) =>
                  updateStyle({ backgroundColor: e.target.value })
                }
                className="h-8 w-8 cursor-pointer rounded-lg border-2 border-slate-200 p-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Style Tab */}
      {activeTab === "style" && (
        <div className="animate-fade-in space-y-4">
          <div className="space-y-2">
            <Label className="text-sm text-slate-700">Style des points</Label>
            <div className="grid grid-cols-3 gap-2">
              {(["square", "rounded", "dots"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => updateStyle({ dotStyle: s })}
                  className={cn(
                    "rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all",
                    style.dotStyle === s
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  )}
                >
                  {s === "square"
                    ? "Carré"
                    : s === "rounded"
                      ? "Arrondi"
                      : "Points"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-slate-700">Style des coins</Label>
            <div className="grid grid-cols-3 gap-2">
              {(["square", "rounded", "circle"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => updateStyle({ cornerStyle: s })}
                  className={cn(
                    "rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all",
                    style.cornerStyle === s
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  )}
                >
                  {s === "square"
                    ? "Carré"
                    : s === "rounded"
                      ? "Arrondi"
                      : "Cercle"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Logo Tab */}
      {activeTab === "logo" && (
        <div className="animate-fade-in space-y-4">
          <div className="space-y-2">
            <Label className="text-sm text-slate-700">Logo central</Label>
            {style.logo ? (
              <div className="relative inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={style.logo}
                  alt="Logo"
                  className="h-20 w-20 rounded-lg border-2 border-slate-200 object-contain p-2"
                />
                <button
                  onClick={removeLogo}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition-transform hover:scale-110"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex h-20 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 transition-colors hover:border-blue-400 hover:bg-blue-50"
              >
                <Upload className="h-6 w-6 text-slate-400" />
                <span className="text-sm text-slate-500">
                  Uploader un logo
                </span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}