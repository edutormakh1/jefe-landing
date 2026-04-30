export const SECTION_IDS = {
  hero: "hero",
  producto: "producto",
  comoFunciona: "como-funciona",
  integraciones: "integraciones",
  testimonios: "testimonios",
  calculadora: "calculadora",
  waitlist: "waitlist",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export const FRICTION_SECTION_IDS: readonly string[] = [
  SECTION_IDS.hero,
  SECTION_IDS.producto,
  SECTION_IDS.calculadora,
  SECTION_IDS.waitlist,
];
