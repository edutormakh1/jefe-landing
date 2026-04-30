import { SECTION_IDS } from "@/lib/constants";

export const navContent = {
  links: [
    { label: "Producto", href: `#${SECTION_IDS.producto}` },
    { label: "Cómo funciona", href: `#${SECTION_IDS.comoFunciona}` },
    { label: "Integraciones", href: `#${SECTION_IDS.integraciones}` },
    { label: "Calculadora", href: `#${SECTION_IDS.calculadora}` },
  ],
  cta: {
    label: "Pedí demo",
    href: `#${SECTION_IDS.waitlist}`,
  },
  mobileMenu: {
    openLabel: "Abrir menú",
    closeLabel: "Cerrar menú",
  },
} as const;
