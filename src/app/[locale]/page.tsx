import { type Locale, locales, defaultLocale } from "@/i18n/config";
import { getContent } from "@/i18n/get-content";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { CasoUsoIA } from "@/components/sections/caso-uso-ia";
import { CasoUsoStorefront } from "@/components/sections/caso-uso-storefront";
import { CasoUsoBackoffice } from "@/components/sections/caso-uso-backoffice";
import { Integraciones } from "@/components/sections/integraciones";
import { Testimonios } from "@/components/sections/testimonios";
import { CalculadoraROI } from "@/components/sections/calculadora-roi";
import { CTAFinal } from "@/components/sections/cta-final";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const raw = (await params).locale;
  const locale: Locale = (locales as readonly string[]).includes(raw)
    ? (raw as Locale)
    : defaultLocale;
  const c = await getContent(locale);

  return (
    <>
      <Navbar content={c.nav} />
      <main className="flex-1 pt-14">
        <Hero content={c.hero} />
        <CasoUsoIA
          content={c.casoUsoIA}
          whatsappContent={c.whatsapp.content}
          whatsappSteps={c.whatsapp.steps}
        />
        <CasoUsoStorefront
          content={c.casoUsoStorefront.content}
          mockup={c.casoUsoStorefront.mockup}
        />
        <CasoUsoBackoffice
          content={c.casoUsoBackoffice.content}
          mockup={c.casoUsoBackoffice.mockup}
        />
        <Integraciones content={c.integrations.content} integrations={c.integrations.items} />
        <Testimonios content={c.testimonials.content} testimonials={c.testimonials.items} />
        <CalculadoraROI content={c.calculator.content} config={c.calculator.config} />
        <CTAFinal content={c.cta} />
      </main>
      <Footer content={c.footer.content} columns={c.footer.columns} />
    </>
  );
}
