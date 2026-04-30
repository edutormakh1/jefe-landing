export const casoUsoBackofficeContent = {
  eyebrow: "Backoffice",
  title: {
    text: "Run everything from one place.\nYour kitchen can {highlight} breathe.",
    highlight: "finally",
  },
  description:
    "Live order pipeline, catalog and modifier management, team with roles, and data on every customer. Connected to your POS and ERP, no double entry.",
  bullets: [
    {
      label: "Real-time pipeline",
      description:
        "Pending · Confirmed · Preparing · Ready · Delivered. Drag & drop between states.",
    },
    {
      label: "Catalog connected to your kitchen",
      description:
        "Availability synced live. If the cheddar ran out, there's no way they can order it.",
    },
    {
      label: "Team with roles",
      description:
        "Owner, admin, member. Granular permissions so everyone sees only what they need.",
    },
  ],
  cta: { label: "See the full dashboard", href: "#" },
} as const;

export const dashboardMockupContent = {
  title: "Brava · Backoffice",
  statusBadge: "live",
  menuItems: [
    { label: "Orders", count: "12", active: true },
    { label: "Catalog", count: "84" },
    { label: "Customers", count: "1.2k" },
    { label: "Zones" },
    { label: "Team" },
    { label: "Integrations" },
    { label: "Metrics" },
  ] as readonly { label: string; count?: string; active?: boolean }[],
  ordersTitle: "Orders · today",
  ordersStats: {
    active: "12",
    revenue: "$4,820",
    statsSuffix: "billed",
    activePrefix: "active",
  },
  tableHeaders: ["ID", "Customer", "Items", "Status", "Total"],
  orders: [
    {
      id: "#4821",
      customer: "Marina P.",
      items: "1x Cheddar Brutal · 1x Truffle fries",
      time: "2m ago",
      status: "preparing",
      total: "$10,100",
    },
    {
      id: "#4820",
      customer: "Tom R.",
      items: "2x Smash Truffle · 1x Coke",
      time: "4m ago",
      status: "ready",
      total: "$16,200",
    },
    {
      id: "#4819",
      customer: "Lu G.",
      items: "1x Chicken bowl · 1x water",
      time: "7m ago",
      status: "delivered",
      total: "$8,400",
    },
    {
      id: "#4818",
      customer: "Ramon B.",
      items: "3x Cheddar Brutal",
      time: "9m ago",
      status: "delivered",
      total: "$20,700",
    },
  ],
} as const;
