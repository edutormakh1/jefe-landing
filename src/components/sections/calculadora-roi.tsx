"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const formatARS = (n: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);

const formatN = (n: number) => new Intl.NumberFormat("es-AR").format(n);

export function CalculadoraROI() {
  const [pedidos, setPedidos] = useState(1000);
  const [ticket, setTicket] = useState(40000);
  const [comision, setComision] = useState(30);

  const ventas = pedidos * ticket;
  const perdidoMes = Math.round(ventas * (comision / 100));
  const perdidoAnio = perdidoMes * 12;

  return (
    <section id="calculadora" className="relative section-y bg-jefe-dark text-warm-50">
      <div className="container-prose">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-jefe-lime">
              Calculadora
            </p>
            <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-warm-50 sm:text-[56px]">
              ¿Cuánta plata le estás <em className="italic text-warm-300">regalando</em> a las apps?
            </h2>
            <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-warm-300">
              Movés los sliders y ves cuánto margen perdés. La cuenta sirve para Rappi, PedidosYa, Uber Eats. La realidad duele, pero se arregla.
            </p>

            <div className="mt-10 space-y-8">
              <RangeRow
                label="Pedidos por mes"
                value={pedidos}
                display={formatN(pedidos)}
                min={100}
                max={50000}
                step={100}
                onChange={setPedidos}
              />
              <RangeRow
                label="Ticket promedio"
                value={ticket}
                display={formatARS(ticket)}
                min={1000}
                max={120000}
                step={500}
                onChange={setTicket}
              />
              <RangeRow
                label="Comisión de la app"
                value={comision}
                display={`${comision}%`}
                min={5}
                max={50}
                step={1}
                onChange={setComision}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ResultCard
              perdidoMes={perdidoMes}
              perdidoAnio={perdidoAnio}
              ventas={ventas}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function RangeRow({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <label className="text-[12px] font-medium uppercase tracking-[0.16em] text-warm-300">
          {label}
        </label>
        <span className="font-display text-[24px] tracking-tight text-warm-50">
          {display}
        </span>
      </div>
      <div className="relative">
        <div className="absolute inset-y-1/2 left-0 right-0 -translate-y-1/2 h-1 rounded-full bg-warm-700" />
        <div
          className="absolute inset-y-1/2 left-0 -translate-y-1/2 h-1 rounded-full bg-jefe-lime"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="custom-range relative z-10 h-1 w-full cursor-pointer appearance-none bg-transparent focus:outline-none"
        />
      </div>
      <style>{`
        .custom-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: oklch(0.96 0.012 80);
          border: 2px solid oklch(0.88 0.17 128);
          box-shadow: 0 0 0 6px oklch(0.88 0.17 128 / 0.18);
          cursor: grab;
          transition: transform 120ms ease;
        }
        .custom-range::-webkit-slider-thumb:active { cursor: grabbing; transform: scale(1.1); }
        .custom-range::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: oklch(0.96 0.012 80);
          border: 2px solid oklch(0.88 0.17 128);
          cursor: grab;
        }
      `}</style>
    </div>
  );
}

function ResultCard({
  perdidoMes,
  perdidoAnio,
  ventas,
}: {
  perdidoMes: number;
  perdidoAnio: number;
  ventas: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-warm-700/40 bg-warm-900 p-7 sm:p-10">
      <div
        aria-hidden
        className="absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.21 28 / 0.6), transparent 70%)",
        }}
      />

      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-warm-400">
        Estás dejando ir
      </p>

      <div className="mt-6 flex items-baseline gap-3">
        <AnimatedNumber
          value={perdidoMes}
          format={formatARS}
          className="font-display text-[64px] leading-none tracking-[-0.03em] text-destructive sm:text-[88px]"
        />
        <span className="text-[14px] text-warm-400">por mes</span>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <AnimatedNumber
          value={perdidoAnio}
          format={formatARS}
          className="font-display text-[26px] tracking-tight text-warm-200"
        />
        <span className="text-[12px] text-warm-400">por año · margen perdido</span>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-warm-700/40 bg-warm-700/20">
        <div className="bg-warm-900 p-5">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-warm-400">
            Ventas mensuales
          </p>
          <AnimatedNumber
            value={ventas}
            format={formatARS}
            className="mt-2 block font-display text-[22px] tracking-tight text-warm-50"
          />
        </div>
        <div className="bg-warm-900 p-5">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-warm-400">
            Recuperable con Jefe
          </p>
          <AnimatedNumber
            value={Math.round(perdidoMes * 0.85)}
            format={formatARS}
            className="mt-2 block font-display text-[22px] tracking-tight text-jefe-lime"
          />
        </div>
      </div>

      <a
        href="#waitlist"
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-jefe-lime px-5 py-3.5 text-[14px] font-semibold text-jefe-dark transition-all hover:bg-jefe-lime/90 sm:w-auto"
      >
        Quiero recuperar este margen
      </a>
    </div>
  );
}

function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-10%" });
  const motionVal = useMotionValue(value);
  const display = useTransform(motionVal, (v) => format(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [value, motionVal, inView]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
