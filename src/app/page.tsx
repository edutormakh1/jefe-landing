import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { MetricClaims } from "@/components/sections/metric-claims";
import { CasoUsoIA } from "@/components/sections/caso-uso-ia";
import { CasoUsoStorefront } from "@/components/sections/caso-uso-storefront";
import { CasoUsoBackoffice } from "@/components/sections/caso-uso-backoffice";
import { CasoUsoCadenas } from "@/components/sections/caso-uso-cadenas";
import { Integraciones } from "@/components/sections/integraciones";
import { Testimonios } from "@/components/sections/testimonios";
import { CalculadoraROI } from "@/components/sections/calculadora-roi";
import { CTAFinal } from "@/components/sections/cta-final";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoCloud />
        <MetricClaims />
        <CasoUsoIA />
        <CasoUsoStorefront />
        <CasoUsoBackoffice />
        <CasoUsoCadenas />
        <Integraciones />
        <Testimonios />
        <CalculadoraROI />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
