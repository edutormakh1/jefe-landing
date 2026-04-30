import { SECTION_IDS } from "@/lib/constants";

export const heroContent = {
  headline: "Inteligencia que mueve\ncada pedido",
  description:
    "Tu canal de delivery por WhatsApp, automático e integrado a tu cocina. Sin comisiones de apps, sin chats infinitos.",
  cta: {
    label: "Pedí demo",
    href: `#${SECTION_IDS.waitlist}`,
  },
} as const;
