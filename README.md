# jefe-landing

Landing de marketing de **Jefe** — SaaS de pedidos online + IA conversacional por WhatsApp para restaurantes hispanohablantes.

> Esta landing es **independiente** del monorepo del producto Jefe (storefront, dashboard, API NestJS). No comparte código ni base de datos. Solo linkea al storefront.

## Stack

- **Next.js 16** (App Router) + React 19
- **Tailwind 4** + shadcn/ui (`base-nova` preset, base-color neutral)
- **Motion** (animaciones)
- **TypeScript strict**
- **pnpm** como package manager
- Deploy: **Vercel**

## Setup

```bash
pnpm install
pnpm dev    # http://localhost:3000
```

## Build

```bash
pnpm build
pnpm start
```

## Scripts

| comando      | descripción               |
| ------------ | ------------------------- |
| `pnpm dev`   | Dev server (Turbopack)    |
| `pnpm build` | Build producción          |
| `pnpm start` | Servidor producción local |
| `pnpm lint`  | ESLint                    |

## Deploy

- Push a `main` → deploy automático a producción vía Vercel.
- PRs → preview deploys automáticos.

## Documentación

- [`docs/PLAN.md`](./docs/PLAN.md) — plan completo con razonamiento, decisiones, stack
- [`docs/BILBAO_LEGACY.md`](./docs/BILBAO_LEGACY.md) — ideas core heredadas de la landing previa (positioning, voice, problema/solución, calculadora, paleta original)
- [`docs/POSITIONING.md`](./docs/POSITIONING.md) — shift de positioning bilbao → nueva landing
- [`docs/VIDEO_PROMPTS.md`](./docs/VIDEO_PROMPTS.md) — prompts cinematográficos para generar b-roll con AI
- [`CLAUDE.md`](./CLAUDE.md) — convenciones para Claude/AI assistants

## Estructura

```
src/
  app/         # App Router (layout, page, globals.css)
  components/
    ui/        # shadcn primitives
    layout/    # navbar, footer
    sections/  # secciones de la landing
  lib/         # utilities (cn helper)

public/
  videos/      # b-roll AI / stock
  images/      # logos, mockups
  integrations/# logos de integraciones (heredados)
  og/          # Open Graph images
```

## Convenciones rápidas

- **Server Components por default**. `'use client'` solo donde haga falta interactividad.
- **Naming**: kebab-case para archivos (`hero-section.tsx`).
- **Imágenes**: `next/image` siempre.
- **Fuentes**: `next/font` (Instrument Serif para titulares + Geist para body).
- **Imports**: alias `@/*`.
