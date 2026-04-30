# Prompts cinematográficos para B-roll AI

> 8 prompts ultra-específicos para generar el video del hero y los b-roll de las secciones con AI (Veo 3, Sora 2, Runway Gen-4, Kling 2.0, Luma).

## Plataformas recomendadas (orden de calidad/realismo a inicio 2026)

| Plataforma             | Fortaleza                                    | Uso recomendado                                    |
| ---------------------- | -------------------------------------------- | -------------------------------------------------- |
| **Veo 3 (Google)**     | Realismo fotográfico SOTA, audio nativo      | Hero / b-roll cinematográfico de cocina y comida   |
| **Sora 2 (OpenAI)**    | Escenas complejas, coherencia temporal larga | Tracking shots largos, escenas con varias personas |
| **Runway Gen-4**       | Control fino, image-to-video con referencia  | Iteración a partir de un still de referencia       |
| **Kling 2.0**          | Muy bueno con humanos/manos                  | Escenas con cocineros / clientes                   |
| **Luma Dream Machine** | Movimientos de cámara cinematográficos       | Drone shots, dollies, jib shots                    |

## Reglas universales de prompt para realismo (incluir SIEMPRE)

- Modelo de cámara simulada: "Shot on ARRI Alexa Mini LF" / "RED Komodo" / "Sony Venice 2".
- Lente y apertura: "35mm anamorphic lens, f/2.0", "85mm portrait lens, f/2.8".
- Iluminación nombrada: golden hour / tungsten practical / soft window light / sodium-vapor street lamps + dirección.
- Movimiento de cámara: locked off / slow dolly-in / lateral tracking / steadicam orbit / handheld micro-drift.
- Frame rate: "24fps" (cinematográfico) o "30fps" (documental).
- Color grade: "S-Log3 graded to Rec.709, warm cinematic, teal-and-amber".
- Aspect ratio: 16:9 web hero / 9:16 social.
- Duración: 6-10s (más tiempo = más artefactos).

### Negative prompt obligatorio

```
no CGI look, no animation, no cartoon, no morphing, no warping, no melting, no uncanny faces, no distorted hands, no extra fingers, no text overlays, no watermarks, no recognizable brand logos, no readable signage text
```

### Tricks anti-AI-look

- **Cara uncanny** → "face partially obscured", "face out of focus", "shot from behind".
- **Manos mal** → "hands holding object out of frame" o "wide shot, hands not focal".
- **Texto deformado** → "abstract patterns instead of text".
- **Movimiento cartoon** → "documentary realism, real human motion, slow continuous 24fps".
- **Comida derritiéndose** → "real food physics, only steam moves naturally".
- **Saturación CGI** → "natural color grade, S-Log3 to Rec.709 conservative".
- **Loop con cortes** → "seamless loop, similar start and end frames".

---

## VIDEO 1 — Hero background: cocina abierta vista desde salón ⭐ PRIORIDAD 1

**Uso**: background full-bleed del hero. Aspect 16:9. Duración 8-10s loop seamless.

```
Cinematic photorealistic commercial shot, smooth lateral tracking shot transitioning into a slow controlled push-in. Camera starts at the corner of a warm modern independent restaurant dining area, gliding past empty square wooden tables with flickering candles and leather chairs in the foreground, then dollies forward at chest height to frame the open stainless-steel kitchen pass at the back of the room. Three professional chefs in clean white double-breasted jackets work in calm, choreographed precision: one plating a seared steak, another tossing vegetables on a flat-top grill releasing visible steam, another wiping a plate's edge before placing it on the pass under warm heat lamps. Soft warm tungsten practical lighting from above the pass, ambient golden hour spilling through tall industrial windows on the left, gentle haze in the air catching faint volumetric light beams. Shallow depth of field with creamy bokeh on the dining tables in foreground, sharp focus on the kitchen line. Shot on ARRI Alexa Mini LF with a 35mm anamorphic lens at f/2.0, 24fps, S-Log3 graded to natural warm cinematic Rec.709, soft natural skin tones, faint 35mm film grain, slight anamorphic lens flare from window light. Mood: professional, calm, ordered, premium independent restaurant brand commercial. 4K, 16:9, hyperrealistic, documentary cinema style.
Negative prompt: no CGI look, no animation, no cartoon, no morphing, no warping, no uncanny faces (faces partially obscured or in soft focus), no distorted hands, no extra fingers, no text overlays, no watermarks, no recognizable brand logos, no readable signage, no fast motion, no jump cuts.
Duration: 8 seconds, slow continuous motion, seamless loop-friendly start and end frames.
```

---

## VIDEO 2 — Comida humeando macro ⭐ PRIORIDAD 1

**Uso**: secundario en hero o sección casos de uso comida.

```
Extreme close-up macro photorealistic shot of a freshly plated grilled ribeye steak with deeply caramelized sear marks and visible crust, glistening with rendered fat, resting on a textured dark stone slate next to roasted seasonal vegetables (charred broccolini, blistered cherry tomatoes) and a sprig of fresh thyme. Visible steam rises slowly in soft swirling tendrils, backlit by warm golden tungsten light from screen left, catching dust motes and steam particles in the air. Tiny crystalline salt flakes glinting on the meat surface, subtle oil sheen reflecting warm highlights. Camera performs a very slow controlled dolly-in from medium close-up to extreme close-up over 8 seconds, mounted on a smooth motion control rail (no handheld shake). Shot on RED Komodo with a 100mm macro lens at f/2.8, razor-thin depth of field — only a slice of the meat surface in critical focus, background falls into warm bokeh of an out-of-focus restaurant pass. Color grade: warm cinematic, deep amber highlights, rich red-browns, subtle teal-orange contrast. Mood: appetizing, premium, magazine-quality food commercial. 4K, 16:9, 24fps, hyperrealistic, real physics for steam.
Negative prompt: no CGI, no animation, no cartoon, no melting or morphing of food, no warping, no oversaturation, no uncanny artifacts, no text, no watermarks, no recognizable brand logos.
Duration: 8 seconds.
```

---

## VIDEO 3 — Hands plating (chef emplatando) — PRIORIDAD 2

**Uso**: sección "Caso de uso: backoffice / cocina" — split section.

```
Photorealistic top-down 90-degree overhead medium close-up of a professional chef's hands wearing clean disposable food-safe gloves, calmly placing the final garnish — a few microgreens and a clean swipe of vibrant green herb oil — onto a beautifully composed dish: a pan-seared salmon fillet with charred lemon half and a smear of creamy yellow puree on a matte black plate. Hands move with confidence and precision, natural wrist articulation, no shaking. The plate sits on a clean stainless-steel kitchen pass with subtle reflections. Camera locked off in a true overhead position, slowly drifting one inch laterally for visual interest. Soft, even, slightly cool overhead practical lighting (5600K) typical of a professional kitchen, with a subtle warm fill from screen right simulating heat lamp glow. Shot on Sony Venice 2 with a 50mm lens at f/4, sharp throughout the plate. Color grade: clean, naturalistic, slightly desaturated greens, true-to-life food colors, no oversaturation. 4K, 16:9, 24fps. Style: documentary commercial, premium restaurant magazine.
Negative prompt: no CGI, no animation, no morphing, no warping, no extra fingers, no extra hands, no distorted anatomy, no uncanny artifacts, no text, no watermarks, no recognizable brand logos.
Duration: 6 seconds.
```

---

## VIDEO 4 — Delivery rider con bag térmica — PRIORIDAD 2

**Uso**: sección "Caso de uso: storefront / delivery propio" o CTA final.

```
Cinematic photorealistic shot, urban Latin American street at the blue hour to golden hour transition. A delivery rider in a clean dark uniform without visible logos arrives on a small electric motorbike, parks at the curb, and removes a generic insulated thermal delivery bag from the rear box. Camera follows in a smooth handheld steadicam tracking shot from rider's shoulder height, micro-drift only, no shake. Rider walks confidently toward the camera holding the warm bag with both hands. Background: warm restaurant lights spilling onto the wet sidewalk after recent rain, soft bokeh of a busy urban street with passing cars, neon signs out of focus and unreadable. Practical street lighting and warm sodium-vapor lamps blending with cool ambient evening sky. Shot on ARRI Alexa Mini LF with a 35mm anamorphic lens at f/2.0, shallow depth of field. Cinematic teal-and-amber color grade, atmospheric haze, slight anamorphic lens flares.
Negative prompt: no CGI, no animation, no morphing, no warping, no extra limbs, no distorted hands, no uncanny faces (rider's face hidden behind a helmet visor), no readable text on signage, no recognizable brand logos, no watermarks.
Duration: 7 seconds. 4K, 16:9, 24fps.
```

---

## VIDEO 5 — Cliente recibiendo notificación en celular — PRIORIDAD 2

**Uso**: split section del agente IA conversacional.

```
Photorealistic medium close-up of a customer's hands holding a modern generic smartphone (no recognizable brand) in a warm cozy home setting at golden hour. Phone screen shows a clean green-themed messaging interface with chat bubbles animating naturally as if receiving a reply (interface is generic, no logos visible). The phone screen is in sharp critical focus, message bubbles appear with subtle natural motion. Hands well-lit by warm window light from screen left, casual relaxed grip, normal proportions. Background: out-of-focus modern home with green plants, wood textures, evening warm lighting, soft bokeh. Camera locked off with very slow drift toward the phone over 6 seconds. Shot on Sony FX3 with a 50mm lens at f/2.8, shallow DOF on the phone screen. Cinematic warm color grade, natural skin tones, slight golden hour rim light on hands.
Negative prompt: no CGI, no animation, no morphing, no warping, no extra fingers, no distorted hands, no uncanny artifacts, no text rendering errors, no recognizable brand logos (especially no WhatsApp logo, replace with generic green chat icon), no watermarks.
Duration: 6 seconds. 4K, 16:9, 24fps.
```

---

## VIDEO 6 — Equipo de cocina coordinándose en pass — PRIORIDAD 3

**Uso**: sección "Caso de uso: equipo / cadenas".

```
Cinematic photorealistic shot of a small team of four professional restaurant staff working in a busy but ordered open kitchen pass area. Head chef on the left, two line cooks in the middle, a server on the right, all in clean white uniforms with no visible logos. Calm focused energy: the chef points at a wall-mounted tablet displaying a generic order management UI (out of focus enough to not require detail), the server nods and grabs a finished plate, line cooks plate two more dishes simultaneously. Steam rises gently from the cooktop in the background. Camera performs a smooth steadicam orbit at chest height, slow arc from screen left to screen right around the team over 8 seconds. Lighting: cinematic mix of warm tungsten practical above and cool natural evening light from large windows behind, soft hazy atmosphere. Shot on ARRI Alexa Mini LF with a 35mm anamorphic lens at f/2.0, shallow depth of field. Color grade: cinematic warm-cool contrast, premium documentary feel, similar to Netflix food documentary style.
Negative prompt: no CGI, no animation, no morphing, no warping, no extra limbs, no uncanny faces (faces in soft focus or partially turned away from camera), no distorted hands, no readable text on signage or screens, no recognizable brand logos, no watermarks.
Duration: 8 seconds. 4K, 16:9, 24fps.
```

---

## VIDEO 7 — Establishing shot fachada del restaurante — PRIORIDAD 3

**Uso**: opening de sección storefront o testimonios.

```
Cinematic photorealistic wide establishing shot at the blue hour of an intimate independent restaurant on a quiet Latin American city street corner. Warm yellow light spills from large windows, revealing diners inside in soft focus. The restaurant facade is clean and modern with no specific signage (signage area blank or featuring an abstract neutral pattern). A few pedestrians walk past on the sidewalk, motion-blurred. Cobblestone or modern paved street is wet from a recent rain, reflecting the warm window light in long streaks. Camera performs a very slow drone-stabilized push-in from across the street, low angle 4 feet above ground, smooth gimbal motion. Lighting: deep blue evening sky, warm tungsten interior glow as primary motivator, cool sodium-vapor street lamps. Shot on ARRI Alexa Mini LF with a 24mm wide-angle lens at f/2.8, deep depth of field. Cinematic teal-and-amber color grade, atmospheric, premium feel.
Negative prompt: no CGI, no animation, no morphing, no warping, no recognizable brand logos, no readable text on signage, no uncanny pedestrian faces (all in motion blur), no watermarks.
Duration: 8 seconds. 4K, 16:9, 24fps.
```

---

## VIDEO 8 — Cliente disfrutando comida (B-roll testimonial) — PRIORIDAD 4

**Uso**: sección Testimonios o CTA final.

```
Cinematic photorealistic medium close-up of a 30-something customer at a warmly lit restaurant table, smiling genuinely as they take a bite of pasta. Camera at slight low angle, locked off with subtle micro drift only. Background fully out of focus, showing warm restaurant ambient with practical candles and pendant lights creating creamy bokeh. Subject's face natural, relaxed, real-looking. Hands hold a fork naturally with normal proportions. Soft warm rim light from behind, key light from window screen left, gentle fill from the right. Shot on Sony Venice 2 with an 85mm portrait lens at f/2.0, very shallow DOF. Cinematic warm color grade with natural skin tones. Style: documentary commercial, food brand premium.
Negative prompt: no CGI, no animation, no morphing, no warping, no uncanny face artifacts, no extra fingers, no distorted features, no text, no watermarks, no recognizable brand logos.
Duration: 6 seconds. 4K, 16:9, 24fps.
```

---

## Plan de producción de videos

1. Generar **VIDEO 1** (hero) — iterar 5-10 generations en Veo 3 / Sora 2 hasta tener uno limpio.
2. **VIDEO 2** (comida humeando) en paralelo — fácil de obtener bueno.
3. Programar el código mientras tanto con poster image como placeholder.
4. **VIDEOS 3-5** cuando ya esté el primer corte de la landing.
5. **VIDEOS 6-8** en una segunda iteración.
