# DESIGN.md — Abhinav Yaduvanshi (v3 · Material 3 Expressive × WebGL2 Liquid Glass)

Design & architecture specification for **Abhinav Yaduvanshi**'s personal website.

---

## 1. Design Fusion

- **WebGL2 Liquid Glass (`bilalgursen/liquid-glass` MIT + `@ui-sdk`)**: Real refracting glass lenses, traveling pill selections, parting accordion tiles, droplet-merging async buttons, slide-to-confirm physics, frosted dialogs, and stacked glass toasts.
- **Google Material 3 Expressive (`M3E`)**: Spring-based spatial & critically damped effects motion tokens (`src/lib/m3Motion.ts`), tonal surface container hierarchy (`--m3-surface` → `--m3-surface-container-high`), dynamic cosmic cobalt + nebula palette seeded from Abhinav's banner, organic morphing geometric shapes (`M3Shape.tsx`), and sinusoidal wavy dividers & progress rings (`M3WavyProgress.tsx`).
- **Dual Theme**: Cosmic Observatory Dark (default) + Mineral Daylight Light, toggled live via WebGL2 `Switch` and persisted cleanly pre-paint.

## 2. Personal Content & Real Repositories

- **Identity**: Abhinav Yaduvanshi (`@Abhi10112006`), age 20, currently studying in India.
- **Avatar & Banner**: Custom shattered **A** medallion inside an interactive M3 shape-morphing frame + pixel-mosaic starry moon cosmic nebula banner (`public/assets/*.webp`).
- **Projects**:
  1. **Pomoelo (`PomoPal`)** — Android App (Kotlin, Jetpack Compose, Material 3 Expressive, Filament 3D `judy.glb`, 4:00 AM night-owl cycle, Android 16 Live Island, Distraction Shield).
  2. **Abhi's Ledger (`Ledger-` v4.0.0)** — Hybrid Android APK + Web PWA (React, TypeScript, Capacitor 8, SQLite/IndexedDB, Biometric KeyStore, 0–100 Neural Trust Score, Dynamic UPI QR, AES-256-GCM backups; notes older web build awaiting modern landing refresh).
  3. **Daily Tasks (`NEET-Daily-Tasks`)** — Web App PWA (React 19, Motion, `@number-flow/react`, WebGL2 Liquid Glass, 100-day multi-exam tracker, 10 badges & 8 ranks, offline Service Worker).
- **About Me**: Detailed interactive explorer covering **20 & Currently Studying**, **Cinephile** (aspect-ratio frame study), **Astrophile** (cosmic observatory & glass refraction), and **Vibecoding** (live Liquid Glass Material Tuner).
- **Collaboration & Socials**: Interactive Idea Pitch Studio (`GlassTabs` + `GlassInput` + `GlassSlideToConfirm` + `GlassAccordion`) welcoming new ideas for existing projects or new builds; verified links to **X (`@Abhinav_1289Y`)**, **GitHub (`@Abhi10112006`)**, and **Instagram (`@itsabhinavvv_`)**, with an honest note that LinkedIn has no content yet.

## 3. Desktop & Mobile Ergonomics

- **Desktop (`>= 768px`)**: Sticky top bar with `GlassTabs` traveling lens, `Switch` theme toggle, and primary `GlassButton`.
- **Mobile (`< 768px`)**: Clean compact top bar + fixed bottom drag-stretchable WebGL2 **`GlassTabBar`** (`Home`, `Work`, `About`, `Ideas`) with safe-area padding.
- **Optimization**: All uploaded imagery converted to WebP (`public/assets/`), Rollup chunk splitting (`vendor-react`, `vendor-motion`, `vendor-ui-sdk`, `vendor-number`, `vendor-icons`), `IntersectionObserver`-paused SVG wave animations, and `<MotionConfig reducedMotion="user">`.
