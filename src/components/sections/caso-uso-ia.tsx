import { SplitSection } from "./split-section";
import { WhatsAppDemo } from "./whatsapp-demo";

export function CasoUsoIA() {
  return (
    <SplitSection
      id="producto"
      eyebrow="Agente IA · WhatsApp"
      eyebrowColor="green"
      title={
        <>
          Un mozo digital que <span className="text-foreground/55">nunca</span>{" "}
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
      media={<WhatsAppDemo />}
    />
  );
}
