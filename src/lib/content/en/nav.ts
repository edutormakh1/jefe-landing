import { SECTION_IDS } from "@/lib/constants";

export const navContent = {
  links: [
    { label: "Product", href: `#${SECTION_IDS.producto}` },
    { label: "How it works", href: `#${SECTION_IDS.comoFunciona}` },
    { label: "Integrations", href: `#${SECTION_IDS.integraciones}` },
    { label: "Calculator", href: `#${SECTION_IDS.calculadora}` },
  ],
  cta: {
    label: "Request demo",
    href: `#${SECTION_IDS.waitlist}`,
  },
  mobileMenu: {
    openLabel: "Open menu",
    closeLabel: "Close menu",
  },
} as const;
