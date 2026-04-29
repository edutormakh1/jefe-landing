"use client";

import { motion } from "motion/react";
import { useEffect, useState, useCallback } from "react";

type Brand =
  | { type: "image"; src: string; alt: string; height?: number }
  | { type: "text"; text: string; alt: string };

const SLOT_HEIGHT = 48;

const LOGO_H = 30;

const SLOTS: Brand[][] = [
  [
    { type: "image", src: "/logos/starbucks.png", alt: "Starbucks", height: 68 },
    { type: "image", src: "/logos/kfc.png", alt: "KFC" },
    { type: "image", src: "/logos/wingstop.svg", alt: "Wingstop" },
  ],
  [
    { type: "image", src: "/logos/subway.png", alt: "Subway", height: 68 },
    { type: "image", src: "/logos/dunkin.png", alt: "Dunkin'" },
    { type: "image", src: "/logos/chick-fil-a.svg", alt: "Chick-fil-A" },
  ],
  [
    { type: "image", src: "/logos/five-guys.svg", alt: "Five Guys" },
    { type: "image", src: "/logos/popeyes.svg", alt: "Popeyes" },
    { type: "image", src: "/logos/starbucks.png", alt: "Starbucks", height: 68 },
  ],
  [
    { type: "image", src: "/logos/chick-fil-a.svg", alt: "Chick-fil-A" },
    { type: "image", src: "/logos/five-guys.svg", alt: "Five Guys" },
    { type: "image", src: "/logos/kfc.png", alt: "KFC" },
  ],
  [
    { type: "image", src: "/logos/wingstop.svg", alt: "Wingstop" },
    { type: "image", src: "/logos/subway.png", alt: "Subway", height: 68 },
    { type: "image", src: "/logos/popeyes.svg", alt: "Popeyes" },
  ],
];

const BATCH_COUNT = SLOTS[0].length;

function BrandItem({ brand }: { brand: Brand }) {
  if (brand.type === "image") {
    const h = brand.height ?? LOGO_H;
    /* eslint-disable @next/next/no-img-element */
    return (
      <img
        src={brand.src}
        alt={brand.alt}
        style={{ height: h, width: "auto", maxWidth: 160 }}
        className="brightness-0 invert opacity-90 object-contain"
      />
    );
  }
  return (
    <span className="font-display text-[20px] font-bold tracking-tight text-white/90 sm:text-[24px]">
      {brand.text}
    </span>
  );
}

function LogoSlot({
  brands,
  batchIndex,
  snapBack,
}: {
  brands: Brand[];
  batchIndex: number;
  snapBack: boolean;
}) {
  const allBrands = [...brands, brands[0]];

  return (
    <div
      className="w-full"
      style={{
        height: SLOT_HEIGHT,
        overflow: "hidden",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
      }}
    >
      <motion.div
        animate={{ y: -batchIndex * SLOT_HEIGHT }}
        transition={
          snapBack
            ? { duration: 0 }
            : { duration: 1.4, ease: [0.32, 0.72, 0, 1] }
        }
        className="flex w-full flex-col"
      >
        {allBrands.map((brand, i) => (
          <div
            key={`${brand.alt}-${i}`}
            className="flex w-full items-center justify-center whitespace-nowrap"
            style={{ height: SLOT_HEIGHT }}
          >
            <BrandItem brand={brand} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroLogoStrip() {
  const [batchIndex, setBatchIndex] = useState(0);
  const [snapBack, setSnapBack] = useState(false);

  const advance = useCallback(() => {
    const nextIndex = batchIndex + 1;
    if (nextIndex > BATCH_COUNT) return;

    if (nextIndex === BATCH_COUNT) {
      setSnapBack(false);
      setBatchIndex(BATCH_COUNT);
      setTimeout(() => {
        setSnapBack(true);
        setBatchIndex(0);
        setTimeout(() => setSnapBack(false), 50);
      }, 1500);
    } else {
      setSnapBack(false);
      setBatchIndex(nextIndex);
    }
  }, [batchIndex]);

  useEffect(() => {
    const interval = setInterval(advance, 3000);
    return () => clearInterval(interval);
  }, [advance]);

  return (
    <div className="container-prose pointer-events-none absolute inset-x-0 bottom-14 z-10 lg:bottom-16">
      <div className="flex items-center justify-around gap-x-2 sm:gap-x-4">
        {SLOTS.map((brands, i) => (
          <div
            key={i}
            className={
              i >= 3
                ? "hidden flex-1 lg:block"
                : i >= 2
                  ? "hidden flex-1 sm:block"
                  : "min-w-0 flex-1"
            }
          >
            <LogoSlot
              brands={brands}
              batchIndex={batchIndex}
              snapBack={snapBack}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
