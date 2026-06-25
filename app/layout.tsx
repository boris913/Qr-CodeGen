import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QR Code Generator - Créez des QR codes gratuits et personnalisés",
  description:
    "Générez des QR codes gratuits pour votre site web, PDF, images, vidéos, cartes de visite, WiFi et plus encore. Personnalisez les couleurs, ajoutez votre logo et téléchargez en haute qualité.",
  keywords: [
    "QR code",
    "générateur QR",
    "QR code gratuit",
    "QR code personnalisé",
    "QR code site web",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}