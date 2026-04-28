import { SplitSection } from "./split-section";

export function CasoUsoCadenas() {
  return (
    <SplitSection
      eyebrow="Multi-sucursal"
      eyebrowColor="terracotta"
      reverse
      title={
        <>
          Para una sucursal o veinte. <em className="italic text-foreground/55">Mismo</em> control.
        </>
      }
      description="Catálogo y promos centralizados, disponibilidad por sucursal, métricas consolidadas y permisos granulares por equipo. Cuando crecés, no rompés nada."
      bullets={[
        {
          label: "Catálogo central, disponibilidad local",
          description:
            "Definís el menú una vez. Cada sucursal habilita lo que efectivamente puede entregar.",
        },
        {
          label: "Pricing por geografía",
          description:
            "Mismo plato a distinto precio según costo operativo de cada local. Sin hacks.",
        },
        {
          label: "Reporting unificado",
          description:
            "Una vista consolidada de todo el negocio. Y filtros por sucursal cuando los necesites.",
        },
      ]}
      cta={{ label: "Hablá con un especialista cadenas", href: "#waitlist" }}
      media={<MultiBranchMockup />}
    />
  );
}

function MultiBranchMockup() {
  const branches = [
    { name: "Palermo", revenue: "$1.84M", orders: 412, growth: "+12%", isBest: true },
    { name: "Belgrano", revenue: "$1.52M", orders: 358, growth: "+8%" },
    { name: "Recoleta", revenue: "$1.41M", orders: 322, growth: "+5%" },
    { name: "Núñez", revenue: "$0.98M", orders: 241, growth: "-2%" },
    { name: "Caballito", revenue: "$0.86M", orders: 218, growth: "+4%" },
    { name: "Villa Crespo", revenue: "$0.74M", orders: 198, growth: "+11%" },
  ];
  const maxOrders = Math.max(...branches.map((b) => b.orders));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-warm-200 bg-card p-6 shadow-[0_30px_80px_-30px_rgba(31,31,31,0.18)]">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/45">
              Brava · Marzo
            </p>
            <p className="mt-1 font-display text-[28px] tracking-tight text-foreground">
              $7.34M{" "}
              <span className="text-[14px] font-sans font-normal text-emerald-700">
                +9.2% vs feb
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-foreground/45">6 sucursales</p>
            <p className="mt-1 font-mono text-[13px] text-foreground">1.749 pedidos</p>
          </div>
        </div>

        <div className="mt-7 space-y-2.5">
          {branches.map((b) => (
            <div key={b.name} className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-3 flex items-center gap-2">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    b.isBest ? "bg-terracotta" : "bg-warm-300"
                  }`}
                />
                <span className="text-[12.5px] font-medium text-foreground">
                  {b.name}
                </span>
              </div>
              <div className="col-span-6">
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-warm-100">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full ${
                      b.isBest
                        ? "bg-terracotta"
                        : "bg-foreground/35"
                    }`}
                    style={{ width: `${(b.orders / maxOrders) * 100}%` }}
                  />
                </div>
              </div>
              <span className="col-span-2 text-right font-mono text-[11.5px] text-foreground/65">
                {b.revenue}
              </span>
              <span
                className={`col-span-1 text-right font-mono text-[11px] ${
                  b.growth.startsWith("-")
                    ? "text-destructive"
                    : "text-emerald-700"
                }`}
              >
                {b.growth}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Ticket promedio", value: "$4.197", trend: "+3%" },
          { label: "Tiempo prep", value: "21min", trend: "-4min" },
          { label: "Recompra 30d", value: "38%", trend: "+5%" },
        ].map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-warm-200 bg-card p-4"
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-foreground/45">
              {m.label}
            </p>
            <p className="mt-2 font-display text-[22px] tracking-tight text-foreground">
              {m.value}
            </p>
            <p className="mt-0.5 font-mono text-[10.5px] text-emerald-700">
              {m.trend}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
