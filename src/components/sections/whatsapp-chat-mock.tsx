"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Check, CheckCheck } from "lucide-react";

type Message = {
  id: number;
  from: "user" | "agent";
  text?: string;
  card?: { items: { name: string; price: string }[] };
};

const SCRIPT: Message[] = [
  { id: 1, from: "user", text: "Hola, quiero pedir 🍔" },
  { id: 2, from: "agent", text: "¡Hola! Soy Jefe 👋 ¿Qué te tentamos hoy?" },
  {
    id: 3,
    from: "agent",
    card: {
      items: [
        { name: "Cheddar Brutal · 200g", price: "$6.900" },
        { name: "Papas trufa", price: "$3.200" },
        { name: "Coca 500ml", price: "$1.400" },
      ],
    },
  },
  { id: 4, from: "user", text: "1 cheddar y 1 papa, gracias" },
  { id: 5, from: "agent", text: "Va. ¿Confirmás $10.100 con envío a Sarmiento 1234?" },
  { id: 6, from: "user", text: "Sí" },
  { id: 7, from: "agent", text: "Listo. Pedido #4821 en preparación, sale en 28 min 🛵" },
];

const TYPING_DELAY_MS = 900;
const READ_DELAY_MS = 700;
const RESET_AFTER_MS = 3500;

export function WhatsAppChatMock() {
  const [visible, setVisible] = useState<Message[]>([]);
  const [typing, setTyping] = useState<"user" | "agent" | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const run = async () => {
      setVisible([]);
      setTyping(null);
      for (let i = 0; i < SCRIPT.length; i++) {
        if (cancelled) return;
        const msg = SCRIPT[i];
        // Show typing indicator first
        setTyping(msg.from);
        await new Promise((r) => {
          timer = setTimeout(r, TYPING_DELAY_MS);
        });
        if (cancelled) return;
        setTyping(null);
        setVisible((v) => [...v, msg]);
        await new Promise((r) => {
          timer = setTimeout(r, READ_DELAY_MS);
        });
      }
      if (cancelled) return;
      await new Promise((r) => {
        timer = setTimeout(r, RESET_AFTER_MS);
      });
      if (!cancelled) setTick((t) => t + 1);
    };

    run();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [tick]);

  return (
    <div className="relative w-full max-w-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-[#111B21] text-white shadow-[0_30px_60px_-15px_rgba(17,57,51,0.45)] backdrop-blur-xl">
      {/* WhatsApp header */}
      <div className="flex items-center gap-3 bg-[#202C33] px-4 py-3.5">
        <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-full bg-jefe-green ring-2 ring-jefe-lime/30">
          <span className="absolute inset-0 flex items-center justify-center font-display text-[15px] italic text-jefe-lime">
            J
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold leading-tight">Jefe · El Patrón</p>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
            </span>
            en línea
          </div>
        </div>
        <div className="flex gap-1.5 opacity-50">
          <span className="block h-1 w-1 rounded-full bg-white/60" />
          <span className="block h-1 w-1 rounded-full bg-white/60" />
          <span className="block h-1 w-1 rounded-full bg-white/60" />
        </div>
      </div>

      {/* Chat body */}
      <div
        className="relative flex h-[420px] flex-col gap-1.5 overflow-hidden px-3 py-4"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(174,232,111,0.04), transparent 35%), radial-gradient(circle at 82% 78%, rgba(174,232,111,0.04), transparent 35%)",
          backgroundColor: "#0B141A",
        }}
      >
        <AnimatePresence initial={false}>
          {visible.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
              className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.card ? (
                <div className="w-[78%] overflow-hidden rounded-xl rounded-tl-sm border border-white/5 bg-[#202C33]">
                  <div className="space-y-2 p-3">
                    {m.card.items.map((it) => (
                      <div
                        key={it.name}
                        className="flex items-center justify-between rounded-md bg-white/[0.03] px-2.5 py-2 text-[13px]"
                      >
                        <span className="text-white/90">{it.name}</span>
                        <span className="font-mono text-[12px] text-jefe-lime">{it.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div
                  className={`relative max-w-[78%] rounded-xl px-3 py-1.5 text-[13.5px] leading-snug ${
                    m.from === "user"
                      ? "rounded-tr-sm bg-[#005C4B] text-white"
                      : "rounded-tl-sm bg-[#202C33] text-white"
                  }`}
                >
                  <span>{m.text}</span>
                  <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[10px] text-white/55">
                    <span>{formatTime()}</span>
                    {m.from === "user" && <CheckCheck size={13} className="text-[#53BDEB]" />}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${typing === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`flex items-center gap-1 rounded-xl px-3 py-2 ${
                  typing === "user"
                    ? "rounded-tr-sm bg-[#005C4B]/70"
                    : "rounded-tl-sm bg-[#202C33]/70"
                }`}
              >
                <Dot delay={0} />
                <Dot delay={0.15} />
                <Dot delay={0.3} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-2 bg-[#202C33] px-3 py-2.5">
        <div className="flex-1 rounded-full bg-[#2A3942] px-3 py-2 text-[12px] text-white/40">
          Escribí un mensaje
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-jefe-lime text-jefe-dark">
          <Check size={14} strokeWidth={2.5} />
        </div>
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

function formatTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
