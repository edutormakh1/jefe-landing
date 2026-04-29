"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

const FRICTION_SECTIONS = ["hero", "producto", "calculadora", "waitlist"];
const SLOW_MULTIPLIER = 0.3;
const FAST_MULTIPLIER = 0.8;

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const currentMultiplier = useRef(FAST_MULTIPLIER);
  const targetMultiplier = useRef(FAST_MULTIPLIER);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.06,
      duration: 1.8,
      smoothWheel: true,
      touchMultiplier: 1,
      wheelMultiplier: FAST_MULTIPLIER,
    });

    lenisRef.current = lenis;

    const observers: IntersectionObserver[] = [];

    FRICTION_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            targetMultiplier.current = SLOW_MULTIPLIER;
          }
        },
        { threshold: [0.4] }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const allSections = document.querySelectorAll("section[id]");
    allSections.forEach((el) => {
      if (FRICTION_SECTIONS.includes(el.id)) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            targetMultiplier.current = FAST_MULTIPLIER;
          }
        },
        { threshold: [0.4] }
      );
      observer.observe(el);
      observers.push(observer);
    });

    function raf(time: number) {
      const diff = targetMultiplier.current - currentMultiplier.current;
      currentMultiplier.current += diff * 0.05;
      lenis.options.wheelMultiplier = currentMultiplier.current;
      lenis.options.touchMultiplier = currentMultiplier.current * 2;
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      observers.forEach((o) => o.disconnect());
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
