import Image from "next/image";
import Link from "next/link";
import type { FooterContent } from "@/i18n/types";
import type { FooterColumn } from "@/types";

type Props = { content: FooterContent; columns: readonly FooterColumn[] };

export function Footer({ content, columns }: Props) {
  return (
    <footer className="relative overflow-hidden bg-jefe-dark text-gray-200">
      <div className="container-prose pt-24 pb-12">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <Image
              src="/images/jefe-logo-white.svg"
              alt="Jefe"
              width={88}
              height={32}
              className="h-8 w-auto"
            />
            <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-gray-300">
              {content.description}
            </p>
            <p className="mt-8 text-xs text-gray-400">{content.madeIn}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="text-[13px] font-semibold text-jefe-lime">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1" />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-gray-700/60 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>{content.copyright(new Date().getFullYear())}</p>
          <div className="flex items-center gap-6">
            {content.legalLinks.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-jefe-lime/30"
      />
    </footer>
  );
}
