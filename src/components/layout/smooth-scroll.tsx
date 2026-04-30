"use client";

import { createContext, useContext, useEffect, useRef, type MutableRefObject } from "react";
import Lenis from "lenis";
import { FRICTION_SECTION_IDS } from "@/lib/constants";

const SLOW_MULTIPLIER = 0.3;
const FAST_MULTIPLIER = 0.8;

const LenisContext = createContext<MutableRefObject<Lenis | null> | null>(null);

export function useLenisRef() {
  return useContext(LenisContext);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const currentMultiplier = useRef(FAST_MULTIPLIER);
  const targetMultiplier = useRef(FAST_MULTIPLIER);

  useEffect(() => {
    const instance = new Lenis({
      lerp: 0.06,
      duration: 1.8,
      smoothWheel: true,
      touchMultiplier: 1,
      wheelMultiplier: FAST_MULTIPLIER,
    });

    lenisRef.current = instance;

    const observers: IntersectionObserver[] = [];

    FRICTION_SECTION_IDS.forEach((id) => {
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
      if (FRICTION_SECTION_IDS.includes(el.id)) return;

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
      instance.options.wheelMultiplier = currentMultiplier.current;
      instance.options.touchMultiplier = currentMultiplier.current * 2;
      instance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      observers.forEach((o) => o.disconnect());
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}
