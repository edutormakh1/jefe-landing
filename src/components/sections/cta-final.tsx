"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCheck } from "lucide-react";

export function CTAFinal() {
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="waitlist"
      className="relative isolate overflow-hidden bg-background section-y"
    >
      <div aria-hidden className="absolute inset-0 -z-10 spotlight" />
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <div className="container-prose">
        <div className="relative overflow-hidden rounded-[36px] border border-warm-200 bg-card px-7 py-16 shadow-[0_60px_120px_-40px_rgba(31,31,31,0.18)] sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.62 0.135 38 / 0.6), transparent)",
            }}
          />
          <div
            aria-hidden
            className="absolute -right-32 -top-40 h-96 w-96 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.62 0.135 38 / 0.4), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.88 0.17 128 / 0.3), transparent 70%)",
            }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-terracotta">
              Lista de espera abierta
            </p>
            <h2 className="mt-5 font-display text-[44px] leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[64px] lg:text-[80px]">
              Dejá de regalar margen.
              <br />
              <em className="italic text-foreground/55">Empezá a vender</em> por tu canal.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-foreground/65">
              Sumate a los primeros restaurantes que están migrando de las apps. Te contactamos en menos de 24hs para el setup.
            </p>

            {submitted ? (
              <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-2xl border border-warm-200 bg-warm-50 px-6 py-5">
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
                    className="w-full rounded-full border border-warm-200 bg-background px-5 py-3.5 text-[14px] text-foreground placeholder:text-foreground/35 focus:border-foreground focus:outline-none focus:ring-4 focus:ring-foreground/5"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[14px] font-medium text-background transition-all hover:bg-foreground/90 hover:shadow-lg hover:shadow-foreground/15"
                >
                  Pedí demo
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            )}

            <p className="mt-6 text-[11.5px] text-foreground/45">
              Sin compromiso. Te contactamos cuando esté listo para vos.
            </p>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-foreground/40">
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
