import type { FooterColumn, NavLink, Step } from "@/types";

export type HeroContent = {
  readonly headline: string;
  readonly description: string;
  readonly cta: { readonly label: string; readonly href: string };
};

export type NavContent = {
  readonly links: readonly NavLink[];
  readonly cta: { readonly label: string; readonly href: string };
  readonly mobileMenu: { readonly openLabel: string; readonly closeLabel: string };
};

export type FooterContent = {
  readonly description: string;
  readonly madeIn: string;
  readonly copyright: (year: number) => string;
  readonly legalLinks: readonly NavLink[];
};

export type Bullet = {
  readonly label: string;
  readonly description: string;
};

export type CasoUsoContent = {
  readonly eyebrow: string;
  readonly title: { readonly text: string; readonly highlight: string };
  readonly description: string;
  readonly bullets: readonly Bullet[];
  readonly cta: { readonly label: string; readonly href: string };
};

export type StorefrontMockupContent = {
  readonly url: string;
  readonly restaurantName: string;
  readonly restaurantInitial: string;
  readonly locationInfo: string;
  readonly cart: string;
  readonly categories: readonly string[];
  readonly products: readonly {
    readonly title: string;
    readonly tag: string;
    readonly price: string;
    readonly accent: "lime" | "green";
    readonly rating: string;
  }[];
};

export type DashboardMockupContent = {
  readonly title: string;
  readonly statusBadge: string;
  readonly menuItems: readonly {
    readonly label: string;
    readonly count?: string;
    readonly active?: boolean;
  }[];
  readonly ordersTitle: string;
  readonly ordersStats: {
    readonly active: string;
    readonly revenue: string;
    readonly statsSuffix: string;
    readonly activePrefix: string;
  };
  readonly tableHeaders: readonly string[];
  readonly orders: readonly {
    readonly id: string;
    readonly customer: string;
    readonly items: string;
    readonly time: string;
    readonly status: string;
    readonly total: string;
  }[];
};

export type IntegrationsContent = {
  readonly eyebrow: string;
  readonly title: { readonly text: string; readonly highlight: string };
  readonly description: string;
  readonly badges: readonly string[];
};

export type Integration = {
  readonly name: string;
  readonly src: string;
  readonly h: number;
};

export type TestimonialsContent = {
  readonly eyebrow: string;
  readonly title: { readonly text: string; readonly highlight: string };
  readonly disclaimer: string;
};

export type Testimonial = {
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly quote: string;
  readonly metric: string;
  readonly metricLabel: string;
};

export type CalculatorContent = {
  readonly eyebrow: string;
  readonly title: { readonly text: string; readonly highlight: string };
  readonly description: string;
  readonly sliders: readonly { readonly label: string }[];
  readonly results: {
    readonly lossLabel: string;
    readonly perMonth: string;
    readonly perYear: string;
    readonly salesLabel: string;
    readonly recoverableLabel: string;
  };
  readonly cta: { readonly label: string; readonly href: string };
};

export type CalculatorConfig = {
  readonly defaults: {
    readonly pedidos: number;
    readonly ticket: number;
    readonly comision: number;
  };
  readonly sliders: readonly {
    readonly min: number;
    readonly max: number;
    readonly step: number;
  }[];
  readonly recoveryRate: number;
  readonly locale: string;
  readonly currency: string;
};

export type CtaContent = {
  readonly eyebrow: string;
  readonly title: {
    readonly line1: string;
    readonly line2: string;
    readonly highlight: string;
  };
  readonly description: string;
  readonly form: { readonly placeholder: string; readonly submitLabel: string };
  readonly success: { readonly title: string; readonly subtitle: string };
  readonly disclaimer: string;
  readonly features: readonly string[];
};

export type WhatsappDemoContent = {
  readonly restaurantName: string;
  readonly statusText: string;
  readonly inputPlaceholder: string;
  readonly orderCardTitle: string;
  readonly totalLabel: string;
  readonly shippingPrefix: string;
  readonly etaPrefix: string;
};

export type LocaleContent = {
  readonly hero: HeroContent;
  readonly nav: NavContent;
  readonly footer: {
    readonly content: FooterContent;
    readonly columns: readonly FooterColumn[];
  };
  readonly casoUsoIA: CasoUsoContent;
  readonly casoUsoStorefront: {
    readonly content: CasoUsoContent;
    readonly mockup: StorefrontMockupContent;
  };
  readonly casoUsoBackoffice: {
    readonly content: CasoUsoContent;
    readonly mockup: DashboardMockupContent;
  };
  readonly integrations: {
    readonly content: IntegrationsContent;
    readonly items: readonly Integration[];
  };
  readonly testimonials: {
    readonly content: TestimonialsContent;
    readonly items: readonly Testimonial[];
  };
  readonly calculator: {
    readonly content: CalculatorContent;
    readonly config: CalculatorConfig;
  };
  readonly cta: CtaContent;
  readonly whatsapp: {
    readonly content: WhatsappDemoContent;
    readonly steps: readonly Step[];
  };
};
