# Ideas heredadas de bilbao (landing previa)

> **bilbao** es el repo legacy de la primera landing de Jefe (Vite + React + shadcn). Este documento preserva las ideas core de positioning, voice, lógica de producto y decisiones visuales que se desarrollaron ahí. La nueva landing las **evoluciona** pero **no las descarta**.

## Positioning principal

- **Tagline core**: "Vendé por WhatsApp en piloto automático"
- **Promesa central**: tu propio canal de delivery por WhatsApp — automático, integrado a tu operación, sin comisiones.
- **Producto = 4 pilares**:
  1. Tienda online + WhatsApp
  2. Agente AI en WhatsApp (24h, "habla como vos")
  3. Base de Usuarios (CRM con remarketing)
  4. Integrado a la cocina (POS/ERP nativos)
- **Posicionamiento competitivo**: anti-plataformas masivas (Rappi / PedidosYa / Uber Eats). **Las apps son el villano explícito.**

## Problema (3 mensajes core a preservar)

### 1. "Las apps se quedan con el 30%"

- Pérdida directa: el restaurante paga comida + packaging + delivery; las apps se llevan el margen.
- Frase ancla: _"Vendés por $10.000 y te quedan $7.000."_

### 2. "Tu cliente pide de nuevo, pero a otro"

- Las apps muestran competencia primero. Sin pagar publicidad, el cliente recurrente se va.
- Punto crítico: _"ni siquiera tenés su teléfono."_ (data ownership)

### 3. "Vender por tu cuenta es difícil y caro"

- Vender por WhatsApp manual implica empleado dedicado, errores, sin integración ERP.
- **Insight**: la alternativa al monopolio de las apps es operativamente costosa — Jefe resuelve eso.

## Solución (estructura argumentativa a preservar)

Bento grid con 4 cards:

- **Tienda online + WhatsApp** (col-span-2): "tus clientes eligen del menú, cargan sus datos y el pedido llega directo a tu sistema ya confirmado. Sin chats infinitos."
- **Agente AI en WhatsApp** (destacado en color acento): "asistente que habla como vos, toma pedidos y responde dudas las 24 horas."
- **Base de Usuarios (CRM)**: "conocé quién te compra más y mandá cupones por WhatsApp a los que hace tiempo no piden."
- **Integrado a tu cocina** (col-span-2): "se conecta con los sistemas de gestión que ya usás."

## Cómo funciona (3 pasos onboarding)

1. **Conectá tu WhatsApp** (escaneo QR, instantáneo).
2. **Armamos tu catálogo automáticamente**: el cliente comparte su perfil de PedidosYa / Rappi / Uber Eats → Jefe scrapea y arma la tienda. **Cero data entry.**
3. **Empezá a vender**: agente AI atiende, integrado a ERP/POS.

> **Insight clave de adopción**: el paso 2 es el moat más fuerte. La fricción más grande de adoptar una nueva plataforma es cargar el catálogo. Jefe la elimina importando desde las apps existentes. **Esto preservar y destacar siempre.**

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

Ejemplos en bilbao (placeholders):

1. La Parrilla de Juan (dueño) — métrica: "+40% pedidos por canal propio"
2. Sushi Tokio (gerente operaciones) — métrica: "0 errores en pedidos"
3. Café Central (fundadora) — métrica: "+25% facturación mensual"

> **A reemplazar con testimonios reales** cuando haya clientes piloto. Mantener estructura: nombre comercio + rol + quote corto + métrica destacada (badge color acento).

## Tone of voice (preservar)

- **Argentino directo**: "vos", "te", "Sumate".
- **Confrontacional con apps**: las plataformas masivas son antagonistas explícitos.
- **Práctico, no abstracto**: habla en plata concreta ("Vendés por $10.000 y te quedan $7.000").
- **Cercano pero firme**: el restaurante es protagonista.
- **Sin jerga tech**: no decir "IA conversacional" sino "agente que habla como vos".

## Paleta de marca bilbao

| Token                  | Hex                   | Uso                           |
| ---------------------- | --------------------- | ----------------------------- |
| `jefe-green`           | `#113933`             | Verde oscuro, color principal |
| `jefe-lime`            | `#AEE86F`             | Verde lima, acento pop        |
| `jefe-dark`            | `#1F1F1F`             | Texto base                    |
| `jefe-gray-50` → `500` | `#FAFAFA` → `#737373` | Grises neutros                |

> **Decisión nueva landing**: mantener `jefe-green` y `jefe-lime` como **acentos institucionales secundarios**. Sumar paleta cálida (off-white + terracota) como base principal. Ver `POSITIONING.md`.

## Tipografía bilbao

- Heading: **Outfit** (sans-serif geométrico)
- Body: **Inter Tight** (sans-serif neutro)

> **Decisión nueva landing**: probar pareja serif (Instrument Serif) + sans (Geist) para look editorial premium tipo happyrobot. Outfit + Inter Tight como fallback si no termina ajustando al tono argentino.

## Animaciones bilbao

- `fade-in-up`: opacity 0 + translateY 24px → opacity 1 + translateY 0 (entrada de elementos al scrollear).
- Accordion (shadcn).

> **Decisión nueva landing**: preservar el patrón fade-up + expandir con `motion` para chat mock animado y micro-interacciones premium.

## Mercado y segmentación (preservar)

- **Geo**: Argentina (locale es-AR, integraciones argentinas: Bistrosoft, Maxirest, Fudo).
- **Cliente final del comercio**: restaurantes que **ya venden por delivery** vía Rappi / PedidosYa / Uber Eats.
- **Sub-segmento original (bilbao)**: independientes que ya tienen ERP/POS de food.
- **Sub-segmento nuevo (esta landing)**: ampliar a cadenas medianas también — ver `POSITIONING.md`.
