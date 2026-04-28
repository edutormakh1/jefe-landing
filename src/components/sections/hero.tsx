import { ArrowUpRight, ChevronRight } from "lucide-react";
import { WhatsAppChatMock } from "./whatsapp-chat-mock";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20"
    >
      {/* Background layers */}
      <BackgroundStack />

      {/* Top floating "live" pill */}
      <div className="container-prose relative z-10 flex justify-center pt-6">
        <a
          href="#producto"
          className="group inline-flex items-center gap-2 rounded-full border border-warm-200/80 bg-background/70 px-3.5 py-1.5 text-[12px] font-medium text-foreground/80 backdrop-blur-md transition-all hover:border-warm-300 hover:bg-background"
        >
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jefe-lime">
            <span className="absolute inset-0 animate-ping rounded-full bg-jefe-lime opacity-70" />
          </span>
          Jefe IA está vendiendo en vivo en 47 restaurantes
          <ChevronRight
            size={13}
            className="-mr-1 text-foreground/40 transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </div>

      <div className="container-prose relative z-10 flex flex-1 items-center pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: copy */}
          <div className="col-span-1 lg:col-span-7">
            <h1 className="text-balance font-display text-[44px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[58px] md:text-[68px] lg:text-[76px]">
              La{" "}
              <em className="font-display italic text-jefe-green">inteligencia</em>
              <br className="hidden sm:block" /> que opera tu restaurante
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-foreground/65 sm:text-[18px]">
              Tu canal de delivery por WhatsApp, automático e integrado a tu cocina.
              Sin comisiones de apps, sin chats infinitos. Para tu carrito, tu food
              truck o tus 20 sucursales.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#waitlist"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[14px] font-medium text-background shadow-sm transition-all hover:bg-foreground/90 hover:shadow-lg hover:shadow-foreground/15"
              >
                Pedí demo
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#como-funciona"
                className="group inline-flex items-center gap-1.5 px-2 text-[14px] font-medium text-foreground/75 transition-colors hover:text-foreground"
              >
                Ver cómo funciona
                <ChevronRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-5 text-[12px] text-foreground/55">
              <div className="flex -space-x-2">
                {["bg-jefe-green", "bg-terracotta", "bg-jefe-lime", "bg-warm-700"].map(
                  (c, i) => (
                    <span
                      key={i}
                      className={`h-7 w-7 rounded-full border-2 border-background ${c}`}
                    />
                  )
                )}
              </div>
              <span>
                <span className="font-semibold text-foreground/80">+450 dueños</span>{" "}
                ya migraron de las apps
              </span>
            </div>
          </div>

          {/* Right: chat mock */}
          <div className="col-span-1 flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative">
              {/* Glow */}
              <div
                aria-hidden
                className="absolute -inset-12 -z-10 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, oklch(0.62 0.135 38 / 0.25), oklch(0.88 0.17 128 / 0.12), transparent 70%)",
                }}
              />
              {/* Subtle decorative card behind */}
              <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-[28px] border border-warm-200/60 bg-warm-100/40 backdrop-blur-sm" />
              <WhatsAppChatMock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BackgroundStack() {
  return (
    <>
      {/* Base warm gradient — fallback if video is missing */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.985 0.008 78) 0%, oklch(0.96 0.014 75) 50%, oklch(0.92 0.02 70) 100%)",
        }}
      />

      {/* Optional video — only renders if file exists */}
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40 mix-blend-multiply"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Spotlight overlays */}
      <div aria-hidden className="absolute inset-0 -z-10 spotlight" />

      {/* Grain texture */}
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      {/* Top fade for navbar */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.985 0.008 78 / 0.95), transparent)",
        }}
      />

      {/* Bottom fade for content below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32"
        style={{
          background:
            "linear-gradient(0deg, oklch(0.985 0.008 78), transparent)",
        }}
      />
    </>
  );
}

