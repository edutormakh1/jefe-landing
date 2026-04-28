"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";

type Metric = {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  caption: string;
};

const metrics: Metric[] = [
  {
    value: 1.2,
    suffix: "M",
    prefix: "+",
    label: "pedidos procesados",
    caption: "por canal propio en el último año",
  },
  {
    value: 87,
    suffix: "%",
    label: "automatización",
    caption: "del flujo de pedidos por agente IA",
  },
  {
    value: 28,
    suffix: "min",
    label: "ahorro por turno",
    caption: "en tiempo del equipo de cocina",
  },
  {
    value: 0,
    suffix: "%",
    label: "comisiones",
    caption: "a apps de delivery. Cero. Nunca.",
  },
];

export function MetricClaims() {
  return (
    <section className="relative section-y bg-background">
      <div className="container-prose">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-terracotta">
            La diferencia
          </p>
          <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[56px]">
            Números <em className="italic text-foreground/60">que ningún</em>
            <br />
            partner de delivery te muestra.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Metric key={m.label} metric={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ metric, index }: { metric: Metric; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => {
    if (metric.value < 10) return v.toFixed(1);
    return Math.round(v).toString();
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, metric.value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      delay: index * 0.08,
    });
    return controls.stop;
  }, [inView, count, metric.value, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="border-l border-warm-200 pl-6"
    >
      <div className="flex items-baseline font-display tracking-[-0.04em] text-foreground">
        {metric.prefix && (
          <span className="text-[44px] text-foreground/45">{metric.prefix}</span>
        )}
        <motion.span className="text-[64px] leading-none sm:text-[72px]">
          {display}
        </motion.span>
        <span className="ml-1 font-sans text-[28px] font-light tracking-tight text-foreground/55">
          {metric.suffix}
        </span>
      </div>
      <p className="mt-3 text-[14px] font-medium text-foreground">
        {metric.label}
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/55">
        {metric.caption}
      </p>
    </motion.div>
  );
}
