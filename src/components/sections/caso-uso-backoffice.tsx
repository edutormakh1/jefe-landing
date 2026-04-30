import type { CasoUsoContent, DashboardMockupContent } from "@/i18n/types";
import { SECTION_IDS } from "@/lib/constants";
import { SplitSection } from "./split-section";

type Props = { content: CasoUsoContent; mockup: DashboardMockupContent };

export function CasoUsoBackoffice({ content, mockup }: Props) {
  return (
    <SplitSection
      id={SECTION_IDS.comoFunciona}
      eyebrow={content.eyebrow}
      eyebrowColor="lime"
      variant="dark"
      title={
        <>
          Operás todo desde un lugar.
          <br />
          Tu cocina <span className="text-gray-300">por fin</span> respira.
        </>
      }
      description={content.description}
      bullets={[...content.bullets]}
      cta={content.cta}
      media={<DashboardMockup mockup={mockup} />}
    />
  );
}

function DashboardMockup({ mockup }: { mockup: DashboardMockupContent }) {
  const orders = mockup.orders;

  const statusStyle: Record<string, string> = {
    preparando: "bg-jefe-lime/20 text-jefe-lime border-jefe-lime/30",
    listo: "bg-white/5 text-white border-white/15",
    entregado: "bg-gray-700/40 text-gray-300 border-gray-600/40",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between border-b border-gray-700/50 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
          </div>
          <span className="text-[11px] font-medium text-gray-400">{mockup.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
            <span className="h-1 w-1 rounded-full bg-emerald-400" /> {mockup.statusBadge}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-px bg-gray-700/30">
        <div className="col-span-3 bg-gray-900 px-3.5 py-5">
          <div className="space-y-1">
            {mockup.menuItems.map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11.5px] ${
                  item.active ? "bg-gray-700/50 text-white" : "text-gray-400 hover:bg-gray-700/30"
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="font-mono text-[10px] text-gray-500">{item.count}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-9 bg-gray-900 p-5">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="font-display text-[20px] tracking-tight text-white">
              {mockup.ordersTitle}
            </p>
            <p className="font-mono text-[11px] text-gray-400">
              <span className="text-white">{mockup.ordersStats.active}</span>{" "}
              {mockup.ordersStats.activePrefix} ·{" "}
              <span className="text-white">{mockup.ordersStats.revenue}</span>{" "}
              {mockup.ordersStats.statsSuffix}
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-700/40">
            <div className="grid grid-cols-12 gap-2 border-b border-gray-700/40 bg-gray-800/40 px-3 py-2 text-[11px] font-medium text-gray-400">
              <span className="col-span-2">{mockup.tableHeaders[0]}</span>
              <span className="col-span-3">{mockup.tableHeaders[1]}</span>
              <span className="col-span-4">{mockup.tableHeaders[2]}</span>
              <span className="col-span-2">{mockup.tableHeaders[3]}</span>
              <span className="col-span-1 text-right">{mockup.tableHeaders[4]}</span>
            </div>

            {orders.map((o, i) => (
              <div
                key={o.id}
                className={`grid grid-cols-12 items-center gap-2 px-3 py-2.5 text-[11.5px] ${
                  i !== orders.length - 1 ? "border-b border-gray-700/30" : ""
                }`}
              >
                <span className="col-span-2 font-mono text-gray-300">{o.id}</span>
                <div className="col-span-3">
                  <p className="text-white">{o.customer}</p>
                  <p className="text-[10px] text-gray-500">{o.time}</p>
                </div>
                <p className="col-span-4 truncate text-gray-300">{o.items}</p>
                <div className="col-span-2">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${
                      statusStyle[o.status]
                    }`}
                  >
                    {o.status}
                  </span>
                </div>
                <span className="col-span-1 text-right font-mono text-white">{o.total}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
