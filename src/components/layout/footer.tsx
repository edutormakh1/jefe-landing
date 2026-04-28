import Image from "next/image";
import Link from "next/link";

const cols = [
  {
    title: "Producto",
    links: [
      { label: "Tienda online", href: "#producto" },
      { label: "Agente IA", href: "#producto" },
      { label: "Backoffice", href: "#producto" },
      { label: "Integraciones", href: "#integraciones" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Calculadora", href: "#calculadora" },
      { label: "Casos de éxito", href: "#testimonios" },
      { label: "Blog", href: "#" },
      { label: "Centro de ayuda", href: "#" },
    ],
  },
  {
    title: "Compañía",
    links: [
      { label: "Sobre nosotros", href: "#" },
      { label: "Trabajá con nosotros", href: "#" },
      { label: "Contacto", href: "#contacto" },
      { label: "Términos", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-jefe-dark text-warm-100">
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
            <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-warm-300">
              Tu canal de delivery por WhatsApp, automático, integrado a tu cocina y sin comisiones.
              Para restaurantes que no quieren depender de las apps.
            </p>
            <p className="mt-8 text-xs text-warm-400">
              Hecho con orgullo en Argentina.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm-400">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-warm-200 transition-colors hover:text-warm-50"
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

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-warm-700/50 pt-6 text-xs text-warm-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Jefe. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-warm-100">Privacidad</Link>
            <Link href="#" className="hover:text-warm-100">Términos</Link>
            <Link href="#" className="hover:text-warm-100">Cookies</Link>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.88 0.17 128 / 0.4), transparent)",
        }}
      />
    </footer>
  );
}
