import { SECTION_IDS } from "@/lib/constants";

export const calculatorContent = {
  eyebrow: "Calculadora",
  title: {
    text: "¿Cuánta plata le estás {highlight} a las apps?",
    highlight: "regalando",
  },
  description:
    "Movés los sliders y ves cuánto margen perdés. La cuenta sirve para Rappi, PedidosYa, Uber Eats. La realidad duele, pero se arregla.",
  sliders: [
    { label: "Pedidos por mes" },
    { label: "Ticket promedio" },
    { label: "Comisión de la app" },
  ],
  results: {
    lossLabel: "Estás dejando ir",
    perMonth: "por mes",
    perYear: "por año · margen perdido",
    salesLabel: "Ventas mensuales",
    recoverableLabel: "Recuperable con Jefe",
  },
  cta: {
    label: "Quiero recuperar este margen",
    href: `#${SECTION_IDS.waitlist}`,
  },
} as const;

export const calculatorConfig = {
  defaults: { pedidos: 1000, ticket: 40000, comision: 30 },
  sliders: [
    { min: 100, max: 50000, step: 100 },
    { min: 1000, max: 120000, step: 500 },
    { min: 5, max: 50, step: 1 },
  ],
  recoveryRate: 0.85,
  locale: "es-AR",
  currency: "ARS",
} as const;
