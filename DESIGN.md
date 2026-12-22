# DESIGN.md — Refractive Daylight Monograph

Design specification for **Abhinav Yaduvanshi**'s personal website.
A deliberate mashup of **Swiss Editorial Monograph** (warm paper, hairline rules, calm typographic hierarchy) and **Refractive Obsidian Instrument** (dark optical showcase chamber, single-surface Liquid Glass dock, subtle GPU caustic shader).

---

## 1. Visual North Star

- **Mode**: Alternating high-craft bands — Warm Daylight Paper (`#F5F3EE`) for reading, indexing, and editorial clarity; Deep Obsidian (`#0B0C0F`) for immersive visual showcase, motion lab, and closing CTA.
- **Tactility**: Physical architectural materials — honed travertine paper, brushed obsidian aluminum, fluted optical glass with specular edge highlights.
- **Motion Mood**: Weighted, damped, optical (`cubic-bezier(0.22, 1, 0.36, 1)`). Never bouncy, never noisy. Respects `prefers-reduced-motion`.

## 2. Color Tokens & Semantic Rules

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-paper` | `#F5F3EE` | Primary daylight canvas (Hero, Work Index, About) |
| `--surface-paper` | `#FDFCFA` | Elevated paper plane, floating preview frame |
| `--rule-light` | `#DCD7CD` | Hairline 1px editorial dividers on paper |
| `--ink-primary` | `#131312` | Primary headings & body text on paper |
| `--ink-secondary` | `#5E5B55` | Supporting copy, descriptions, captions |
| `--ink-muted` | `#7E7A72` | Metadata, timestamps, index numbers |
| `--bg-obsidian` | `#0B0C0F` | Dark showcase chamber (Lab, Contact, Footer) |
| `--surface-graphite` | `#14161B` | Elevated dark card surfaces |
| `--rule-dark` | `rgba(255, 255, 255, 0.12)` | Hairline borders inside dark bands |
| `--ink-inverse` | `#F2F3F5` | Primary headings & text on obsidian |
| `--ink-inverse-muted` | `#969CA8` | Supporting text on obsidian |
| `--accent-vermilion` | `#C84B31` | Surgical Swiss accent: active index dot, hover marker, subtle emphasis |
| `--accent-ice` | `#7DD3FC` | Ultra-restrained optical rim highlight inside dark glass only |

## 3. Typography Scale

- **Display Sans**: `Plus Jakarta Sans` (500–700), tight tracking (`-0.035em` on hero display, `-0.025em` on section titles).
- **Editorial Serif Accent**: `Instrument Serif` (400 regular & italic), used strictly for single emphasised phrases inside headings.
- **Technical Mono**: `JetBrains Mono` (400–500, `font-variant-numeric: tabular-nums`), used for `01`–`04` indices, categories, years, and live IST clock.

## 4. Layout & Spacing Rules

- **Max container**: `1280px` (`width: min(1280px, 100% - 2 * var(--gutter))`).
- **Gutter**: Fluid `clamp(1.25rem, 4vw, 3.5rem)`.
- **Section rhythm**: Generous vertical breathing room (`clamp(5rem, 10vw, 9.5rem)`).
- **Radii**: Restrained architectural geometry — `0px` on ruled rows, `12px–20px` on optical plates/drawers, `999px` strictly on the floating glass nav pill and primary pills.

## 5. Signature Components

1. **Adaptive 3D Liquid Glass Dock**: Floating pill navigation with Framer Motion shared `layoutId` refractive lens indicator shifting between Daylight and Obsidian glass via scroll probe.
2. **Interactive 3D Hero Monolith (`Three.js`)**: Lazy-loaded `MeshPhysicalMaterial` crystalline sculpture with procedural studio softbox reflections, drag-to-orbit inertia, and live `Daylight` / `Prism` / `Obsidian` presets.
3. **Site-Wide 3D Liquid Glass Buttons & Controls**: Every interactive element (`LiquidGlassButton`, `GlassSegmentedControl`, `GlassSwitch`, `GlassSlider`, `GlassBadge`, `ProjectDrawer`, `SlideToReveal`) shares multi-layer Fresnel bevels, pointer-tracked caustic glare, and spring magnetic physics.
4. **Ruled Work Ledger + 3D Hover Preview**: `AnimatePresence` filtered ledger paired with a spring-damped frosted-glass floating preview frame and Prev/Next slide-over drawer.
5. **Obsidian Optical Lab & Live Material Bench**: Single-pass WebGL GLSL caustic shader (auto-pauses offscreen), multi-depth Z-tilt cards, and real-time sliders that tune `--glass-blur`, `--glass-saturate`, and `--glass-refract-opacity` across the entire site.
6. **Ethos Accordion & Wordmark Bleed Footer**: Scroll-linked progress hairline, expanding glass capability rows, drag-physics `Slide to Reveal` contact control, and pointer-swept `ABHINAV` wordmark.

## 6. Performance & Build Architecture

- **Stack**: React 19, TypeScript (strict), Vite, Framer Motion, Three.js, Lucide Icons, bespoke Vanilla CSS.
- **Image Optimization**: Responsive WebP plates (`800w` + `1344w`) reducing primary payload from **2,413 KB → 260 KB** (**89.2% smaller**), with eager LCP preload.
- **Bundle Splitting**: `vendor-react`, `vendor-motion`, `vendor-three`, `vendor-icons`, plus lazy dynamic import for `HeroMonolith3D`.
- **Runtime Discipline**: DPR capped (`<= 1.5` for 3D, `<= 1.0` for caustic shader), `IntersectionObserver` + `visibilitychange` loop pausing, `<MotionConfig reducedMotion="user">`, and automatic WebGL fallbacks.

## 7. Explicit Don'ts

- **No** purple/violet accents on dark surfaces.
- **No** pulsing pill badges above the main `<h1>`.
- **No** CSS gradient fills on headline keywords.
- **No** grid-line wallpaper backgrounds or noisy particle meshes.
- **No** icon-stuffed bento boxes or over-nested cards.
- **No** fabricated client metrics, fake awards, or placeholder lorem ipsum.
