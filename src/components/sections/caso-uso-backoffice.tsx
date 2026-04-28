import { SplitSection } from "./split-section";

export function CasoUsoBackoffice() {
  return (
    <SplitSection
      eyebrow="Backoffice"
      eyebrowColor="lime"
      variant="dark"
      title={
        <>
          Operás todo desde un lugar.<br />
          Tu cocina <em className="italic text-warm-300">por fin</em> respira.
        </>
      }
      description="Pipeline de pedidos en vivo, gestión de catálogo y modificadores, equipo con roles, y datos de cada cliente. Conectado a tu POS y ERP, sin doble carga."
      bullets={[
        {
          label: "Pipeline en tiempo real",
          description:
            "Pendiente · Confirmado · En preparación · Listo · Entregado. Drag & drop entre estados.",
        },
        {
          label: "Catálogo conectado a tu cocina",
          description:
            "Disponibilidad sincronizada en vivo. Si se acabó el cheddar, no hay forma que lo pidan.",
        },
        {
          label: "Equipo con roles",
          description:
            "Owner, admin, member. Permisos granulares para que cada uno vea lo suyo.",
        },
      ]}
      cta={{ label: "Ver el dashboard completo", href: "#" }}
      media={<DashboardMockup />}
    />
  );
}

function DashboardMockup() {
  const orders = [
    { id: "#4821", customer: "Marina P.", items: "1x Cheddar Brutal · 1x Papas trufa", time: "hace 2m", status: "preparando", total: "$10.100" },
    { id: "#4820", customer: "Tomás R.", items: "2x Smash Truffle · 1x Coca", time: "hace 4m", status: "listo", total: "$16.200" },
    { id: "#4819", customer: "Lu G.", items: "1x Bowl pollo · 1x agua", time: "hace 7m", status: "entregado", total: "$8.400" },
    { id: "#4818", customer: "Ramón B.", items: "3x Cheddar Brutal", time: "hace 9m", status: "entregado", total: "$20.700" },
  ];

  const statusStyle: Record<string, string> = {
    preparando: "bg-jefe-lime/20 text-jefe-lime border-jefe-lime/30",
    listo: "bg-warm-100/10 text-warm-100 border-warm-100/20",
    entregado: "bg-warm-700/30 text-warm-300 border-warm-700/50",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-warm-700/40 bg-warm-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-warm-700/40 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-warm-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-warm-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-warm-700" />
          </div>
          <span className="text-[11px] font-medium tracking-wide text-warm-400">
            Brava · Backoffice
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-medium text-emerald-400">
            <span className="h-1 w-1 rounded-full bg-emerald-400" /> en vivo
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-px bg-warm-700/30">
        {/* Sidebar */}
        <div className="col-span-3 bg-warm-900 px-3.5 py-5">
          <div className="space-y-1">
            {[
              { label: "Pedidos", count: "12", active: true },
              { label: "Catálogo", count: "84" },
              { label: "Clientes", count: "1.2k" },
              { label: "Zonas" },
              { label: "Equipo" },
              { label: "Integraciones" },
              { label: "Métricas" },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11.5px] ${
                  item.active
                    ? "bg-warm-700/40 text-warm-50"
                    : "text-warm-400 hover:bg-warm-700/20"
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="font-mono text-[10px] text-warm-500">
                    {item.count}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div className="col-span-9 bg-warm-900 p-5">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="font-display text-[20px] tracking-tight text-warm-50">
              Pedidos · hoy
            </p>
            <p className="font-mono text-[11px] text-warm-400">
              <span className="text-warm-50">12</span> activos · <span className="text-warm-50">$184.200</span> facturados
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-warm-700/40">
            <div className="grid grid-cols-12 gap-2 border-b border-warm-700/40 bg-warm-700/20 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-warm-400">
              <span className="col-span-2">id</span>
              <span className="col-span-3">cliente</span>
              <span className="col-span-4">items</span>
              <span className="col-span-2">estado</span>
              <span className="col-span-1 text-right">total</span>
            </div>

            {orders.map((o, i) => (
              <div
                key={o.id}
                className={`grid grid-cols-12 items-center gap-2 px-3 py-2.5 text-[11.5px] ${
                  i !== orders.length - 1 ? "border-b border-warm-700/30" : ""
                }`}
              >
                <span className="col-span-2 font-mono text-warm-300">{o.id}</span>
                <div className="col-span-3">
                  <p className="text-warm-50">{o.customer}</p>
                  <p className="text-[10px] text-warm-500">{o.time}</p>
                </div>
                <p className="col-span-4 truncate text-warm-300">{o.items}</p>
                <div className="col-span-2">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${
                      statusStyle[o.status]
                    }`}
                  >
                    {o.status}
                  </span>
                </div>
                <span className="col-span-1 text-right font-mono text-warm-50">
                  {o.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
