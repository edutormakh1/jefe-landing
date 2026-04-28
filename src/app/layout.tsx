import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://jefe.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jefe — Inteligencia que opera tu restaurante",
    template: "%s · Jefe",
  },
  description:
    "Tomá pedidos por WhatsApp en piloto automático. Tu propio canal de delivery, sin comisiones, integrado a tu cocina y potenciado por IA.",
  keywords: [
    "delivery sin comisiones",
    "pedidos por WhatsApp",
    "agente IA restaurante",
    "POS restaurante",
    "ERP food",
    "Jefe",
    "tienda online restaurante",
    "alternativa Rappi PedidosYa",
  ],
  authors: [{ name: "Jefe" }],
  creator: "Jefe",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Jefe",
    title: "Jefe — Inteligencia que opera tu restaurante",
    description:
      "Tomá pedidos por WhatsApp en piloto automático. Tu propio canal de delivery, sin comisiones.",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "Jefe — Inteligencia que opera tu restaurante",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jefe — Inteligencia que opera tu restaurante",
    description:
      "Tomá pedidos por WhatsApp en piloto automático. Tu canal propio, sin comisiones.",
    images: ["/og/default.png"],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#1F1F1F" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${serif.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/25">
        {children}
      </body>
    </html>
  );
}
