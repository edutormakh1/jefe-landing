import { SECTION_IDS } from "@/lib/constants";
import type { FooterColumn } from "@/types";

export const footerContent = {
  description:
    "Your WhatsApp delivery channel, automated, integrated with your kitchen and commission-free. For restaurants that don't want to depend on the apps.",
  madeIn: "Proudly made in Argentina.",
  copyright: (year: number) => `© ${year} Jefe. All rights reserved.`,
  legalLinks: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
  ],
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Online store", href: `#${SECTION_IDS.producto}` },
      { label: "AI Agent", href: `#${SECTION_IDS.producto}` },
      { label: "Backoffice", href: `#${SECTION_IDS.producto}` },
      { label: "Integrations", href: `#${SECTION_IDS.integraciones}` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Calculator", href: `#${SECTION_IDS.calculadora}` },
      { label: "Case studies", href: `#${SECTION_IDS.testimonios}` },
      { label: "Blog", href: "#" },
      { label: "Help center", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];
