export const casoUsoStorefrontContent = {
  eyebrow: "Your online store",
  title: {
    text: "Your own channel. {highlight} delivery commissions, no algorithm working against you.",
    highlight: "No",
  },
  description:
    "A branded URL with your menu, your delivery zones. Your customers order directly from you, the data is yours, the margins too.",
  bullets: [
    {
      label: "Customized to your brand",
      description: "Logo, colors, photos, tone. The store looks like yours because it is yours.",
    },
    {
      label: "Configurable delivery zones",
      description: "Distance-based pricing (circular or polygon). No surprises on the ticket.",
    },
    {
      label: "Pay however you want",
      description: "Stripe, Square, cash or POS. No redirecting to another app.",
    },
  ],
  cta: { label: "See a demo store", href: "#" },
} as const;

export const storefrontMockupContent = {
  url: "brava.jefe.app/menu",
  restaurantName: "Brava",
  restaurantInitial: "B",
  locationInfo: "Palermo · open · 25-40 min",
  cart: "Cart (2) · $9,700",
  categories: ["Most ordered", "Burgers", "Sides", "Drinks", "Desserts", "Gluten-free"],
  products: [
    {
      title: "Cheddar Brutal",
      tag: "200g · double cheddar",
      price: "$6,900",
      accent: "lime" as const,
      rating: "★ 4.9",
    },
    {
      title: "Smash Truffle",
      tag: "200g · cheddar · truffle",
      price: "$7,400",
      accent: "green" as const,
      rating: "★ 4.9",
    },
  ],
} as const;
