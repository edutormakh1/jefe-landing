export type NavLink = {
  readonly label: string;
  readonly href: string;
};

export type FooterColumn = {
  readonly title: string;
  readonly links: readonly NavLink[];
};

export type TextMsg = { id: number; from: "user" | "bot"; type: "text"; text: string };
export type LinkMsg = {
  id: number;
  from: "bot";
  type: "link";
  url: string;
  title: string;
  description: string;
};
export type OrderMsg = {
  id: number;
  from: "user" | "bot";
  type: "order";
  items: { name: string; qty: number; price: string; mods?: string[] }[];
  total: string;
  address?: string;
  eta?: string;
};
export type Message = TextMsg | LinkMsg | OrderMsg;
export type Step =
  | { action: "user-message"; text: string; message: Message }
  | { action: "bot-typing"; duration: number }
  | { action: "bot-message"; message: Message }
  | { action: "pause"; duration: number };
