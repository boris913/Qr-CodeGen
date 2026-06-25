import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: { default: "QR Studio — Create Beautiful QR Codes", template: "%s | QR Studio" },
  description: "Design stunning, personalized QR codes in seconds. No signup required. Free forever.",
  keywords: ["QR code generator", "custom QR code", "free QR code", "QR code design", "branded QR code"],
  authors: [{ name: "QR Studio" }],
  creator: "QR Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://qrstudio.app",
    siteName: "QR Studio",
    title: "QR Studio — Create Beautiful QR Codes",
    description: "Design stunning, personalized QR codes in seconds. No signup required.",
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Studio — Create Beautiful QR Codes",
    description: "Design stunning, personalized QR codes in seconds. No signup required.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.svg", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#007AFF" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}