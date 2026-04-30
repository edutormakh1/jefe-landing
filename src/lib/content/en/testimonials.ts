export const testimonialsContent = {
  eyebrow: "Real results",
  title: {
    text: "{highlight} that already\nstopped fighting with the apps.",
    highlight: "Restaurants",
  },
  disclaimer: "Metrics and case studies to be updated with pilot customers in the coming months.",
} as const;

export const TESTIMONIALS = [
  {
    name: "Mike Brennan",
    role: "Owner · The Grill House",
    location: "Austin, TX · 1 location",
    quote:
      "Three months with Jefe and 42% of our orders come through WhatsApp. No commissions, we own the customer data, and zero manual entry.",
    metric: "+42%",
    metricLabel: "own-channel orders",
  },
  {
    name: "Sarah Chen",
    role: "Ops Manager · Tokyo Sushi Co.",
    location: "Miami, FL · 4 locations",
    quote:
      "We replaced our WhatsApp guy. The agent handles everything now, never gets it wrong, and alerts us if a location falls behind. Operations completely changed.",
    metric: "0",
    metricLabel: "order errors",
  },
  {
    name: "Jessica Morales",
    role: "Founder · Central Café",
    location: "Denver, CO · café",
    quote:
      "With Jefe's customer database I send promos to anyone who hasn't ordered in 30 days. Recovered 25% of revenue I was leaving on the table.",
    metric: "+25%",
    metricLabel: "monthly revenue",
  },
] as const;
