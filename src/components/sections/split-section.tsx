import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Bullet = { label: string; description: string };

type Props = {
  eyebrow: string;
  eyebrowColor?: "lime" | "green";
  title: React.ReactNode;
  description: string;
  bullets?: Bullet[];
  cta?: { label: string; href: string };
  reverse?: boolean;
  variant?: "default" | "dark";
  media: React.ReactNode;
  id?: string;
};

const eyebrowColors = {
  lime: "text-jefe-lime",
  green: "text-jefe-green",
};

export function SplitSection({
  eyebrow,
  eyebrowColor = "green",
  title,
  description,
  bullets,
  cta,
  reverse = false,
  variant = "default",
  media,
  id,
}: Props) {
  const dark = variant === "dark";
  return (
    <section
      id={id}
      className={cn(
        "section-y relative overflow-hidden",
        dark ? "bg-jefe-dark text-gray-200" : "bg-background text-foreground"
      )}
    >
      <div className="container-prose">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16",
            reverse && "lg:[&>*:first-child]:order-2"
          )}
        >
          <div className="lg:col-span-5">
            <p
              className={cn(
                "text-[13px] font-semibold",
                dark ? "text-jefe-lime" : eyebrowColors[eyebrowColor]
              )}
            >
              {eyebrow}
            </p>
            <h2
              className={cn(
                "mt-4 font-display text-[36px] leading-[1.06] tracking-[-0.025em] sm:text-[44px] lg:text-[52px]",
                dark ? "text-white" : "text-foreground"
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "mt-5 max-w-md text-pretty text-[15.5px] leading-relaxed sm:text-[16px]",
                dark ? "text-gray-300" : "text-foreground/65"
              )}
            >
              {description}
            </p>

            {bullets && (
              <ul className="mt-8 space-y-5">
                {bullets.map((b) => (
                  <li key={b.label} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full",
                        dark ? "bg-jefe-lime" : "bg-jefe-green"
                      )}
                    />
                    <div>
                      <p
                        className={cn(
                          "text-[14px] font-medium",
                          dark ? "text-white" : "text-foreground"
                        )}
                      >
                        {b.label}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-[13.5px] leading-relaxed",
                          dark ? "text-gray-300" : "text-foreground/60"
                        )}
                      >
                        {b.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {cta && (
              <a
                href={cta.href}
                className={cn(
                  "group mt-9 inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors",
                  dark
                    ? "text-gray-100 hover:text-jefe-lime"
                    : "text-foreground hover:text-jefe-green"
                )}
              >
                {cta.label}
                <ChevronRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="relative">{media}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
