export const integrationsContent = {
  eyebrow: "Native integrations",
  title: {
    text: "Connected to the tools you {highlight} use.",
    highlight: "already",
  },
  description:
    "Synced with your ERP, POS and payment methods. Your catalog in one place, no double entry, no inconsistencies.",
  badges: ["REST · Webhooks", "Real-time sync", "Zero double entry", "Reconciled at close"],
} as const;

export const INTEGRATIONS = [
  { name: "WhatsApp", src: "/integrations/whatsapp.webp", h: 36 },
  { name: "Mercado Pago", src: "/integrations/mercadopago.png", h: 28 },
  { name: "Rappi", src: "/integrations/rappi.png", h: 36 },
  { name: "PedidosYa", src: "/integrations/peya.png", h: 36 },
  { name: "Bistrosoft", src: "/integrations/bistrosoft.svg", h: 38 },
  { name: "Maxirest", src: "/integrations/maxirest.jpeg", h: 36 },
  { name: "Fudo", src: "/integrations/fudo.png", h: 26 },
] as const;
