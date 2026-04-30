import { SECTION_IDS } from "@/lib/constants";

export const calculatorContent = {
  eyebrow: "Calculator",
  title: {
    text: "How much money are you {highlight} to the apps?",
    highlight: "giving away",
  },
  description:
    "Move the sliders and see how much margin you're losing. The math works for DoorDash, Uber Eats, Grubhub. The reality hurts, but it's fixable.",
  sliders: [
    { label: "Orders per month" },
    { label: "Average ticket" },
    { label: "App commission" },
  ],
  results: {
    lossLabel: "You're leaving behind",
    perMonth: "per month",
    perYear: "per year · lost margin",
    salesLabel: "Monthly sales",
    recoverableLabel: "Recoverable with Jefe",
  },
  cta: {
    label: "I want to recover this margin",
    href: `#${SECTION_IDS.waitlist}`,
  },
} as const;

export const calculatorConfig = {
  defaults: { pedidos: 1000, ticket: 25, comision: 30 },
  sliders: [
    { min: 100, max: 50000, step: 100 },
    { min: 5, max: 200, step: 1 },
    { min: 5, max: 50, step: 1 },
  ],
  recoveryRate: 0.85,
  locale: "en-US",
  currency: "USD",
} as const;
