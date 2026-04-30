export const testimonialsContent = {
  eyebrow: "Casos reales",
  title: {
    text: "{highlight} que ya\ndejaron de pelear con las apps.",
    highlight: "Restaurantes",
  },
  disclaimer: "Métricas y casos a actualizar con clientes piloto en los próximos meses.",
} as const;

export const TESTIMONIALS = [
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
] as const;
