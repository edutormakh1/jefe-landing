import type { Step } from "@/types";

export const whatsappDemoContent = {
  restaurantName: "El Patrón Burgers",
  statusText: "en línea",
  inputPlaceholder: "Escribí un mensaje",
  orderCardTitle: "CONFIRMACIÓN DE PEDIDO",
  totalLabel: "Total",
  shippingPrefix: "Envío a",
  etaPrefix: "Sale en",
} as const;

export const WHATSAPP_STEPS: Step[] = [
  {
    action: "user-message",
    text: "Hola, buen dia!",
    message: { id: 1, from: "user", type: "text", text: "Hola, buen dia!" },
  },
  { action: "bot-typing", duration: 1400 },
  {
    action: "bot-message",
    message: { id: 2, from: "bot", type: "text", text: "Hola Juan, buen dia!" },
  },
  { action: "pause", duration: 600 },
  {
    action: "user-message",
    text: "Quiero hacer un pedido",
    message: { id: 3, from: "user", type: "text", text: "Quiero hacer un pedido" },
  },
  { action: "bot-typing", duration: 1600 },
  {
    action: "bot-message",
    message: {
      id: 4,
      from: "bot",
      type: "text",
      text: "Dale perfecto! Te paso el menú así elegís tranqui",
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
      title: "El Patrón Burgers · Menú",
      description: "Armá tu pedido online",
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
          price: "$6.900",
          mods: ["Extra cheddar", "Sin lechuga"],
        },
        { name: "Papas Rústicas", qty: 1, price: "$3.200" },
        { name: "Coca-Cola 500ml", qty: 1, price: "$1.400" },
        { name: "Sprite 500ml", qty: 1, price: "$1.400" },
      ],
      total: "$12.900",
      address: "Sarmiento 1234",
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
      text: "Dale, un cheddar con extra cheddar y sin lechuga, unas papas, una coca y una sprite. Te lo mando a Sarmiento 1234, queda en $12.900. Todo bien?",
    },
  },
  { action: "pause", duration: 800 },
  {
    action: "user-message",
    text: "Sí dale",
    message: { id: 8, from: "user", type: "text", text: "Sí dale" },
  },
  { action: "bot-typing", duration: 1400 },
  {
    action: "bot-message",
    message: {
      id: 9,
      from: "bot",
      type: "text",
      text: "Espectacular! En 30 min lo tenés",
    },
  },
];
