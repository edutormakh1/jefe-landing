export const defaultLocale = "es-AR" as const;

export const locales = ["es-AR", "en"] as const;

export type Locale = (typeof locales)[number];

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const SITE_URL = "https://jefe.app";
export const SITE_NAME = "Jefe";

type LocaleSiteConfig = {
  readonly ogLocale: string;
  readonly lang: string;
  readonly title: { readonly default: string; readonly template: string };
  readonly description: string;
  readonly ogDescription: string;
  readonly keywords: readonly string[];
};

export const localeSiteConfig: Record<Locale, LocaleSiteConfig> = {
  "es-AR": {
    ogLocale: "es_AR",
    lang: "es-AR",
    title: {
      default: "Jefe — Inteligencia que opera tu restaurante",
      template: "%s · Jefe",
    },
    description:
      "Tomá pedidos por WhatsApp en piloto automático. Tu propio canal de delivery, sin comisiones, integrado a tu cocina y potenciado por IA.",
    ogDescription:
      "Tomá pedidos por WhatsApp en piloto automático. Tu propio canal de delivery, sin comisiones.",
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
  },
  en: {
    ogLocale: "en_US",
    lang: "en",
    title: {
      default: "Jefe — Intelligence that runs your restaurant",
      template: "%s · Jefe",
    },
    description:
      "Take orders via WhatsApp on autopilot. Your own delivery channel, commission-free, integrated with your kitchen and powered by AI.",
    ogDescription:
      "Take orders via WhatsApp on autopilot. Your own delivery channel, commission-free.",
    keywords: [
      "commission-free delivery",
      "WhatsApp orders",
      "AI restaurant agent",
      "restaurant POS",
      "food ERP",
      "Jefe",
      "online restaurant store",
      "Rappi PedidosYa alternative",
    ],
  },
};
