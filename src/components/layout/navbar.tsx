"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavContent } from "@/i18n/types";
import { useLenisRef } from "@/components/layout/smooth-scroll";

const SCROLL_SPEED = 1200;

type Props = { content: NavContent };

export function Navbar({ content }: Props) {
  const [open, setOpen] = useState(false);
  const lenisRef = useLenisRef();

  const handleScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const lenis = lenisRef?.current;
      if (!lenis) return;

      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (!el) return;

      const distance = Math.abs(el.getBoundingClientRect().top);
      const duration = Math.min(Math.max(distance / SCROLL_SPEED, 0.4), 3);

      lenis.scrollTo(el, { duration, easing: (t: number) => t });
      history.pushState(null, "", href);
    },
    [lenisRef]
  );

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="flex h-14 items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center transition-opacity hover:opacity-80">
          <Image
            src="/images/jefe-logo-dark.svg"
            alt="Jefe"
            width={72}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-9 md:flex">
          {content.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleScroll(e, l.href)}
              className="text-[13px] font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={content.cta.href}
          onClick={(e) => handleScroll(e, content.cta.href)}
          className="ml-auto hidden rounded-full bg-jefe-green px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-jefe-green/90 hover:shadow-lg hover:shadow-jefe-green/15 md:inline-flex"
        >
          {content.cta.label}
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="ml-auto text-foreground md:hidden"
          aria-label={open ? content.mobileMenu.closeLabel : content.mobileMenu.openLabel}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-prose flex flex-col gap-4 py-6">
            {content.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  setOpen(false);
                  handleScroll(e, l.href);
                }}
                className="text-sm font-medium text-foreground/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href={content.cta.href}
              onClick={(e) => {
                setOpen(false);
                handleScroll(e, content.cta.href);
              }}
              className="mt-2 rounded-full bg-jefe-green px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              {content.cta.label}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
