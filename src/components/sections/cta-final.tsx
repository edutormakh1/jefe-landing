"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCheck } from "lucide-react";

export function CTAFinal() {
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      className="relative isolate overflow-hidden bg-background section-y"
    >
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <div className="container-prose">
        <div id="waitlist" className="relative overflow-hidden rounded-[36px] border border-border bg-card px-7 py-16 shadow-[0_60px_120px_-40px_rgba(31,31,31,0.18)] scroll-mt-[10vh] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-[13px] font-semibold text-jefe-green">
              Lista de espera abierta
            </p>
            <h2 className="mt-5 font-display text-[44px] leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[64px] lg:text-[80px]">
              Dejá de regalar margen.
              <br />
              <span className="text-foreground/55">Empezá a vender</span> por tu canal.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-foreground/65">
              Sumate a los primeros restaurantes que están migrando de las apps. Te contactamos en menos de 24hs para el setup.
            </p>

            {submitted ? (
              <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-2xl border border-border bg-secondary px-6 py-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-jefe-green text-jefe-lime">
                  <CheckCheck size={16} strokeWidth={2.4} />
                </span>
                <div className="text-left">
                  <p className="text-[14px] font-semibold text-foreground">
                    Listo, te anotamos.
                  </p>
                  <p className="text-[12.5px] text-foreground/60">
                    Te contactamos en menos de 24hs.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (contact.trim()) setSubmitted(true);
                }}
                className="mx-auto mt-10 flex w-full max-w-md flex-col items-stretch gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Tu email o WhatsApp"
                    className="w-full rounded-full border border-border bg-background px-5 py-3.5 text-[14px] text-foreground placeholder:text-foreground/40 focus:border-jefe-green focus:outline-none focus:ring-4 focus:ring-jefe-green/10"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-jefe-green px-6 py-3.5 text-[14px] font-medium text-white transition-all hover:bg-jefe-green/90 hover:shadow-lg hover:shadow-jefe-green/15"
                >
                  Pedí demo
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            )}

            <p className="mt-6 text-[12px] text-foreground/45">
              Sin compromiso. Te contactamos cuando esté listo para vos.
            </p>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12px] font-medium text-foreground/55">
              <span>Setup en 48hs</span>
              <span className="h-1 w-1 rounded-full bg-foreground/20" />
              <span>Sin permanencia</span>
              <span className="h-1 w-1 rounded-full bg-foreground/20" />
              <span>Soporte humano</span>
              <span className="h-1 w-1 rounded-full bg-foreground/20" />
              <span>0% comisión</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
