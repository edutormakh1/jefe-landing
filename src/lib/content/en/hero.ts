import { SECTION_IDS } from "@/lib/constants";

export const heroContent = {
  headline: "Intelligence that moves\nevery order",
  description:
    "Your WhatsApp delivery channel, automated and integrated with your kitchen. No app commissions, no endless chats.",
  cta: {
    label: "Request demo",
    href: `#${SECTION_IDS.waitlist}`,
  },
} as const;
