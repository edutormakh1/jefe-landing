# Jefe — Design System

**Source of truth**: `.context/attachments/jefe - design.md.docx` (recibido del equipo de diseño 2026-04-28).
Este documento traduce el design doc a los CSS tokens y Tailwind classes que efectivamente usa esta landing.

---

## 1. Brand

- **Posicionamiento**: high-tech AI partner para restaurantes independientes.
- **Persona**: innovador, confiable, soporte ("the easiest way to grow your restaurant online").
- **Voz**: clara, directa, results-oriented. Nunca corporativa, nunca cursi.
- **Mensaje core**: "You're losing sales online. Use AI to see what to fix."
- **Visual style**: clean, espacioso, "SaaS-modern". Tipografía clara + fotografía vívida.

## 2. Paleta

| Nombre         | Hex                   | Token CSS                      | Tailwind class                                      | Uso                                                                    |
| -------------- | --------------------- | ------------------------------ | --------------------------------------------------- | ---------------------------------------------------------------------- |
| Jefe Green     | `#113933`             | `--jefe-green` / `--primary`   | `bg-jefe-green` / `bg-primary` / `text-jefe-green`  | Logo, CTAs primarios, headings de acento, eyebrows                     |
| Jefe Lime      | `#AEE86F`             | `--jefe-lime` / `--accent`     | `bg-jefe-lime` / `bg-accent`                        | Highlights AI, glow, indicadores live                                  |
| White          | `#FFFFFF`             | `--background`                 | `bg-background` / `bg-white`                        | Fondo principal de toda la landing                                     |
| Near Black     | `#1F1F1F`             | `--foreground` / `--jefe-dark` | `text-foreground` / `bg-jefe-dark`                  | Body text, headings high-contrast, dark sections (footer, calculadora) |
| Soft Grays     | `#FAFAFA` → `#18181B` | `--gray-50` … `--gray-900`     | `bg-gray-100` / `text-gray-400` / `border-gray-200` | Backgrounds de sección secundaria, borders, body text desaturado       |
| Border default | `#E5E5E5`             | `--border`                     | `border-border`                                     | Bordes de cards, dividers                                              |
| Muted          | `#F4F4F5`             | `--muted`                      | `bg-muted`                                          | Backgrounds pasivos (chips, secondary)                                 |
| Destructive    | `#DC2626`             | `--destructive`                | `text-destructive`                                  | Estados negativos, alertas (calculadora "perdiste")                    |

**Tokens NO usados** (eliminados del sistema previo): `--terracotta`, `--terracotta-soft`, `--warm-50` … `--warm-900`. No reintroducir.

## 3. Tipografía

| Rol     | Familia                        | Variable CSS     | Tailwind class        | Notas                                                                                 |
| ------- | ------------------------------ | ---------------- | --------------------- | ------------------------------------------------------------------------------------- |
| Display | **Outfit** (Google Fonts)      | `--font-display` | `font-display`        | Bold (700), `letter-spacing: -0.02em`, `font-style: normal`. Para todos los headings. |
| Body    | **Inter Tight** (Google Fonts) | `--font-sans`    | (default — sin clase) | Weights 400/500/600/700. Body, labels, párrafos.                                      |
| Mono    | **Geist Mono**                 | `--font-mono`    | `font-mono`           | Code blocks, métricas tabulares, pseudo-URLs en mockups.                              |

**Setup**: ver `src/app/layout.tsx`. Las tres se cargan con `next/font/google`.

### Reglas tipográficas duras

| Regla                                  | Razón                                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ❌ Nunca `uppercase`                   | Design doc lo prohíbe explícitamente.                                                                 |
| ❌ Nunca `letter-spacing > 1px`        | Design doc. Para headings grandes usar `tracking-[-0.02em]` o `tracking-[-0.03em]` (negativo, tight). |
| ❌ Nunca `italic` en headlines         | Design doc. La excepción documentada está abajo.                                                      |
| ✅ Variar `font-weight` para jerarquía | Bold para headlines, medium para labels, regular para body.                                           |
| ✅ `text-balance` en headlines         | Mejor wrapping en breakpoints grandes.                                                                |

## 4. Componentes y patrones

- **Cards**: `bg-card` (#FFFFFF), `border-border`, `rounded-xl/2xl/3xl`, sombra sutil. Sin gradientes en el fondo.
- **Testimonios**: card blanca, métrica de growth en `font-display text-jefe-green`, headshot circular o inicial en `bg-gray-100`.
- **Feature cards**: iconografía thin-line de `lucide-react`, texto conciso, bg blanco.
- **Sticky navbar**: fixed con `backdrop-blur-xl` + `bg-background/80 border-b border-border` al scrollear. Pre-scroll: transparente con texto blanco sobre el hero oscuro.
- **CTAs primarios**: `bg-jefe-green text-white rounded-full`, hover `bg-jefe-green/90`. En contextos sobre dark `bg-jefe-lime text-jefe-dark`.
- **Eyebrows / labels de sección**: `text-[13px] font-semibold text-jefe-green`. **Sin uppercase, sin tracking-wide.**

## 5. Reglas duras del design system

- ❌ **Nunca usar gradientes como background** (`bg-gradient-to-*` en un fondo de sección está prohibido). Solo bloques sólidos.
- ❌ **Nunca uppercase**.
- ❌ **Nunca letter-spacing > 1px**.
- ❌ **Nunca italic en headlines**.
- ✅ Whitespace generoso entre secciones (`section-y` utility = `py-20 md:py-28 lg:py-36`).
- ✅ Imagery: fotos hi-res reales, mockups con shadow sutil, iconografía thin-line minimal.
- ✅ El grain (`.grain` utility) sí está permitido — es ruido procedural via SVG, no es un gradiente.
- ✅ `bg-clip-text` con un gradient para efectos de TEXTO está OK — la regla "no gradientes" aplica a fondos de bloques, no a tipografía.

## 6. Excepciones documentadas

### Hero de la landing (`src/components/sections/hero.tsx`)

El hero usa una **foto full-bleed oscura** con un **overlay sólido** (`bg-jefe-dark/60`) y headline blanco sobre la imagen. Esto **diverge** del hero descrito en el design doc original ("white bg + 3D phone mockup + URL input"). Razón:

- La landing necesita un primer impacto visual más alto que el dashboard del producto.
- El layout sigue siendo limpio: headline centrado, single CTA, strip de logos faded — no se rompe la simplicidad del sistema.
- **Importante**: el overlay es sólido (`bg-jefe-dark/60`), no un `bg-gradient-*`. La regla "no gradientes en fondos" se respeta.
- El resto del sitio respeta el design system al **100%**.

Esta excepción aplica únicamente al hero. Cualquier otra sección que quiera divergir necesita justificación equivalente en este documento.

### Sección "calculadora" y "backoffice" en dark mode (`bg-jefe-dark`)

Estos bloques usan fondo `#1F1F1F` (jefe-dark) en lugar de blanco. Sigue siendo **un bloque sólido**, no un gradiente. El contraste invertido refuerza el storytelling: la calculadora muestra un costo (rojo sobre negro = alarma) y el backoffice muestra el dashboard del producto (que en su versión final puede tener dark mode).

## 7. Mapeo en código

- **Tokens CSS**: `src/app/globals.css` → bloques `:root` y `@theme inline`.
- **Fuentes**: `src/app/layout.tsx` (`next/font/google` con variables `--font-display`, `--font-sans`, `--font-mono`).
- **Utilities**:
  - `.font-display` → Outfit bold con tracking tight (no italic)
  - `.grain` → ruido procedural SVG
  - `.container-prose` → `max-w-[1280px]` con padding responsive
  - `.section-y` → padding vertical estándar de sección
- **Variants** del navbar: lógica en `src/components/layout/navbar.tsx` (`onHero` derivado de `scrolled` + `open`).

## 8. Cómo extender

Cualquier cambio de paleta o tipografía:

1. Editar primero **este doc**.
2. Actualizar tokens en `src/app/globals.css`.
3. Actualizar imports/utilities en `src/app/layout.tsx` si cambia una familia tipográfica.
4. Buscar usos en `src/` con `grep` antes de eliminar tokens.

No introducir componentes nuevos sin chequear los existentes (`SplitSection`, `WhatsAppChatMock`, los caso-uso-\*, `MetricClaims`).
