import type { LocaleContent } from "@/i18n/types";
import { heroContent } from "./hero";
import { navContent } from "./nav";
import { footerContent, FOOTER_COLUMNS } from "./footer";
import { casoUsoIAContent } from "./caso-uso-ia";
import { casoUsoStorefrontContent, storefrontMockupContent } from "./caso-uso-storefront";
import { casoUsoBackofficeContent, dashboardMockupContent } from "./caso-uso-backoffice";
import { integrationsContent, INTEGRATIONS } from "./integrations";
import { testimonialsContent, TESTIMONIALS } from "./testimonials";
import { calculatorContent, calculatorConfig } from "./calculator";
import { ctaContent } from "./cta";
import { whatsappDemoContent, WHATSAPP_STEPS } from "./whatsapp-script";

const content: LocaleContent = {
  hero: heroContent,
  nav: navContent,
  footer: { content: footerContent, columns: FOOTER_COLUMNS },
  casoUsoIA: casoUsoIAContent,
  casoUsoStorefront: {
    content: casoUsoStorefrontContent,
    mockup: storefrontMockupContent,
  },
  casoUsoBackoffice: {
    content: casoUsoBackofficeContent,
    mockup: dashboardMockupContent,
  },
  integrations: { content: integrationsContent, items: INTEGRATIONS },
  testimonials: { content: testimonialsContent, items: TESTIMONIALS },
  calculator: { content: calculatorContent, config: calculatorConfig },
  cta: ctaContent,
  whatsapp: { content: whatsappDemoContent, steps: WHATSAPP_STEPS },
};

export default content;
