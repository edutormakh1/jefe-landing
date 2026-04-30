import { SECTION_IDS } from "@/lib/constants";
import type { FooterColumn } from "@/types";

export const footerContent = {
  description:
    "Tu canal de delivery por WhatsApp, automático, integrado a tu cocina y sin comisiones. Para restaurantes que no quieren depender de las apps.",
  madeIn: "Hecho con orgullo en Argentina.",
  copyright: (year: number) => `© ${year} Jefe. Todos los derechos reservados.`,
  legalLinks: [
    { label: "Privacidad", href: "#" },
    { label: "Términos", href: "#" },
    { label: "Cookies", href: "#" },
  ],
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Producto",
    links: [
      { label: "Tienda online", href: `#${SECTION_IDS.producto}` },
      { label: "Agente IA", href: `#${SECTION_IDS.producto}` },
      { label: "Backoffice", href: `#${SECTION_IDS.producto}` },
      { label: "Integraciones", href: `#${SECTION_IDS.integraciones}` },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Calculadora", href: `#${SECTION_IDS.calculadora}` },
      { label: "Casos de éxito", href: `#${SECTION_IDS.testimonios}` },
      { label: "Blog", href: "#" },
      { label: "Centro de ayuda", href: "#" },
    ],
  },
  {
    title: "Compañía",
    links: [
      { label: "Sobre nosotros", href: "#" },
      { label: "Trabajá con nosotros", href: "#" },
      { label: "Términos", href: "#" },
    ],
  },
];
