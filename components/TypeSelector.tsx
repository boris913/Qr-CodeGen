"use client";

import {
  Globe,
  FileText,
  Image,
  Video,
  Contact,
  Wifi,
  UtensilsCrossed,
  Briefcase,
  Music,
  List,
  Smartphone,
  Ticket,
  MessageCircle,
  Instagram,
  Facebook,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type QrType =
  | "url"
  | "pdf"
  | "image"
  | "video"
  | "vcard"
  | "wifi"
  | "menu"
  | "business"
  | "mp3"
  | "links"
  | "app"
  | "coupon"
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "social";

interface TypeSelectorProps {
  selectedType: QrType;
  onSelect: (type: QrType) => void;
}

const types: {
  id: QrType;
  label: string;
  icon: React.ElementType;
  color: string;
}[] = [
  {
    id: "url",
    label: "Site Web",
    icon: Globe,
    color: "text-blue-600 bg-blue-50 border-blue-200",
  },
  {
    id: "pdf",
    label: "PDF",
    icon: FileText,
    color: "text-red-600 bg-red-50 border-red-200",
  },
  {
    id: "image",
    label: "Image",
    icon: Image,
    color: "text-purple-600 bg-purple-50 border-purple-200",
  },
  {
    id: "video",
    label: "Vidéo",
    icon: Video,
    color: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    id: "vcard",
    label: "e-Carte",
    icon: Contact,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    id: "wifi",
    label: "WiFi",
    icon: Wifi,
    color: "text-cyan-600 bg-cyan-50 border-cyan-200",
  },
  {
    id: "menu",
    label: "Menu",
    icon: UtensilsCrossed,
    color: "text-orange-600 bg-orange-50 border-orange-200",
  },
  {
    id: "business",
    label: "Business",
    icon: Briefcase,
    color: "text-slate-600 bg-slate-50 border-slate-200",
  },
  {
    id: "mp3",
    label: "MP3",
    icon: Music,
    color: "text-pink-600 bg-pink-50 border-pink-200",
  },
  {
    id: "links",
    label: "Liens",
    icon: List,
    color: "text-teal-600 bg-teal-50 border-teal-200",
  },
  {
    id: "app",
    label: "App",
    icon: Smartphone,
    color: "text-indigo-600 bg-indigo-50 border-indigo-200",
  },
  {
    id: "coupon",
    label: "Coupon",
    icon: Ticket,
    color: "text-amber-600 bg-amber-50 border-amber-200",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    color: "text-green-600 bg-green-50 border-green-200",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: Instagram,
    color: "text-fuchsia-600 bg-fuchsia-50 border-fuchsia-200",
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook,
    color: "text-blue-700 bg-blue-50 border-blue-300",
  },
  {
    id: "social",
    label: "Social",
    icon: Share2,
    color: "text-violet-600 bg-violet-50 border-violet-200",
  },
];

export default function TypeSelector({
  selectedType,
  onSelect,
}: TypeSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
        Type de QR Code
      </h3>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-6">
        {types.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => onSelect(type.id)}
              className={cn(
                "group flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all duration-200",
                isSelected
                  ? "border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                  isSelected
                    ? type.color.split(" ").slice(1).join(" ")
                    : "bg-slate-100"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isSelected
                      ? type.color.split(" ")[0]
                      : "text-slate-500"
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-xs font-medium transition-colors",
                  isSelected ? "text-blue-700" : "text-slate-600"
                )}
              >
                {type.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}