export const casoUsoStorefrontContent = {
  eyebrow: "Tu tienda online",
  title: {
    text: "Tu propio canal. {highlight} comisiones de delivery, sin algoritmo en contra.",
    highlight: "Sin",
  },
  description:
    "Una URL propia con tu marca, tu menú, tus zonas de envío. Tus clientes piden directo de vos, los datos son tuyos, los márgenes también.",
  bullets: [
    {
      label: "Personalización a tu marca",
      description: "Logo, paleta, fotos, tono. La tienda parece tuya porque es tuya.",
    },
    {
      label: "Zonas de delivery configurables",
      description: "Pricing por distancia (circular o poligonal). Sin sorpresas en el ticket.",
    },
    {
      label: "Pago donde quieras",
      description: "Mercado Pago, transferencia, efectivo o POS. Sin redirección a otra app.",
    },
  ],
  cta: { label: "Ver una tienda demo", href: "#" },
} as const;

export const storefrontMockupContent = {
  url: "brava.jefe.app/menu",
  restaurantName: "Brava",
  restaurantInitial: "B",
  locationInfo: "Palermo · abierto · 25-40 min",
  cart: "Carrito (2) · $9.700",
  categories: ["Más pedidos", "Hamburguesas", "Sides", "Bebidas", "Postres", "Sin TACC"],
  products: [
    {
      title: "Cheddar Brutal",
      tag: "200g · doble cheddar",
      price: "$6.900",
      accent: "lime" as const,
      rating: "★ 4.9",
    },
    {
      title: "Smash Truffle",
      tag: "200g · cheddar · trufa",
      price: "$7.400",
      accent: "green" as const,
      rating: "★ 4.9",
    },
  ],
} as const;
