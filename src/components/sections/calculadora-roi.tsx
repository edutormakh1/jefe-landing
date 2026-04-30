"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CalculatorContent, CalculatorConfig } from "@/i18n/types";
import { SECTION_IDS } from "@/lib/constants";

type Props = { content: CalculatorContent; config: CalculatorConfig };

export function CalculadoraROI({ content, config }: Props) {
  const [pedidos, setPedidos] = useState<number>(config.defaults.pedidos);
  const [ticket, setTicket] = useState<number>(config.defaults.ticket);
  const [comision, setComision] = useState<number>(config.defaults.comision);

  const formatARS = (n: number) =>
    new Intl.NumberFormat(config.locale, {
      style: "currency",
      currency: config.currency,
      maximumFractionDigits: 0,
    }).format(n);

  const formatN = (n: number) => new Intl.NumberFormat(config.locale).format(n);

  const ventas = pedidos * ticket;
  const perdidoMes = Math.round(ventas * (comision / 100));
  const perdidoAnio = perdidoMes * 12;

  return (
    <section id={SECTION_IDS.calculadora} className="relative section-y bg-jefe-dark text-white">
      <div className="container-prose">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-jefe-lime">{content.eyebrow}</p>
            <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px]">
              ¿Cuánta plata le estás <span className="text-gray-300">regalando</span> a las apps?
            </h2>
            <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-gray-300">
              {content.description}
            </p>

            <div className="mt-10 space-y-8">
              <RangeRow
                label={content.sliders[0].label}
                value={pedidos}
                display={formatN(pedidos)}
                min={config.sliders[0].min}
                max={config.sliders[0].max}
                step={config.sliders[0].step}
                onChange={setPedidos}
              />
              <RangeRow
                label={content.sliders[1].label}
                value={ticket}
                display={formatARS(ticket)}
                min={config.sliders[1].min}
                max={config.sliders[1].max}
                step={config.sliders[1].step}
                onChange={setTicket}
              />
              <RangeRow
                label={content.sliders[2].label}
                value={comision}
                display={`${comision}%`}
                min={config.sliders[2].min}
                max={config.sliders[2].max}
                step={config.sliders[2].step}
                onChange={setComision}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ResultCard
              perdidoMes={perdidoMes}
              perdidoAnio={perdidoAnio}
              ventas={ventas}
              content={content}
              recoveryRate={config.recoveryRate}
              formatARS={formatARS}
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
        <label className="text-[13px] font-medium text-gray-300">{label}</label>
        <span className="font-display text-[24px] tracking-tight text-white">{display}</span>
      </div>
      <div className="relative">
        <div className="absolute inset-y-1/2 left-0 right-0 -translate-y-1/2 h-1 rounded-full bg-gray-700" />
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
          background: #FFFFFF;
          border: 2px solid #AEE86F;
          box-shadow: 0 0 0 6px rgba(174, 232, 111, 0.18);
          cursor: grab;
          transition: transform 120ms ease;
        }
        .custom-range::-webkit-slider-thumb:active { cursor: grabbing; transform: scale(1.1); }
        .custom-range::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 2px solid #AEE86F;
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
  content,
  recoveryRate,
  formatARS,
}: {
  perdidoMes: number;
  perdidoAnio: number;
  ventas: number;
  content: CalculatorContent;
  recoveryRate: number;
  formatARS: (n: number) => string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-700/50 bg-gray-900 p-7 sm:p-10">
      <p className="text-[13px] font-semibold text-gray-400">{content.results.lossLabel}</p>

      <div className="mt-6 flex items-baseline gap-3">
        <AnimatedNumber
          value={perdidoMes}
          format={formatARS}
          className="font-display text-[64px] leading-none tracking-[-0.03em] text-destructive sm:text-[88px]"
        />
        <span className="text-[14px] text-gray-400">{content.results.perMonth}</span>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <AnimatedNumber
          value={perdidoAnio}
          format={formatARS}
          className="font-display text-[26px] tracking-tight text-gray-200"
        />
        <span className="text-[12px] text-gray-400">{content.results.perYear}</span>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-700/50 bg-gray-700/30">
        <div className="bg-gray-900 p-5">
          <p className="text-[12px] font-semibold text-gray-400">{content.results.salesLabel}</p>
          <AnimatedNumber
            value={ventas}
            format={formatARS}
            className="mt-2 block font-display text-[22px] tracking-tight text-white"
          />
        </div>
        <div className="bg-gray-900 p-5">
          <p className="text-[12px] font-semibold text-gray-400">
            {content.results.recoverableLabel}
          </p>
          <AnimatedNumber
            value={Math.round(perdidoMes * recoveryRate)}
            format={formatARS}
            className="mt-2 block font-display text-[22px] tracking-tight text-jefe-lime"
          />
        </div>
      </div>

      <a
        href={content.cta.href}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-jefe-lime px-5 py-3.5 text-[14px] font-semibold text-jefe-dark transition-all hover:bg-jefe-lime/90 sm:w-auto"
      >
        {content.cta.label}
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
