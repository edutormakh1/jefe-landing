import type { Step } from "@/types";

export const whatsappDemoContent = {
  restaurantName: "El Patrón Burgers",
  statusText: "online",
  inputPlaceholder: "Type a message",
  orderCardTitle: "ORDER CONFIRMATION",
  totalLabel: "Total",
  shippingPrefix: "Delivery to",
  etaPrefix: "Ready in",
} as const;

export const WHATSAPP_STEPS: Step[] = [
  {
    action: "user-message",
    text: "Hey, good morning!",
    message: { id: 1, from: "user", type: "text", text: "Hey, good morning!" },
  },
  { action: "bot-typing", duration: 1400 },
  {
    action: "bot-message",
    message: { id: 2, from: "bot", type: "text", text: "Hey John, good morning!" },
  },
  { action: "pause", duration: 600 },
  {
    action: "user-message",
    text: "I'd like to place an order",
    message: { id: 3, from: "user", type: "text", text: "I'd like to place an order" },
  },
  { action: "bot-typing", duration: 1600 },
  {
    action: "bot-message",
    message: {
      id: 4,
      from: "bot",
      type: "text",
      text: "Sure thing! Let me pull up the menu so you can pick what you'd like",
    },
  },
  { action: "pause", duration: 800 },
  { action: "bot-typing", duration: 1200 },
  {
    action: "bot-message",
    message: {
      id: 5,
      from: "bot",
      type: "link",
      url: "app.chejefe.com",
      title: "El Patrón Burgers · Menu",
      description: "Build your order online",
    },
  },
  { action: "pause", duration: 4500 },
  {
    action: "bot-message",
    message: {
      id: 6,
      from: "user",
      type: "order",
      items: [
        {
          name: "Cheddar Smash",
          qty: 1,
          price: "$6,900",
          mods: ["Extra cheddar", "No lettuce"],
        },
        { name: "Rustic Fries", qty: 1, price: "$3,200" },
        { name: "Coca-Cola 500ml", qty: 1, price: "$1,400" },
        { name: "Sprite 500ml", qty: 1, price: "$1,400" },
      ],
      total: "$12,900",
      address: "123 Main St",
      eta: "~30 min",
    },
  },
  { action: "pause", duration: 1200 },
  { action: "bot-typing", duration: 2200 },
  {
    action: "bot-message",
    message: {
      id: 7,
      from: "bot",
      type: "text",
      text: "Got it — one cheddar smash with extra cheddar and no lettuce, rustic fries, a coke and a sprite. Delivering to 123 Main St, total is $12,900. Sound good?",
    },
  },
  { action: "pause", duration: 800 },
  {
    action: "user-message",
    text: "Yeah let's go",
    message: { id: 8, from: "user", type: "text", text: "Yeah let's go" },
  },
  { action: "bot-typing", duration: 1400 },
  {
    action: "bot-message",
    message: {
      id: 9,
      from: "bot",
      type: "text",
      text: "Awesome! You'll have it in 30 min",
    },
  },
];
