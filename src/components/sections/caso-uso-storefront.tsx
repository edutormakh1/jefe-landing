import type { CasoUsoContent, StorefrontMockupContent } from "@/i18n/types";
import { SplitSection } from "./split-section";

type Props = { content: CasoUsoContent; mockup: StorefrontMockupContent };

export function CasoUsoStorefront({ content, mockup }: Props) {
  return (
    <SplitSection
      eyebrow={content.eyebrow}
      eyebrowColor="green"
      reverse
      title={
        <>
          Tu propio canal. <span className="text-foreground/55">Sin</span> comisiones de delivery,
          sin algoritmo en contra.
        </>
      }
      description={content.description}
      bullets={[...content.bullets]}
      cta={content.cta}
      media={<StorefrontMockup mockup={mockup} />}
    />
  );
}

function StorefrontMockup({ mockup }: { mockup: StorefrontMockupContent }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(31,31,31,0.2)]">
        <div className="flex items-center gap-2 border-b border-border bg-gray-100 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          </div>
          <div className="ml-3 flex flex-1 items-center gap-1.5 rounded-md bg-card px-2.5 py-1 text-[11px] text-foreground/55">
            <svg width="9" height="11" viewBox="0 0 12 14" fill="none" aria-hidden>
              <rect x="2" y="6" width="8" height="6" rx="1" stroke="currentColor" />
              <path d="M4 6V4a2 2 0 014 0v2" stroke="currentColor" />
            </svg>
            <span className="font-mono tracking-tight">{mockup.url}</span>
          </div>
        </div>

        <div className="bg-gray-50 px-6 pb-6 pt-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-jefe-green font-display text-[15px] text-jefe-lime">
                {mockup.restaurantInitial}
              </div>
              <div>
                <p className="font-display text-[18px] leading-none">{mockup.restaurantName}</p>
                <p className="mt-1 text-[11px] text-foreground/55">{mockup.locationInfo}</p>
              </div>
            </div>
            <div className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-foreground/65">
              {mockup.cart}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {mockup.categories.map((cat, i) => (
              <span
                key={cat}
                className={`rounded-full border px-3 py-1.5 text-center text-[11px] font-medium transition-colors ${
                  i === 0
                    ? "border-jefe-green bg-jefe-green text-white"
                    : "border-border bg-background text-foreground/65"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {mockup.products.map((product) => (
              <ProductCard
                key={product.title}
                title={product.title}
                tag={product.tag}
                price={product.price}
                accent={product.accent}
                rating={product.rating}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  title,
  tag,
  price,
  accent,
  rating,
}: {
  title: string;
  tag: string;
  price: string;
  accent: "lime" | "green";
  rating: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <div
        className={`relative aspect-[4/3] ${
          accent === "lime" ? "bg-jefe-lime/30" : "bg-jefe-green/15"
        }`}
      >
        <div className="absolute inset-0 grain opacity-30" />
        <span className="absolute bottom-2 right-2 rounded-md bg-background/90 px-1.5 py-0.5 font-mono text-[10px] tracking-tight text-foreground/70">
          {rating}
        </span>
      </div>
      <div className="p-3">
        <p className="text-[12.5px] font-semibold leading-tight text-foreground">{title}</p>
        <p className="mt-0.5 text-[11px] text-foreground/55">{tag}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-[12px] font-medium text-foreground">{price}</span>
          <span className="rounded-full bg-jefe-green text-[11px] font-medium text-white px-2.5 py-0.5">
            +
          </span>
        </div>
      </div>
    </div>
  );
}
