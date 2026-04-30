export const casoUsoBackofficeContent = {
  eyebrow: "Backoffice",
  title: {
    text: "Operás todo desde un lugar.\nTu cocina {highlight} respira.",
    highlight: "por fin",
  },
  description:
    "Pipeline de pedidos en vivo, gestión de catálogo y modificadores, equipo con roles, y datos de cada cliente. Conectado a tu POS y ERP, sin doble carga.",
  bullets: [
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
      description: "Owner, admin, member. Permisos granulares para que cada uno vea lo suyo.",
    },
  ],
  cta: { label: "Ver el dashboard completo", href: "#" },
} as const;

export const dashboardMockupContent = {
  title: "Brava · Backoffice",
  statusBadge: "en vivo",
  menuItems: [
    { label: "Pedidos", count: "12", active: true },
    { label: "Catálogo", count: "84" },
    { label: "Clientes", count: "1.2k" },
    { label: "Zonas" },
    { label: "Equipo" },
    { label: "Integraciones" },
    { label: "Métricas" },
  ] as readonly { label: string; count?: string; active?: boolean }[],
  ordersTitle: "Pedidos · hoy",
  ordersStats: {
    active: "12",
    revenue: "$184.200",
    statsSuffix: "facturados",
    activePrefix: "activos",
  },
  tableHeaders: ["ID", "Cliente", "Items", "Estado", "Total"],
  orders: [
    {
      id: "#4821",
      customer: "Marina P.",
      items: "1x Cheddar Brutal · 1x Papas trufa",
      time: "hace 2m",
      status: "preparando",
      total: "$10.100",
    },
    {
      id: "#4820",
      customer: "Tomás R.",
      items: "2x Smash Truffle · 1x Coca",
      time: "hace 4m",
      status: "listo",
      total: "$16.200",
    },
    {
      id: "#4819",
      customer: "Lu G.",
      items: "1x Bowl pollo · 1x agua",
      time: "hace 7m",
      status: "entregado",
      total: "$8.400",
    },
    {
      id: "#4818",
      customer: "Ramón B.",
      items: "3x Cheddar Brutal",
      time: "hace 9m",
      status: "entregado",
      total: "$20.700",
    },
  ],
} as const;
