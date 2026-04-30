# Landing nueva de Jefe — Next.js 16 + pnpm (repo nuevo)

> **Plan completo, documentado y razonado**. Cuando salgamos de plan mode, todo este contenido se va a materializar como archivos `.md` dentro del repo nuevo (ver sección "Documentación del repo"). Este archivo es la fuente de verdad del razonamiento.

---

## 1. Context

Jefe es un SaaS multi-tenant de pedidos online + IA conversacional por WhatsApp para restaurantes hispanohablantes. El producto (storefront + dashboard + API NestJS) vive en otro monorepo aparte (Turborepo, NestJS, lambdas SQS/SNS, PlanetScale Postgres, Redis, Turbopuffer).

**Esta tarea**: construir una **landing de marketing nueva**, totalmente separada del producto, que reemplaza/complementa a la landing actual ("bilbao") con un nuevo positioning y estética.

**Objetivos:**

- Replicar la **arquitectura visual y jerarquía** de happyrobot.ai (referencia provista vía screenshot — hero con video full-bleed, titular serif elegante, mockup flotante, CTA pill, logo cloud) adaptada a food industry.
- **Posicionamiento "pro pero accesible"**: visualmente serio para parecer creíble a cadenas medianas, pero accesible para restaurantes independientes.
- **Diferencial protagónico**: el agente IA por WhatsApp tiene que ser el héroe del hero — mockup de chat animado flotando sobre b-roll de cocina/comida.
- **Preservar las ideas core de bilbao** (positioning, voice, problema/solución, lógica de calculadora) y evolucionarlas hacia el nuevo target.
- **No copiar literalmente** copy ni assets de happyrobot.ai — solo arquitectura/estética.

---

## 2. Decisiones clave y razonamiento

### 2.1 Stack: Next.js 16 (App Router) — no Astro, no Vite SPA, no Elysia

**Discusión completa**:

| Opción                            | Pros                                                                                | Contras                                                                    | Decisión                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Vite SPA actual (bilbao)**      | Cero migración                                                                      | SEO malo (CSR puro), Lighthouse mediocre, link previews rotos              | ❌ Subóptimo para landing                                                 |
| **Astro**                         | Lighthouse 95-100, JS mínimo, optimal para landings                                 | Comunidad chica, menos templates, AI/Cursor lo soporta peor                | ❌ Razón: usuario no maneja ningún framework, peso del ecosistema importa |
| **Next.js 16**                    | Comunidad masiva, AI lo soporta excelente, templates abundantes, skill transferible | Lighthouse 90-95 vs 95-100 de Astro (gap marginal), App Router tiene curva | ✅ **Elegido**                                                            |
| **Next + Vite plugin SSR (Vike)** | Mantiene Vite                                                                       | Setup DIY complejo, comunidad chica                                        | ❌                                                                        |
| **Elysia**                        | Bun nativo, rápido                                                                  | **Es framework backend HTTP, no para landings**. Herramienta equivocada    | ❌                                                                        |

**Razonamiento final**: Next gana por tres razones que en este contexto pesan más que la performance pura:

1. **Material de aprendizaje 10x**: tutoriales, SO, blogs, videos.
2. **AI/Cursor/Claude están entrenados con mucho más Next que Astro** → ayuda mejor cuando programás con AI.
3. **Skill transferible**: Next es el framework dominante de React, vale para todo el ecosistema futuro.

El gap de performance (90-95 vs 95-100) es real pero marginal y no impacta conversión real para landing simple.

### 2.2 Package manager: pnpm — no Bun

**Razones**:

- **Consistencia con resto del producto**: el ecosistema Jefe ya usa pnpm. Romper la consistencia agrega carga cognitiva, dos lockfiles que mantener, dos sets de comandos.
- **Bun como package manager no aporta valor diferencial para Next**: pnpm con cache global + hardlinks es velocísimo en práctica. Diferencia de install: segundos.
- **Bun como runtime no aplica**: Next en Vercel corre sobre Node 24, no sobre Bun. El verdadero diferencial de Bun (runtime) no se usa.
- **pnpm es más maduro** en edge cases (postinstall scripts, paquetes legacy).
- **Escalabilidad a monorepo**: si la landing entra al Turborepo del producto, pnpm workspaces es estándar.

### 2.3 Repo nuevo (no branch del bilbao actual)

Cambio de stack mayor (Next reemplaza Vite SPA, configs distintas, entry point distinto, routing distinto). Mezclar configs en el mismo repo sería ensuciante. **Repo nuevo = limpio**.

**Bilbao queda intacto** como referencia/archive — sin cambios, sin renombre de branch.

**Path del repo nuevo**: `~/Desktop/proyectos/jefe-landing/`.

### 2.4 Documentación como ciudadana de primera clase

El usuario explicitó: "que esté en algún lugar para que en el futuro yo pueda tenerlas en algún lugar aparte" + "para futuro poder revisarlo con un equipo y con personas".

**Por eso**: el repo nuevo va a tener `README.md`, `CLAUDE.md`, y una carpeta `docs/` con archivos `.md` específicos para cada tema (plan, ideas de bilbao, positioning, prompts de video). Esto NO es over-engineering — es preservar contexto de producto que de otra forma se pierde.

### 2.5 Referencia visual: happyrobot.ai

El usuario provee un screenshot del hero de happyrobot.ai como inspiración estructural. Lo que copiamos:

- Estructura: navbar centrado, hero full-bleed con video/imagen de fondo, titular serif grande centrado, componente flotante a un costado, CTA pill, logo cloud pegado abajo.
- Estética minimalista, mucho whitespace, tipografía editorial.

Lo que NO copiamos: copy, assets, paleta exacta. Adaptamos a food industry con paleta cálida.

---

## 3. Stack final

| Capa              | Tech                                           | Versión objetivo         |
| ----------------- | ---------------------------------------------- | ------------------------ |
| Framework         | Next.js (App Router)                           | 16+                      |
| Runtime           | Node.js                                        | 24 LTS                   |
| Package manager   | **pnpm**                                       | 9+                       |
| UI                | React                                          | 19 (incluido en Next 16) |
| Styling           | Tailwind CSS                                   | 4                        |
| Component library | shadcn/ui                                      | latest                   |
| Animaciones       | `motion` (sucesor de Framer Motion)            | latest                   |
| Iconos            | `lucide-react`                                 | latest                   |
| Imágenes          | `next/image`                                   | nativo                   |
| Tipografía        | `next/font` (Google Fonts auto-self-hosted)    | nativo                   |
| Forms (waitlist)  | Server Actions                                 | nativo                   |
| Lang              | TypeScript strict                              | 5+                       |
| Hosting           | Vercel                                         | —                        |
| Lint              | ESLint (config Next default) + Prettier        | —                        |
| Tests             | Vitest + Testing Library (a futuro, no en MVP) | —                        |

---

## 4. Estructura del repo nuevo

```
~/Desktop/proyectos/jefe-landing/
├── README.md                              ← Setup, scripts, deploys
├── CLAUDE.md                              ← Convenciones para Claude/AI
├── docs/
│   ├── PLAN.md                            ← Este plan completo
│   ├── BILBAO_LEGACY.md                   ← Ideas core extraídas de bilbao
│   ├── POSITIONING.md                     ← Shift de positioning bilbao → nueva
│   └── VIDEO_PROMPTS.md                   ← 8 prompts de video AI + tips
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tailwind.config.ts                     ← Adaptado de bilbao + paleta nueva
├── components.json                        ← shadcn config
├── postcss.config.js
├── .gitignore
├── .env.example
├── public/
│   ├── videos/                            ← Videos AI generados
│   ├── images/                            ← Posters, mockups, logos
│   ├── og/                                ← Open Graph images
│   └── favicon.ico
└── src/
    ├── app/
    │   ├── layout.tsx                     ← Root layout (fonts, metadata)
    │   ├── page.tsx                       ← La landing (Server Component)
    │   ├── globals.css                    ← Tailwind directives + tokens
    │   ├── not-found.tsx
    │   └── api/
    │       └── waitlist/route.ts          ← POST handler (opcional)
    ├── components/
    │   ├── ui/                            ← shadcn primitives
    │   ├── layout/
    │   │   ├── navbar.tsx
    │   │   └── footer.tsx
    │   └── sections/
    │       ├── hero.tsx
    │       ├── whatsapp-chat-mock.tsx     ← Client Component (animación)
    │       ├── logo-cloud.tsx
    │       ├── metric-claims.tsx
    │       ├── split-section.tsx          ← Genérico
    │       ├── caso-uso-ia.tsx
    │       ├── caso-uso-storefront.tsx
    │       ├── caso-uso-backoffice.tsx
    │       ├── caso-uso-cadenas.tsx
    │       ├── integraciones.tsx
    │       ├── testimonios.tsx
    │       ├── calculadora-roi.tsx        ← Client Component (adaptado de bilbao)
    │       └── cta-final.tsx
    └── lib/
        └── utils.ts                       ← cn() helper
```

---

## 5. Pasos de bootstrap (cuando salgamos de plan mode)

1. **Crear directorio padre si no existe**:

   ```bash
   mkdir -p ~/Desktop/proyectos
   ```

2. **Crear el repo Next.js**:

   ```bash
   cd ~/Desktop/proyectos
   pnpm create next-app@latest jefe-landing
   ```

   Flags: TypeScript sí, ESLint sí, Tailwind sí, src/ sí, App Router sí, Turbopack sí, alias `@/*`.

3. **Instalar shadcn/ui**:

   ```bash
   cd jefe-landing
   pnpm dlx shadcn@latest init
   ```

   Estilo Default, color base Neutral, CSS variables sí.

4. **Agregar componentes shadcn iniciales**:

   ```bash
   pnpm dlx shadcn@latest add button input slider dialog
   ```

5. **Instalar libs adicionales**:

   ```bash
   pnpm add motion lucide-react
   ```

6. **Copiar de bilbao** (manual, leer cada archivo y adaptar):
   - `tailwind.config.ts` → tomar de base, ajustar `content` a `./src/**/*.{ts,tsx}`, mantener tokens `jefe-green`/`jefe-lime`/`jefe-gray` por ahora.
   - `src/index.css` → fusionar con `src/app/globals.css` (Tailwind directives + tokens custom).
   - `src/components/ui/*` → tal cual a `src/components/ui/`.
   - `src/components/Calculadora.tsx` → adaptar a `src/components/sections/calculadora-roi.tsx` con `'use client'`.
   - `src/lib/utils.ts` → tal cual.

7. **Setup tipografías** en `src/app/layout.tsx`:

   ```ts
   import { Instrument_Serif, Inter } from "next/font/google";
   const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif" });
   const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
   ```

   (Mantener las fuentes de bilbao — Outfit + Inter Tight — como alternativa a evaluar; ver `docs/POSITIONING.md`.)

8. **Configurar metadata SEO global** en `src/app/layout.tsx` (title, description, OG tags, Twitter cards, favicon).

9. **Crear los archivos `.md`** del repo (ver sección 6).

10. **Inicializar git**:

    ```bash
    git init && git add -A && git commit -m "init: Next.js 16 + Tailwind + shadcn + docs"
    ```

11. **Linkear a Vercel**:
    ```bash
    pnpm dlx vercel link
    ```

---

## 6. Documentación del repo (contenido de cada `.md`)

### 6.1 `README.md` (contenido)

```markdown
# jefe-landing

Landing de marketing de Jefe — SaaS de pedidos online + IA conversacional por WhatsApp para restaurantes hispanohablantes.

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind 4 + shadcn/ui
- TypeScript strict
- pnpm como package manager
- Deploy: Vercel

## Setup

pnpm install
pnpm dev # http://localhost:3000

## Build

pnpm build
pnpm start

## Deploy

Push a `main` → deploy automático a producción vía Vercel.
PRs → preview deploys automáticos.

## Documentación

- `docs/PLAN.md` — plan completo del proyecto, decisiones, razonamiento
- `docs/BILBAO_LEGACY.md` — ideas core heredadas de la landing previa
- `docs/POSITIONING.md` — positioning del producto, shift respecto a versión previa
- `docs/VIDEO_PROMPTS.md` — prompts cinematográficos para generar b-roll con AI
- `CLAUDE.md` — convenciones para AI assistants

## Estructura

src/
app/ # Routing App Router
components/ # UI components (sections, layout, ui)
lib/ # Utilities

## Producto separado

Esta landing es **independiente** del monorepo del producto Jefe (storefront, dashboard, API NestJS). No comparte código ni base de datos. Solo linkea al storefront.
```

### 6.2 `CLAUDE.md` (contenido)

```markdown
# Convenciones para Claude/AI en este repo

Este es el repo de la **landing de marketing** de Jefe. NO es el monorepo del producto.

## Reglas duras

1. **Stack fijo**: Next.js 16 (App Router), React 19, Tailwind 4, shadcn/ui, pnpm. No proponer cambios de framework sin discusión.
2. **App Router only**: nada de Pages Router. Todo en `src/app/`.
3. **Server Components por default**. `'use client'` solo donde haga falta interactividad real (hooks, eventos, estado).
4. **Sin `next/legacy/image`**. Usar `next/image` moderno.
5. **Tipografías vía `next/font`**, no `<link>` manual.
6. **Imágenes en `public/`**, optimizadas con `next/image`.
7. **Videos en `public/videos/`**, servidos directo (no procesados por Next).
8. **Naming**: kebab-case para archivos (`hero-section.tsx`, no `HeroSection.tsx`).
9. **Componentes de marketing en `src/components/sections/`**. Layout en `src/components/layout/`. Primitives shadcn en `src/components/ui/`.
10. **Form data**: usar Server Actions, no API Routes (salvo casos específicos donde se necesita un endpoint público).

## Lo que NO se debe hacer

- No crear archivos `.md` de documentación nuevos sin pedirlo. Los que existen están planificados.
- No agregar dependencias sin justificación. Estado actual: Next + Tailwind + shadcn + motion + lucide. Cualquier add se discute.
- No mezclar lockfiles. Solo `pnpm-lock.yaml`. Si aparece `bun.lockb` o `package-lock.json` → borrar.
- No reproducir literal copy de happyrobot.ai (la inspiración referencial). Copy 100% propio.
- No tocar el repo del producto Jefe (otro monorepo). Esta landing es independiente.

## Referencias

- `docs/PLAN.md` para entender el plan completo y razonamiento.
- `docs/BILBAO_LEGACY.md` para entender ideas heredadas de la landing previa.
- `docs/POSITIONING.md` para entender el positioning actual y shift respecto a bilbao.
- `docs/VIDEO_PROMPTS.md` para regenerar b-roll con AI.
```

### 6.3 `docs/PLAN.md` (contenido)

Copia de **este archivo** (sin la primera línea de "fuente de verdad" — adaptado al formato repo).

### 6.4 `docs/BILBAO_LEGACY.md` (contenido)

```markdown
# Ideas heredadas de bilbao (landing previa)

> Bilbao = repo legacy de la primera landing de Jefe (Vite + React + shadcn). Este doc preserva las ideas core de positioning, voice, lógica de producto y decisiones visuales que se desarrollaron ahí. La nueva landing las evoluciona pero no las descarta.

## Positioning principal

- **Tagline core**: "Vendé por WhatsApp en piloto automático"
- **Promesa central**: "tu propio canal de delivery por WhatsApp: automático, integrado a tu operación y sin comisiones"
- **Producto = 4 pilares**:
  1. Tienda online + WhatsApp
  2. Agente AI en WhatsApp (24h, "habla como vos")
  3. Base de Usuarios (CRM con remarketing)
  4. Integrado a la cocina (POS/ERP nativos)
- **Posicionamiento competitivo**: anti-plataformas masivas (Rappi/PedidosYa/Uber Eats). Las apps son el villano explícito.

## Problema (3 mensajes core que vale preservar)

1. **"Las apps se quedan con el 30%"**
   - Pérdida directa: el restaurante paga comida + packaging + delivery; las apps se llevan el margen.
   - Frase ancla: _"Vendés por $10.000 y te quedan $7.000."_

2. **"Tu cliente pide de nuevo, pero a otro"**
   - Las apps muestran competencia primero. Sin pagar publicidad, el cliente recurrente se va.
   - Punto crítico: _"ni siquiera tenés su teléfono."_ (data ownership)

3. **"Vender por tu cuenta es difícil y caro"**
   - Vender por WhatsApp manual implica empleado dedicado, errores, sin integración ERP.
   - Insight: la alternativa al monopolio de las apps es operativamente costosa — Jefe resuelve eso.

## Solución (estructura argumentativa preservar)

Bento grid 4 cards:

- **Tienda online + WhatsApp** (col-span-2): "tus clientes eligen del menú, cargan sus datos y el pedido llega directo a tu sistema ya confirmado. Sin chats infinitos."
- **Agente AI en WhatsApp** (destacado en color acento): "asistente que habla como vos, toma pedidos y responde dudas las 24 horas."
- **Base de Usuarios (CRM)**: "conocé quién te compra más y mandá cupones por WhatsApp a los que hace tiempo no piden."
- **Integrado a tu cocina** (col-span-2): "se conecta con los sistemas de gestión que ya usás."

## Cómo funciona (3 pasos onboarding)

1. **Conectá tu WhatsApp** (escaneo QR, instantáneo).
2. **Armamos tu catálogo automáticamente**: el cliente comparte su perfil de PedidosYa/Rappi/Uber Eats → Jefe scrapea y arma la tienda. **Cero data entry**.
3. **Empezá a vender**: agente AI atiende, integrado a ERP/POS.

**Insight clave de adopción**: el paso 2 es el moat más fuerte. La fricción más grande de adoptar una nueva plataforma es cargar el catálogo. Jefe la elimina importando desde las apps existentes. **Esto preservar y destacar siempre.**

## Calculadora de pérdida (lógica de negocio preservada)

- **Pregunta confrontacional**: "¿Cuánta plata le estás regalando a las apps?"
- **Inputs**:
  - Pedidos por mes (slider 100–50.000, default 1.000)
  - Ticket promedio (slider $1.000–$100.000 ARS, default $40.000)
  - % comisión de la app (slider 5–50%, default 30%)
- **Outputs**:
  - Pérdida mensual = `pedidos × ticket × (comisión / 100)`
  - Pérdida anual = pérdida mensual × 12
- **Locale**: ARS (es-AR), formato `Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" })`.
- **Color del output**: rojo destructivo (señal visual de pérdida).

## Integraciones reales del rubro (preservar logos)

- **WhatsApp** — canal principal
- **Rappi** — fuente de scrape de catálogo
- **PedidosYa** — fuente de scrape de catálogo
- **Mercado Pago** — pagos
- **Bistrosoft** — POS argentino
- **Maxirest** — ERP argentino
- **Fudo** — POS/ERP food service argentino

Mensaje: _"Se conecta con las herramientas que ya usás. Integraciones nativas a tu ERP, POS y Mercado Pago. Conciliado y sincronizado a tu catálogo, sin doble carga."_

## Testimonios (placeholders con métricas claras a preservar la estructura)

Cada testimonio tiene: comercio, rol, quote, métrica destacada.

Ejemplos en bilbao:

1. La Parrilla de Juan (dueño) — métrica: "+40% pedidos por canal propio"
2. Sushi Tokio (gerente operaciones) — métrica: "0 errores en pedidos"
3. Café Central (fundadora) — métrica: "+25% facturación mensual"

**A reemplazar con testimonios reales** cuando haya clientes piloto. Mantener estructura: nombre comercio + rol + quote corto + métrica destacada (badge color acento).

## Tone of voice (preservar)

- **Argentino directo**: "vos", "te", "Sumate".
- **Confrontacional con apps**: las plataformas masivas son antagonistas explícitos.
- **Práctico, no abstracto**: habla en plata concreta ("Vendés por $10.000 y te quedan $7.000").
- **Cercano pero firme**: el restaurante es protagonista.
- **Sin jerga tech**: no decir "IA conversacional" sino "agente que habla como vos".

## Paleta de marca bilbao
```

jefe-green #113933 ← Verde oscuro, color principal
jefe-lime #AEE86F ← Verde lima, acento pop
jefe-dark #1F1F1F ← Texto base
jefe-gray-50 #FAFAFA
jefe-gray-100 #F5F5F5
jefe-gray-200 #E5E5E5
jefe-gray-300 #D4D4D4
jefe-gray-400 #A3A3A3
jefe-gray-500 #737373

```

**Uso preservar**: el verde oscuro es el color de marca por default. El verde lima es el acento "pop". A evaluar en la nueva landing si se mantiene esta paleta o se ajusta para tono más cálido (food industry).

## Tipografía bilbao

- Heading: **Outfit** (sans-serif geométrico)
- Body: **Inter Tight** (sans-serif neutro)

**Decisión nueva landing**: probar pareja serif (Instrument Serif / Fraunces) + sans-serif para el look "editorial premium" tipo happyrobot. Mantener Outfit + Inter Tight como fallback si la pareja serif no termina ajustando al tono argentino.

## Animaciones bilbao

- `fade-in-up`: opacity 0 + translateY 24px → opacity 1 + translateY 0 (entrada de elementos al scrollear).
- Accordion (shadcn).

A preservar y expandir con `motion` para el chat mock animado y micro-interacciones.

## Mercado y segmentación (preservar)

- **Geo**: Argentina (locale es-AR, integraciones argentinas: Bistrosoft, Maxirest, Fudo).
- **Cliente final del comercio**: restaurantes que **ya venden por delivery** vía Rappi/PedidosYa/Uber Eats.
- **Sub-segmento original (bilbao)**: independientes que ya tienen ERP/POS de food.
- **Sub-segmento nuevo (esta landing)**: ampliar a cadenas medianas también — ver `docs/POSITIONING.md`.
```

### 6.5 `docs/POSITIONING.md` (contenido)

```markdown
# Positioning — bilbao → nueva landing

## Lo que mantenemos

- **Tagline core de fondo**: "Vendé por WhatsApp en piloto automático" (puede ir como subtítulo o evolucionar a algo más amplio).
- **Promesa de no comisiones / canal propio**.
- **Producto = 4 pilares** (tienda + agente AI + CRM + integraciones).
- **Tone argentino directo y práctico**.
- **Antagonismo con apps masivas** (Rappi/PedidosYa/Uber Eats).
- **Onboarding sin trabajo** (importar catálogo desde apps existentes).

## Lo que cambiamos / amplificamos

### Target ampliado: independientes + cadenas medianas

**Antes (bilbao)**: foco exclusivo en restaurantes independientes pequeños.

**Ahora**: doble target con jerarquía visual:

- **Hero y secciones de autoridad** (logo cloud, métricas grandes) → tono "pro" para resonar con cadenas medianas.
- **Casos de uso y testimonios** → mezcla de cadena + independiente para mostrar accesibilidad.
- **Copy del hero**: ambicioso/operativo (apunta a cadenas) pero subtítulo aterriza en accesibilidad ("para tu carrito, tu food truck o tus 20 sucursales").

**Por qué**: es necesario parecer creíble para chains medianas (más LTV) sin perder a los independientes. Inspirado en cómo lo hacen Toast / Square for Restaurants / Lightspeed.

### Estética: cálida + profesional

**Antes**: paleta jefe-green + jefe-lime sobre blanco/grises. Funcional, identidad fuerte, pero un poco frío.

**Ahora**: explorar paleta cálida (off-white/crema como fondo, acento cálido tipo terracota/naranja/verde oliva) que evoque comida/calidez sin perder la seriedad. La paleta jefe-green/jefe-lime puede mantenerse como acento institucional.

### Diferencial protagónico: el agente IA es el héroe del hero

**Antes**: el agente AI es **uno de los 4 pilares** en el bento grid. Importante pero no dominante.

**Ahora**: el agente AI por WhatsApp es **el héroe del hero** — un mockup de chat animado flotando sobre b-roll de cocina ocupa el componente central de la primera vista. Es el visual más memorable, lo primero que el visitante ve.

**Por qué**: en el universo de SaaS de restaurantes, "tienda online" no es diferencial (lo tienen todos). "Agente IA por WhatsApp" sí lo es. Al frente.

### Tipografía: explorar editorial serif

**Antes**: Outfit + Inter Tight (sans-serif puro).

**Ahora**: explorar pareja serif elegante (Instrument Serif / Fraunces / EB Garamond) para titulares + sans-serif moderna para body. Da feel editorial/premium tipo happyrobot.ai. Si no termina ajustando al tono argentino directo, fallback a Outfit + Inter Tight.

### Logo cloud / autoridad social

**Antes**: bilbao tiene SocialProof con testimonios pero no logo cloud.

**Ahora**: agregar logo cloud "Confían en Jefe" estilo enterprise SaaS (5-6 logos en escala de gris) pegado al hero. Aunque sean placeholders al inicio, la estructura visual da autoridad.

### Métricas grandes ("big metric claims")

**Antes**: bilbao muestra métricas en testimonios solamente.

**Ahora**: sección dedicada con 3-4 números grandes (1M+ pedidos, X% automatizados, minutos ahorrados, 0% comisiones). Estética happyrobot.ai pura.

## Lo que NO cambiamos

- La calculadora de pérdida (lógica + locale ARS).
- Las integraciones reales del rubro (WhatsApp, Rappi, PedidosYa, MP, Bistrosoft, Maxirest, Fudo).
- El antagonismo con las apps masivas.
- El locale es-AR.
- El insight de onboarding "armamos tu catálogo automáticamente".
- La voz argentina directa.

## Riesgos del shift y mitigación

- **Riesgo**: parecer demasiado "corporate" y perder cercanía con independientes.
  - **Mitigación**: paleta cálida + fotografía de comida + copy del subtítulo aterrizado a "cualquier tamaño".
- **Riesgo**: el target ampliado diluye el mensaje.
  - **Mitigación**: hero hace foco en el qué (agente IA + canal propio sin comisiones), las secciones siguientes muestran ambos segmentos en casos de uso separados.
- **Riesgo**: cambiar la paleta jefe-green/jefe-lime debilita identidad de marca.
  - **Mitigación**: mantenerlas como acento institucional, complementar con paleta cálida en background.
```

### 6.6 `docs/VIDEO_PROMPTS.md` (contenido)

(Los 8 prompts cinematográficos de la sección 8 de este plan, en archivo separado para fácil acceso.)

---

## 7. Estructura de la landing (orden de secciones)

1. **Navbar** — logo izq · nav links centrados (Producto, Soluciones, Blog, Nosotros, Careers) · CTA pill derecha "Pedí demo". Sticky con blur sutil.

2. **Hero** — composición inspirada en happyrobot.ai:
   - Background full-bleed: `<video autoPlay muted loop playsInline>` con VIDEO 1 (cocina abierta cinematográfica, ver Assets).
   - Overlay gradient oscuro sutil (Tailwind `bg-gradient-to-b from-black/30 to-black/50`).
   - Titular en serif elegante grande, centrado, blanco. Tagline a elegir entre candidatos.
   - Subtítulo sans-serif liviano, máx 2 líneas, opacidad reducida.
   - **Componente flotante**: `<WhatsAppChatMock />` (Client Component) posicionado offset, mockup de chat animado del agente IA respondiendo en loop con mensajes simulados realistas.
   - CTA pill "Hablá con Jefe" / "Pedí demo" + CTA secundario "Ver cómo funciona →".

   Taglines candidatos (decidir cuando esté composición visual):
   - "La inteligencia que opera tu restaurante"
   - "Inteligencia que mueve cada pedido"
   - "Refreshingly easy restaurant tech"
   - "La IA que potencia tu cocina"
   - "Inteligencia operativa para food"

3. **LogoCloud** — pegado al hero, grid horizontal 5-6 logos en escala de gris (placeholders).

4. **MetricClaims** — 3-4 números grandes: pedidos procesados, % automatizados por IA, minutos ahorrados por turno, 0% comisiones.

5. **CasoUsoIA** — split section con `WhatsAppChatMock` ampliado + copy del agente IA.

6. **CasoUsoStorefront** — split section con mockup del storefront + "Tu canal directo, sin comisiones".

7. **CasoUsoBackoffice** — split section con dashboard + copy de operación.

8. **CasoUsoCadenas** — split section multi-sucursal (apunta a cadenas, da autoridad).

9. **Integraciones** — logos POS (Bistrosoft, Maxirest, Fudo) / pagos (MP) / WhatsApp / canales (Rappi, PedidosYa) — heredado de bilbao, mismo set.

10. **Testimonios** — 2-3 cards mezclando cadena + independiente. Estructura heredada de bilbao (nombre + rol + quote + métrica badge).

11. **CalculadoraROI** — adaptación directa de `Calculadora.tsx` de bilbao (lógica idéntica, mismo locale ARS).

12. **CTAFinal** — bloque grande con headline confrontacional ("Dejá de regalar margen") + CTA primario + secundario.

13. **Footer**.

---

## 8. Paleta y tipografía propuestas (a validar)

### Paleta "pro pero cálida"

- **Background principal**: off-white (#FAF7F2) en vez de blanco frío puro.
- **Acento cálido (a elegir)**: terracota (#C75D3F), naranja oscuro (#D97706), verde oliva (#5A6B3D).
- **Acento institucional Jefe**: mantener `jefe-green` (#113933) y `jefe-lime` (#AEE86F) como acentos secundarios.
- **Tinta**: `jefe-dark` (#1F1F1F).

### Tipografía propuesta

- **Titulares**: pareja serif (Instrument Serif / Fraunces / EB Garamond — probar las 3).
- **Body**: Inter o Geist.
- **Fallback si serif no encaja con el tono argentino**: Outfit + Inter Tight (heredados de bilbao).

---

## 9. Assets visuales y prompts de video AI

(Contenido movido a sección 8 anterior, va completo en `docs/VIDEO_PROMPTS.md`. Resumen:)

### Plataformas recomendadas (orden de calidad inicio 2026)

1. **Veo 3 (Google)** — realismo SOTA, audio nativo
2. **Sora 2 (OpenAI)** — escenas complejas, coherencia larga
3. **Runway Gen-4** — control fino, image-to-video
4. **Kling 2.0** — humanos/manos
5. **Luma Dream Machine** — movimientos de cámara

### 8 prompts cinematográficos (resumen, completos en `docs/VIDEO_PROMPTS.md`)

1. **VIDEO 1** (PRIORIDAD 1) — Hero: cocina abierta vista desde salón. Tracking + push-in, 8s.
2. **VIDEO 2** (PRIORIDAD 1) — Comida humeando macro. Dolly-in, 8s.
3. **VIDEO 3** (PRIORIDAD 2) — Chef emplatando overhead. Locked-off, 6s.
4. **VIDEO 4** (PRIORIDAD 2) — Rider de delivery. Steadicam, 7s.
5. **VIDEO 5** (PRIORIDAD 2) — Cliente con celular. Locked-off + drift, 6s.
6. **VIDEO 6** (PRIORIDAD 3) — Equipo de cocina. Orbit, 8s.
7. **VIDEO 7** (PRIORIDAD 3) — Establishing shot fachada. Drone push-in, 8s.
8. **VIDEO 8** (PRIORIDAD 4) — Cliente disfrutando comida. Locked-off, 6s.

### Reglas universales de prompt

- Modelo de cámara simulada (ARRI Alexa Mini LF / RED Komodo / Sony Venice 2)
- Lente y apertura específicos
- Iluminación nombrada (golden hour, tungsten practical, etc.)
- Color grade explícito (S-Log3 to Rec.709, teal-and-amber)
- Negative prompt obligatorio anti-uncanny / anti-CGI / anti-text
- Aspect ratio 16:9, duración 6-10s

### Tips iteración

- Cara uncanny → "face out of focus / partially obscured"
- Manos mal → "hands holding object out of frame"
- Texto deformado → reforzar negative prompt
- Movimiento cartoon → reforzar "documentary realism, shot on ARRI"
- Comida derritiéndose → "real food physics, only steam moves"

(Prompts completos van en `docs/VIDEO_PROMPTS.md` cuando salgamos de plan mode.)

---

## 10. Verificación end-to-end

1. `pnpm dev` — abrir `http://localhost:3000/`.
2. Probar responsive 375 / 768 / 1440px.
3. `pnpm build && pnpm start` para producción local.
4. Lighthouse contra producción local — objetivo: Performance 90+, Accessibility 95+, SEO 100, Best Practices 95+.
5. Verificar HTML pre-renderizado: `curl http://localhost:3000` o view-source. El SEO depende de que esté pre-renderizado por Server Components.
6. JS bundle al cliente < 200kb gzipped (DevTools Network).
7. Open Graph: verificar con https://www.opengraph.xyz/ post-deploy.
8. Imágenes optimizadas: `next/image` con AVIF/WebP, lazy load funcionando.
9. Probar links de share en WhatsApp / Twitter / LinkedIn — preview correcto.
10. `pnpm lint` — sin errores.

---

## 11. Decisiones pendientes (aterrar durante implementación)

- Tagline final del hero (5 candidatos listados).
- Paleta cálida específica (terracota / naranja / verde oliva / mezcla).
- Pareja tipográfica (Instrument Serif / Fraunces / EB Garamond + Inter / Geist), o fallback Outfit + Inter Tight.
- Mensajes simulados del chat de WhatsApp (3-5 turnos creíbles, redactar al implementar `whatsapp-chat-mock.tsx`).
- Logos placeholder vs nombres genéricos en `LogoCloud` hasta tener clientes confirmados.
- ¿Mantener "Sumate a la waitlist" como CTA secundario o reemplazar por "Pedí demo"?

---

## 12. Infraestructura pendiente (no implementada, implementar cuando se justifique)

| Item                                       | Cuándo implementar                                                      | Contexto                                                                                                                                                 |
| ------------------------------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Husky + lint-staged** (pre-commit hooks) | Cuando empiecen a llegar PRs con formato roto o errores de lint         | Ejecuta `prettier --write` + `eslint --fix` automáticamente al commitear. 10 min de setup.                                                               |
| **Commitlint / Conventional Commits**      | Cuando el equipo necesite changelogs automáticos o versionado semántico | Fuerza formato de commit messages (`feat:`, `fix:`, `chore:`). Hoy con 2 commits es overkill.                                                            |
| **next-intl (i18n)**                       | Cuando se necesite un segundo locale (ej: inglés, portugués)            | El contenido ya está extraído en `src/lib/content/` — la migración es crear `messages/es-AR.json` + `messages/en.json` y conectar next-intl.             |
| **Resolver dual smooth scroll**            | Ticket dedicado con QA                                                  | `navbar.tsx` tiene su propio RAF+easing scroll y `smooth-scroll.tsx` usa Lenis. Podrían conflictuar. Requiere testing funcional para decidir cuál queda. |
| **Barrel exports**                         | Cuando el proyecto supere ~30 componentes                               | Hoy <30 componentes, los barrel files agregan indirección sin beneficio.                                                                                 |
| **OG image real**                          | Antes de launch público                                                 | `layout.tsx` referencia `/og/default.png` que no existe. `public/og/` está creado como placeholder.                                                      |
| **Backend del formulario CTA**             | Antes de launch público                                                 | El form de waitlist (`cta-final.tsx`) solo hace toggle de estado local. Necesita Server Action que persista el lead.                                     |
| **Validación del form CTA**                | Junto con el backend del form                                           | Solo valida `.trim()`. Necesita validación de email y formato de WhatsApp.                                                                               |

## 13. Out of scope

- Producción de videos reales con dueños de restaurantes (depende de clientes piloto).
- Logos cloud reales (placeholders hasta tener permiso de uso).
- Cambios al monorepo del producto Jefe (NestJS + storefront + dashboard).
- Backend de waitlist persistente (por ahora Server Action que envía email o guarda en DB del Marketplace si hace falta).
- Internacionalización a inglés / portugués.
- Blog / docs / changelog.
- A/B testing entre bilbao y la nueva landing.

---

## 13. Repo bilbao actual

Queda **intacto, sin cambios**. Branch `edutormakh1/bilbao` no se renombra. La nueva landing se construye en repo separado (`~/Desktop/proyectos/jefe-landing`). Bilbao puede mantenerse deployado como está, archivarse, o usarse como referencia visual — decisión del usuario fuera de scope de este plan.
