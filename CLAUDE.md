# CLAUDE.md — Convenciones para Claude / AI assistants

Este es el repo de la **landing de marketing** de Jefe. **NO** es el monorepo del producto.

## Reglas duras

1. **Stack fijo**: Next.js 16 (App Router), React 19, Tailwind 4, shadcn/ui (preset `base-nova`), pnpm. No proponer cambios de framework sin discusión.
2. **App Router only**: nada de Pages Router. Todo en `src/app/`.
3. **Server Components por default**. `'use client'` solo donde necesitemos hooks de React, eventos, estado, animaciones complejas (`motion`).
4. **Sin `next/legacy/image`**. Usar `next/image` moderno.
5. **Tipografías vía `next/font`** (no `<link>` manual). Pareja oficial:
   - **Instrument Serif** → titulares (`--font-serif`)
   - **Geist Sans** → body (`--font-sans`)
   - **Geist Mono** → código (`--font-mono`)
6. **Imágenes** en `public/` optimizadas con `next/image`.
7. **Videos** en `public/videos/`, servidos directo (no procesados por Next).
8. **Naming**: kebab-case para archivos (`hero-section.tsx`, no `HeroSection.tsx`).
9. **Estructura**:
   - Marketing sections → `src/components/sections/`
   - Layout (navbar, footer) → `src/components/layout/`
   - shadcn primitives → `src/components/ui/`
10. **Forms**: Server Actions, no API Routes (salvo casos donde se necesita endpoint público).
11. **Animaciones**: `motion` (sucesor de Framer Motion). No agregar otra lib.

## Lo que NO se debe hacer

- **No crear archivos `.md` de documentación nuevos sin pedirlo.** Los que existen están planificados (README, CLAUDE.md, `docs/PLAN.md`, `docs/BILBAO_LEGACY.md`, `docs/POSITIONING.md`, `docs/VIDEO_PROMPTS.md`).
- **No agregar dependencias sin justificación**. Estado actual: Next + Tailwind + shadcn + motion + lucide. Cualquier add se discute primero.
- **No mezclar lockfiles**. Solo `pnpm-lock.yaml`. Si aparece `bun.lockb` o `package-lock.json` → borrar.
- **No reproducir literal copy** de happyrobot.ai (la inspiración referencial). Copy 100% propio.
- **No tocar el repo del producto Jefe** (otro monorepo). Esta landing es independiente.
- **No usar `@radix-ui/*`** directamente. Este proyecto usa `@base-ui/react` (preset `base-nova` de shadcn).

## Diseño / estética

- **Premium, editorial, no-AI-flat**. Ver `docs/POSITIONING.md` para detalles.
- **Paleta cálida** sobre off-white (`--background: oklch(0.985 0.008 78)`). Acento terracota (`--accent`). Acento institucional Jefe verde + lima.
- **Animaciones sutiles** con curvas custom (`cubic-bezier(0.16, 1, 0.3, 1)` para entrada).
- **Granulado sutil** (`.grain` utility) sobre fondos planos para evitar el look "AI flat".
- **Mucho whitespace**, no apretar.
- **Tipografía editorial** — el héroe es la `Instrument Serif` italic.

## Referencias

- `docs/PLAN.md` — plan completo y razonamiento (por qué Next vs Astro, por qué pnpm vs Bun, etc.)
- `docs/BILBAO_LEGACY.md` — ideas core heredadas
- `docs/POSITIONING.md` — positioning actual y shift respecto a bilbao
- `docs/VIDEO_PROMPTS.md` — prompts cinematográficos para regenerar b-roll
