export const integrationsContent = {
  eyebrow: "Integraciones nativas",
  title: {
    text: "Conectado a las herramientas que {highlight} usás.",
    highlight: "ya",
  },
  description:
    "Sincronizado con tu ERP, POS y métodos de pago. Tu catálogo en un solo lugar, sin doble carga ni inconsistencias.",
  badges: ["REST · Webhooks", "Sync en tiempo real", "Cero doble carga", "Conciliado al cierre"],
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
