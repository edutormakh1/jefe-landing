import { Bot, Zap, Languages } from "lucide-react";
import { SplitSection } from "./split-section";

export function CasoUsoIA() {
  return (
    <SplitSection
      id="producto"
      eyebrow="Agente IA · WhatsApp"
      eyebrowColor="terracotta"
      title={
        <>
          Un mozo digital que <em className="italic text-foreground/55">nunca</em>{" "}
          duerme y habla como vos.
        </>
      }
      description="Conectás tu WhatsApp y el agente toma pedidos, sugiere combos, recuerda al cliente recurrente y confirma envíos. 24 horas, sin cansancio, sin malentendidos."
      bullets={[
        {
          label: "Habla como tu marca, no como un bot",
          description:
            "Le pasás 5 mensajes tuyos y el tono se ajusta. Argentino o neutro, formal o canchero.",
        },
        {
          label: "Toma pedidos completos",
          description:
            "Variantes, modificadores, dirección con geolocalización, método de pago, todo en un mismo chat.",
        },
        {
          label: "Aprende de tu menú en minutos",
          description:
            "Importamos tu catálogo de Rappi, PedidosYa o Uber Eats. Cero carga manual.",
        },
      ]}
      cta={{ label: "Ver cómo conversa el agente", href: "#hero" }}
      media={<AgentDemoCard />}
    />
  );
}

function AgentDemoCard() {
  return (
    <div className="relative rounded-3xl border border-warm-200 bg-card p-2 shadow-[0_30px_80px_-30px_rgba(31,31,31,0.18)]">
      <div className="rounded-2xl bg-warm-50 p-7 sm:p-9">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-jefe-green text-jefe-lime">
              <Bot size={17} strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-[13px] font-semibold leading-none text-foreground">
                Jefe IA
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[10.5px] text-emerald-700">
                <span className="h-1 w-1 rounded-full bg-emerald-500" /> activo · responde en 0.4s
              </p>
            </div>
          </div>
          <div className="rounded-full border border-warm-200 bg-background px-2.5 py-1 text-[10.5px] font-medium text-foreground/55">
            ES · neutro · cálido
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <DemoBubble side="user">
            ¿Qué tienen sin TACC?
          </DemoBubble>
          <DemoBubble side="agent">
            Tenemos 3 platos sin TACC esta semana 🌾 te los mando con foto.
          </DemoBubble>
          <DemoBubble side="agent" tone="muted">
            <span className="font-mono text-[11px] tracking-tight">
              menu.filter(item =&gt; item.tags.includes(&apos;sin-tacc&apos;))
            </span>
          </DemoBubble>
        </div>

        <div className="mt-9 grid grid-cols-3 gap-3 border-t border-warm-200/80 pt-7">
          <Stat icon={<Zap size={13} />} value="0.4s" label="latencia" />
          <Stat icon={<Languages size={13} />} value="ES · PT · EN" label="idiomas" />
          <Stat icon={<Bot size={13} />} value="GPT-4 · Claude" label="motor" />
        </div>
      </div>
    </div>
  );
}

function DemoBubble({
  side,
  tone,
  children,
}: {
  side: "user" | "agent";
  tone?: "muted";
  children: React.ReactNode;
}) {
  if (side === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-foreground px-3.5 py-2 text-[13px] text-background">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div
        className={`max-w-[80%] rounded-2xl rounded-tl-sm px-3.5 py-2 text-[13px] ${
          tone === "muted"
            ? "border border-dashed border-warm-300 bg-transparent text-foreground/55"
            : "bg-card text-foreground border border-warm-200"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-foreground/45">
        {icon}
        <span className="text-[10px] uppercase tracking-[0.18em]">{label}</span>
      </div>
      <p className="mt-1.5 font-display text-[20px] tracking-tight text-foreground">
        {value}
      </p>
    </div>
  );
}
