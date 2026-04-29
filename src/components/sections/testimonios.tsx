const testimonials = [
  {
    name: "Mariano Cortés",
    role: "Dueño · La Parrilla de Juan",
    location: "Buenos Aires · 1 sucursal",
    quote:
      "Tres meses con Jefe y el 42% de los pedidos llegan por WhatsApp. Sin comisiones, con la data del cliente y sin cargar nada a mano.",
    metric: "+42%",
    metricLabel: "pedidos canal propio",
  },
  {
    name: "Lucía Belén",
    role: "Gerente Operaciones · Sushi Tokio",
    location: "CABA · 4 sucursales",
    quote:
      "Sacamos al chico de WhatsApp. Ahora el agente toma todo, no se equivoca, y nos avisa si una sucursal se atrasa. Operativamente cambió todo.",
    metric: "0",
    metricLabel: "errores en pedidos",
  },
  {
    name: "Sol Aguirre",
    role: "Fundadora · Café Central",
    location: "Mendoza · café",
    quote:
      "Con la base de clientes de Jefe le mando promos a los que hace 30 días no piden. Recuperé un 25% de facturación que estaba perdiendo.",
    metric: "+25%",
    metricLabel: "facturación mensual",
  },
];

export function Testimonios() {
  return (
    <section id="testimonios" className="relative section-y bg-background">
      <div className="container-prose">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-jefe-green">
            Casos reales
          </p>
          <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[52px]">
            <span className="text-foreground/55">Restaurantes</span> que ya<br />
            dejaron de pelear con las apps.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(31,31,31,0.2)]"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[44px] leading-none tracking-tight text-jefe-green">
                  {t.metric}
                </span>
                <span className="text-[12px] font-semibold text-foreground/55">
                  {t.metricLabel}
                </span>
              </div>

              <blockquote className="mt-6 flex-1 text-[15px] leading-relaxed text-foreground">
                <span aria-hidden className="font-display text-[24px] text-gray-300">&ldquo;</span>
                {t.quote}
              </blockquote>

              <footer className="mt-8 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 font-display text-[14px] text-foreground/70">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-foreground/55">
                    {t.role}
                  </p>
                  <p className="mt-0.5 text-[11px] text-foreground/45">
                    {t.location}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-foreground/45">
          Métricas y casos a actualizar con clientes piloto en los próximos meses.
        </p>
      </div>
    </section>
  );
}
