"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Send, ChevronLeft, Video, Phone } from "lucide-react";

type TextMsg = { id: number; from: "user" | "bot"; type: "text"; text: string };
type LinkMsg = {
  id: number;
  from: "bot";
  type: "link";
  url: string;
  title: string;
  description: string;
};
type OrderMsg = {
  id: number;
  from: "user" | "bot";
  type: "order";
  items: { name: string; qty: number; price: string; mods?: string[] }[];
  total: string;
  address?: string;
  eta?: string;
};
type Message = TextMsg | LinkMsg | OrderMsg;

type Step =
  | { action: "user-message"; text: string; message: Message }
  | { action: "bot-typing"; duration: number }
  | { action: "bot-message"; message: Message }
  | { action: "pause"; duration: number };

const CHAR_DELAY = 55;
const POST_TYPE_PAUSE = 500;
const POST_SEND_PAUSE = 800;
const POST_BOT_MSG_PAUSE = 1000;

const STEPS: Step[] = [
  {
    action: "user-message",
    text: "Hola, buen dia!",
    message: { id: 1, from: "user", type: "text", text: "Hola, buen dia!" },
  },
  { action: "bot-typing", duration: 1400 },
  {
    action: "bot-message",
    message: {
      id: 2,
      from: "bot",
      type: "text",
      text: "Hola Juan, buen dia!",
    },
  },
  { action: "pause", duration: 600 },
  {
    action: "user-message",
    text: "Quiero hacer un pedido",
    message: {
      id: 3,
      from: "user",
      type: "text",
      text: "Quiero hacer un pedido",
    },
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

export function WhatsAppDemo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = chatBodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, showTyping]);

  useEffect(() => {
    if (!started) return;

    let cancelled = false;
    const sleep = (ms: number) =>
      new Promise<void>((r) => {
        timerRef.current = setTimeout(r, ms);
      });

    async function run() {
      for (const step of STEPS) {
        if (cancelled) return;

        switch (step.action) {
          case "user-message": {
            for (let i = 1; i <= step.text.length; i++) {
              if (cancelled) return;
              setInputText(step.text.slice(0, i));
              await sleep(CHAR_DELAY);
            }
            await sleep(POST_TYPE_PAUSE);
            if (cancelled) return;
            setInputText("");
            setMessages((prev) => [...prev, step.message]);
            await sleep(POST_SEND_PAUSE);
            break;
          }
          case "bot-typing": {
            setShowTyping(true);
            await sleep(step.duration);
            if (cancelled) return;
            setShowTyping(false);
            break;
          }
          case "bot-message": {
            setMessages((prev) => [...prev, step.message]);
            await sleep(POST_BOT_MSG_PAUSE);
            break;
          }
          case "pause": {
            await sleep(step.duration);
            break;
          }
        }
      }
    }

    run();

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [started]);

  return (
    <div ref={wrapperRef} className="flex justify-center">
      <div
        aria-hidden
        className="relative flex flex-col overflow-hidden rounded-[48px] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_2px_4px_-1px_rgba(0,0,0,0.3),0_20px_40px_-8px_rgba(0,0,0,0.45),0_40px_80px_-16px_rgba(0,0,0,0.3)]"
        style={{ width: 320, padding: 8 }}
      >
        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-[14px] z-20 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-black" />

        {/* Screen */}
        <div
          className="relative flex flex-col overflow-hidden rounded-[40px] bg-[#111B21]"
          style={{ height: 640 }}
        >
          <StatusBar />
          <WAHeader />

          <div
            ref={chatBodyRef}
            className="flex-1 overflow-y-auto overflow-x-hidden px-2.5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{
              backgroundColor: "#0B141A",
              backgroundImage:
                "radial-gradient(circle at 18% 20%, rgba(174,232,111,0.04), transparent 35%), radial-gradient(circle at 82% 78%, rgba(174,232,111,0.04), transparent 35%)",
            }}
          >
            <div className="flex flex-col gap-1.5">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <ChatMessage key={m.id} message={m} />
                ))}
              </AnimatePresence>

              <AnimatePresence>
                {showTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-xl rounded-tl-sm bg-[#202C33]/70 px-3 py-2">
                      <Dot delay={0} />
                      <Dot delay={0.15} />
                      <Dot delay={0.3} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <InputBar text={inputText} />
        </div>

        {/* Home indicator */}
        <div className="flex justify-center py-2">
          <div className="h-[4px] w-[100px] rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative z-10 flex items-center justify-between px-7 pb-1 pt-[13px] text-[11px] font-semibold text-white">
      <span>{formatTime()}</span>
      <div className="flex items-center gap-1.5">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  );
}

function WAHeader() {
  return (
    <div className="flex items-center gap-2 bg-[#202C33] px-2 py-2.5">
      <ChevronLeft size={18} className="flex-shrink-0 text-white/70" />
      <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full bg-jefe-green ring-2 ring-jefe-lime/30">
        <span className="absolute inset-0 flex items-center justify-center font-display text-[13px] italic text-jefe-lime">
          J
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12.5px] font-semibold leading-tight text-white">
          El Patrón Burgers
        </p>
        <div className="flex items-center gap-1 text-[10px] text-emerald-400">
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
          </span>
          en línea
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Video size={17} className="text-white/60" />
        <Phone size={16} className="text-white/60" />
        <div className="flex flex-col gap-[2.5px]">
          <span className="block h-[3px] w-[3px] rounded-full bg-white/60" />
          <span className="block h-[3px] w-[3px] rounded-full bg-white/60" />
          <span className="block h-[3px] w-[3px] rounded-full bg-white/60" />
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ message }: { message: Message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
      className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
    >
      {message.type === "text" && <TextBubble message={message} />}
      {message.type === "link" && <LinkPreview message={message} />}
      {message.type === "order" && <OrderCard message={message} />}
    </motion.div>
  );
}

function TextBubble({ message }: { message: TextMsg }) {
  const isUser = message.from === "user";
  return (
    <div className="relative max-w-[78%]">
      <BubbleTail side={isUser ? "right" : "left"} color={isUser ? "#005C4B" : "#202C33"} />
      <div
        className={`relative rounded-lg px-[7px] pb-[7px] pt-[5px] text-[12px] leading-[1.4] ${
          isUser
            ? "rounded-tr-none bg-[#005C4B] text-white"
            : "rounded-tl-none bg-[#202C33] text-white"
        }`}
      >
        <span>{message.text}</span>
        <span className={`pointer-events-none inline-block h-px align-bottom ${isUser ? "w-[52px]" : "w-[34px]"}`} />
        <span className="absolute bottom-[3px] right-[5px] flex items-center gap-[3px] text-[10px] leading-none text-white/50">
          <span>{formatTime()}</span>
          {isUser && <DoubleTick />}
        </span>
      </div>
    </div>
  );
}

function LinkPreview({ message }: { message: LinkMsg }) {
  return (
    <div className="relative w-[78%]">
      <BubbleTail side="left" color="#202C33" />
      <div className="overflow-hidden rounded-lg rounded-tl-none bg-[#202C33]">
        <div className="border-l-[3px] border-jefe-green bg-[#1a2e35] p-2.5">
          <p className="text-[11.5px] font-semibold text-white/90">
            {message.title}
          </p>
          <p className="mt-0.5 text-[10.5px] text-white/50">
            {message.description}
          </p>
          <p className="mt-1 text-[10px] text-[#53BDEB]">{message.url}</p>
        </div>
        <div className="flex justify-end px-2 py-1">
          <span className="text-[10px] text-white/50">{formatTime()}</span>
        </div>
      </div>
    </div>
  );
}

function OrderCard({ message }: { message: OrderMsg }) {
  const isUser = message.from === "user";
  return (
    <div className="relative w-[85%]">
      <BubbleTail side={isUser ? "right" : "left"} color={isUser ? "#005C4B" : "#202C33"} />
      <div
        className={`overflow-hidden rounded-lg ${
          isUser
            ? "rounded-tr-none bg-[#005C4B]"
            : "rounded-tl-none bg-[#202C33]"
        }`}
      >
        <div className="p-2.5">
          <p className="mb-2 text-[11.5px] font-semibold text-white/90">
            CONFIRMACIÓN DE PEDIDO
          </p>
          <div className="space-y-1.5">
            {message.items.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white/80">
                    {item.qty}x {item.name}
                  </span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      isUser ? "text-white/70" : "text-jefe-lime"
                    }`}
                  >
                    {item.price}
                  </span>
                </div>
                {item.mods && (
                  <div className="mt-0.5 space-y-px pl-3">
                    {item.mods.map((mod) => (
                      <p key={mod} className="text-[10px] text-white/45">
                        ↳ {mod}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 border-t border-white/15 pt-2">
            <div className="flex items-center justify-between text-[11.5px] font-semibold">
              <span className="text-white/90">Total</span>
              <span className={isUser ? "text-white" : "text-jefe-lime"}>
                {message.total}
              </span>
            </div>
            {message.address && (
              <p className="mt-1 text-[10.5px] text-white/50">
                Envío a {message.address}
              </p>
            )}
            {message.eta && (
              <p className="text-[10.5px] text-white/50">
                Sale en {message.eta}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center justify-end gap-[3px] px-2.5 pb-1.5">
          <span className="text-[10px] text-white/50">{formatTime()}</span>
          {isUser && <DoubleTick />}
        </div>
      </div>
    </div>
  );
}

function DoubleTick() {
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
      <path
        d="M11.5 1L5 8.5L2 5.5"
        stroke="#53BDEB"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 1L8 8.5L6.5 7"
        stroke="#53BDEB"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BubbleTail({ side, color }: { side: "left" | "right"; color: string }) {
  return (
    <div
      className={`absolute top-0 h-0 w-0 ${side === "right" ? "-right-[5px]" : "-left-[5px]"}`}
      style={
        side === "right"
          ? { borderLeft: `6px solid ${color}`, borderBottom: "6px solid transparent" }
          : { borderRight: `6px solid ${color}`, borderBottom: "6px solid transparent" }
      }
    />
  );
}

function InputBar({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-[#202C33] px-2.5 py-2">
      <div className="relative flex min-h-[32px] flex-1 items-center overflow-hidden rounded-full bg-[#2A3942] px-3 py-1.5">
        <span
          className={`text-[11.5px] ${text ? "text-white/90" : "text-white/35"}`}
        >
          {text || "Escribí un mensaje"}
        </span>
        {text && (
          <motion.span
            className="ml-px inline-block h-[13px] w-[1.5px] translate-y-px bg-jefe-lime"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        )}
      </div>
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
          text ? "bg-jefe-lime" : "bg-white/[0.08]"
        }`}
      >
        <Send
          size={12}
          strokeWidth={2.5}
          className={`transition-colors ${text ? "text-[#1a1a1a]" : "text-white/40"}`}
        />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      className="block h-1.5 w-1.5 rounded-full bg-white/55"
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
      transition={{ duration: 0.9, repeat: Infinity, delay }}
    />
  );
}

function SignalIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <rect x="0" y="7" width="2.5" height="3" rx="0.5" fill="white" />
      <rect x="3.5" y="5" width="2.5" height="5" rx="0.5" fill="white" />
      <rect x="7" y="2.5" width="2.5" height="7.5" rx="0.5" fill="white" />
      <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" fill="white" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="13" height="11" viewBox="0 -1 13 11" fill="none">
      <path d="M6.5 8.5a1 1 0 110 2 1 1 0 010-2z" fill="white" />
      <path d="M4 7.2a3.5 3.5 0 015 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 5a6 6 0 019 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M0 2.5a9 9 0 0113 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
      <rect x="0.5" y="0.5" width="19" height="9" rx="2" stroke="white" strokeOpacity="0.4" />
      <rect x="2" y="2" width="16" height="6" rx="1" fill="white" />
      <path d="M21 3.5v3a1 1 0 000-3z" fill="white" fillOpacity="0.4" />
    </svg>
  );
}

function formatTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
