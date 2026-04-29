import type { Metadata, Viewport } from "next";
import { Outfit, Inter_Tight, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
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
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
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
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/25">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
