import Image from "next/image";

const integrations = [
  { name: "WhatsApp", src: "/integrations/whatsapp.webp", h: 36 },
  { name: "Mercado Pago", src: "/integrations/mercadopago.png", h: 28 },
  { name: "Rappi", src: "/integrations/rappi.png", h: 36 },
  { name: "PedidosYa", src: "/integrations/peya.png", h: 36 },
  { name: "Bistrosoft", src: "/integrations/bistrosoft.svg", h: 38 },
  { name: "Maxirest", src: "/integrations/maxirest.jpeg", h: 36 },
  { name: "Fudo", src: "/integrations/fudo.png", h: 26 },
];

export function Integraciones() {
  return (
    <section id="integraciones" className="relative section-y bg-surface">
      <div className="container-prose">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-terracotta">
            Integraciones nativas
          </p>
          <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[52px]">
            Conectado a las herramientas que <em className="italic text-foreground/55">ya</em> usás.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[15.5px] leading-relaxed text-foreground/65">
            Sincronizado con tu ERP, POS y métodos de pago. Tu catálogo en un solo lugar, sin doble carga ni inconsistencias.
          </p>
        </div>

        <div className="mt-16">
          <div className="rounded-3xl border border-warm-200 bg-card p-8 sm:p-12">
            <div className="grid grid-cols-2 items-center justify-items-center gap-y-10 sm:grid-cols-4 lg:grid-cols-7 lg:gap-y-0">
              {integrations.map((i) => (
                <div
                  key={i.name}
                  className="flex h-12 items-center justify-center grayscale opacity-65 transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  title={i.name}
                >
                  <Image
                    src={i.src}
                    alt={i.name}
                    width={120}
                    height={i.h}
                    className="object-contain"
                    style={{ height: i.h, width: "auto" }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[12.5px] text-foreground/55">
            <span className="rounded-full border border-warm-200 bg-card px-3 py-1.5 font-mono">
              REST · Webhooks
            </span>
            <span className="rounded-full border border-warm-200 bg-card px-3 py-1.5 font-mono">
              Sync en tiempo real
            </span>
            <span className="rounded-full border border-warm-200 bg-card px-3 py-1.5 font-mono">
              Cero doble carga
            </span>
            <span className="rounded-full border border-warm-200 bg-card px-3 py-1.5 font-mono">
              Conciliado al cierre
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
