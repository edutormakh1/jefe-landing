const logos = [
  { name: "Brava", style: "font-display italic text-[26px]" },
  { name: "Volcán", style: "font-sans tracking-[-0.04em] text-[22px] font-semibold" },
  { name: "LA COCINA", style: "font-sans tracking-[0.32em] text-[14px] font-semibold" },
  { name: "Patio Norte", style: "font-display text-[24px]" },
  { name: "canalla.", style: "font-sans tracking-[-0.02em] text-[22px] font-medium" },
  { name: "PAMPA HUB", style: "font-mono tracking-[0.18em] text-[13px] font-semibold" },
];

export function LogoCloud() {
  return (
    <section
      aria-label="Restaurantes que confían en Jefe"
      className="relative border-y border-warm-200/60 bg-surface/50 py-10"
    >
      <div className="container-prose">
        <p className="mb-7 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-foreground/45">
          Confían en Jefe restaurantes y cadenas de toda Latinoamérica
        </p>
        <div className="grid grid-cols-3 items-center justify-items-center gap-y-7 sm:grid-cols-6 sm:gap-y-0">
          {logos.map((l) => (
            <span
              key={l.name}
              className={`${l.style} text-foreground/40 grayscale transition-all duration-500 hover:text-foreground/80 hover:grayscale-0`}
              aria-hidden
            >
              {l.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
