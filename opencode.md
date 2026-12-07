# Mita'i Learn — guía del proyecto

App web (PWA) educativa para niños de 2 a 12 años, en español y guaraní, pensada
para Paraguay y LATAM. Enseña jugando, funciona offline y cuida la salud y la
seguridad del niño.

## Misión y marca

- **Mita'i Learn**: marca comercial principal.
- **Mbo'eha**: módulo "escuela" / Cuenta Cuentos.
- **Mundos por edad**: Mundo Semilla (2–5), Mundo Explorador (6–9), Mundo
  Creador (10–12).
- "Mitã'i" significa niño/a en guaraní: identidad local, orgullo cultural.

## Política de contenido (NO NEGOCIABLE)

Todo contenido visible para el niño —copy, cuentos, personajes, niveles, assets,
voz, reportes— debe cumplir:

- **Nunca** violencia, acoso, burla, racismo, xenofobia, discriminación ni
  estereotipos.
- **Nunca** contenido ideológico, político, partidista o de adoctrinamiento
  (incluido el "pensamiento woke" y su opuesto).
- **Nunca** religión como verdad ni como burla; nunca miedo, terror, contenido
  sexual, publicidad o datos personales del menor.
- **Siempre** valores universales: empatía, respeto, honestidad, colaboración,
  cuidado del planeta y de sí mismo. El objetivo es invitar a **ser buena
  persona**.
- El error se acompaña con pista y ánimo; nunca castigo, culpa ni pérdida de
  estrellas.

Los conflictos narrativos se resuelven **sin violencia** (diálogo, ayuda,
reparación). Si una petición choca con esto, no se ejecuta tal cual: se explica
y se ofrece la alternativa segura.

## Salud y accesibilidad (parte del producto)

- Pausas activas obligatorias y amables cada 10–15 min.
- Límite diario configurable por el adulto.
- Modo nocturno, fuente OpenDyslexic, subtítulos y alto contraste **funcionales**.
- Navegación por íconos grandes, sin depender de la lectura temprana.
- Objetivo: funcionar en gama baja y offline.

## Stack y estructura

- React 19 + TypeScript + Vite 8, Tailwind v4, Zustand (persist),
  framer-motion, @dnd-kit, react-confetti, react-howler, react-router-dom,
  `vite-plugin-pwa`.
- Estructura actual:
  - `src/features/mundo/MundoSemilla.tsx` — menú principal.
  - `src/features/game/` — motor de juegos: `GameEngine`, `DragGame`,
    `SelectionGame`, `PuzzleGame`, `PuzzleScene`, `CelebrationScreen`.
  - `src/features/cuentos/` — `CuentosMenu` y `StoryReader` animado.
  - `src/data/levels.ts` — niveles declarativos.
  - `src/data/stories.ts` — cuentos; textos en `src/data/audio.json`.
  - `src/data/puzzles.ts` — escenas del rompecabezas.
  - `src/store/useGameStore.ts` — estrellas, avatar, tiempo, flags y voz.
  - `src/hooks/useScreenTime.ts` — control de tiempo.
  - `src/services/audioService.ts` — MP3 neurales (edge-tts) con respaldo Web
    Speech (`src/services/speechService.ts`).
  - `scripts/generate_audio.py` — genera audios y `src/data/audio-meta.json`.
  - `src/components/ui/` — `BotonGigante`, `Arrastrable`, `Contenedor`.

## Comandos

- `npm run dev` — servidor de desarrollo.
- `npm run lint` — ESLint.
- `npm run build` — typecheck (`tsc -b`) + build de producción.
- `npm run audio` — regenera los MP3 faltantes con edge-tts (requiere `.venv`;
  `npm run audio:force` rehace todo, `audio:tania` / `audio:mario` una voz).

## Convenciones

- TypeScript estricto, componentes funcionales, hooks; estado global en Zustand.
- Estilos con clases Tailwind; no agregar CSS nuevo si existe utilidad.
- Copy en español paraguayo cálido y guaraní natural; frases cortas.
- No agregar comentarios en el código salvo pedido explícito.
- Mantener el registro persistente bajo la clave `mitai-storage`.

## Skills del proyecto

Usar estas skills según la tarea:

- `.opencode/skills/child-safety-guardrails` — **siempre** al crear contenido
  para niños.
- `.opencode/skills/early-childhood-education` — al diseñar lecciones, juegos,
  gamificación, cuentos y reportes.
- `.opencode/skills/mitai-branding` — al tocar nombres, identidad visual, tono,
  mascotas o dominio.
- `.opencode/skills/mitai-marketing` — al definir posicionamiento, precios,
  canales, validación y lanzamiento.

## Estado y próximos pasos

MVP: onboarding del adulto, perfil del niño, Mundo Semilla es/gn, contar y
colores, estrellas + tienda, cuentos pre-grabados y reporte simple con
sugerencia al padre. Dejar para después RA, voces IA en tiempo real y
multijugador.

Hecho: audio neural pre-grabado con edge-tts (voces es-PY Tania/Mario
seleccionables), Cuenta Cuentos con animaciones y rompecabezas jigsaw SVG.

Deuda técnica conocida: faltan onboarding del adulto, panel de padres, tienda e
i18n es/gn (el guaraní de animales y cuentos espera revisión de un hablante
nativo). La Web Speech API queda solo como respaldo si falta un MP3 (calidad
variable). Los juegos tienen rondas progresivas, sonidos sintetizados
(`src/services/soundService.ts`) y voz neural (`src/services/audioService.ts`).
`isDyslexicFont` e `isDarkMode` se aplican desde `src/hooks/useTheme.ts`; los
íconos PWA y la fuente OpenDyslexic están en `public/`. Los MP3 viven en
`public/audio/<voz>/` y se precachean para uso offline.
