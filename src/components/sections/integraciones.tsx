import Image from "next/image";
import type { IntegrationsContent, Integration } from "@/i18n/types";
import { SECTION_IDS } from "@/lib/constants";

type Props = { content: IntegrationsContent; integrations: readonly Integration[] };

export function Integraciones({ content, integrations }: Props) {
  return (
    <section id={SECTION_IDS.integraciones} className="relative section-y bg-secondary">
      <div className="container-prose">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold text-jefe-green">{content.eyebrow}</p>
          <h2 className="mt-4 font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[52px]">
            Conectado a las herramientas que <span className="text-foreground/55">ya</span> usás.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[15.5px] leading-relaxed text-foreground/65">
            {content.description}
          </p>
        </div>

        <div className="mt-16">
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
            <div className="grid grid-cols-2 items-center justify-items-center gap-y-10 sm:grid-cols-4 lg:grid-cols-7 lg:gap-y-0">
              {integrations.map((i) => (
                <div
                  key={i.name}
                  className="flex h-12 items-center justify-center grayscale opacity-65 transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  title={i.name}
                >
                  <Image
                    src={i.src}
                    alt={i.name}
                    width={120}
                    height={i.h}
                    className="object-contain"
                    style={{ height: i.h, width: "auto" }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[12.5px] text-foreground/55">
            {content.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-border bg-card px-3 py-1.5 font-mono"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
