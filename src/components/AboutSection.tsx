import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clapperboard, Code2, GraduationCap, Orbit, Sparkles, Telescope } from 'lucide-react';
import { useState } from 'react';
import {
  GlassActionButton,
  GlassCard,
  GlassTabs,
  type GlassSurface,
  type GlassTabOption,
} from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { ABOUT_PILLARS, PROFILE, type AboutPillar } from '@/data/profile';
import { M3_MOTION } from '@/lib/m3Motion';
import { M3ShapeBadge } from './M3Shape';

const PILLAR_ICONS: Record<AboutPillar['id'], React.ReactNode> = {
  student: <GraduationCap className="size-5" />,
  cinephile: <Clapperboard className="size-5" />,
  astrophile: <Orbit className="size-5" />,
  vibecoding: <Code2 className="size-5" />,
};

const PILLAR_TABS: readonly GlassTabOption<AboutPillar['id']>[] = [
  { value: 'student', label: 'Student' },
  { value: 'cinephile', label: 'Cinema' },
  { value: 'astrophile', label: 'Cosmos' },
  { value: 'vibecoding', label: 'Vibe' },
];

const CINEMA_RATIOS: readonly GlassTabOption<'2.39' | '1.85' | '16:9'>[] = [
  { value: '2.39', label: '2.39:1' },
  { value: '1.85', label: '1.85:1' },
  { value: '16:9', label: '16:9' },
];

const GLASS_SURFACES: readonly GlassTabOption<GlassSurface>[] = [
  { value: 'liquid', label: 'Liquid' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'frosted', label: 'Frosted' },
];

export function AboutSection({
  globalSurface,
  onChangeSurface,
}: {
  theme: 'light' | 'dark';
  globalSurface: GlassSurface;
  onChangeSurface: (surface: GlassSurface) => void;
}) {
  const [activeId, setActiveId] = useState<AboutPillar['id']>('student');
  const [cinemaRatio, setCinemaRatio] = useState<'2.39' | '1.85' | '16:9'>('2.39');
  const [blurTune, setBlurTune] = useState(4);

  const active = ABOUT_PILLARS.find((p) => p.id === activeId) ?? ABOUT_PILLARS[0];

  const cinemaHeightClass =
    cinemaRatio === '2.39' ? 'h-24' : cinemaRatio === '1.85' ? 'h-32' : 'h-40';

  async function runVibecodeDemo() {
    await new Promise((resolve) => setTimeout(resolve, 650));
  }

  return (
    <section id="about" className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[var(--m3-primary)]">
            <Telescope className="size-3.5" aria-hidden="true" />
            <span>02 · About Me</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
            20, studying &amp; wired by <span className="font-serif-accent text-[1.15em] text-[var(--m3-primary)]">wonder</span>.
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted-foreground)] max-w-[58ch]">
            Who I am beyond the code — the films, night skies, and vibecoding rituals behind every app I build.
          </p>
        </div>

        <div className="self-start sm:self-end shrink-0">
          <GlassTabs
            aria-label="About me chapters"
            size="sm"
            value={activeId}
            onValueChange={setActiveId}
            options={PILLAR_TABS}
          />
        </div>
      </div>

      {/* 4 M3 Expressive Shape Selector Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {ABOUT_PILLARS.map((pillar) => {
          const isSelected = pillar.id === activeId;
          return (
            <motion.button
              key={pillar.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={M3_MOTION.fastSpatial}
              onClick={() => setActiveId(pillar.id)}
              className={`text-left rounded-[24px] p-4 border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[var(--m3-surface-container-high)] border-[var(--m3-primary)] shadow-[0_12px_32px_rgba(50,145,255,0.12)]'
                  : 'bg-[var(--m3-surface-container-low)] border-[var(--m3-outline-variant)] hover:border-[var(--m3-outline)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <M3ShapeBadge
                  shape={pillar.shape}
                  accentHex={pillar.accentHex}
                  active={isSelected}
                  className="size-11"
                >
                  {PILLAR_ICONS[pillar.id]}
                </M3ShapeBadge>
                <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  {pillar.eyebrow}
                </span>
              </div>
              <div className="font-display text-base font-bold text-[var(--foreground)]">
                {pillar.title}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Expanded Story + Interactive Visual Stage */}
      <div className="m3-card p-5 sm:p-7 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={M3_MOTION.defaultSpatial}
            className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
          >
            {/* Detailed Story Copy */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="rounded-full px-3 py-0.5 text-xs font-mono-tabular font-semibold"
                  style={{
                    backgroundColor: `${active.accentHex}22`,
                    color: active.accentHex,
                  }}
                >
                  {active.shortLabel}
                </span>
                <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                  {active.eyebrow}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] leading-tight">
                {active.headline}
              </h3>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                {active.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {active.details.map((d) => (
                  <div key={d.label} className="m3-card-tonal rounded-2xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                      {d.label}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-sm font-semibold text-[var(--foreground)]">
                      {d.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Pillar-Specific Experience Panel */}
            <div className="lg:col-span-5">
              {active.id === 'student' && (
                <div className="rounded-[24px] border border-[var(--m3-outline-variant)] bg-gradient-to-br from-[#0F172A] to-[#090B11] p-5 text-white space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-sky-300">
                      Builder Telemetry
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-mono-tabular">
                      India · IST
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                      <div className="text-[11px] text-white/60">Current Age</div>
                      <div className="mt-1 font-display text-3xl font-extrabold">
                        <NumberFlow value={20} />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                      <div className="text-[11px] text-white/60">Live Repos</div>
                      <div className="mt-1 font-display text-3xl font-extrabold text-sky-400">
                        <NumberFlow value={3} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-white/80">
                    <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                      <span>Native Android</span>
                      <span className="font-mono-tabular text-sky-300">Kotlin · M3E · Filament</span>
                    </div>
                    <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                      <span>Web &amp; Glass UI</span>
                      <span className="font-mono-tabular text-sky-300">React 19 · WebGL2</span>
                    </div>
                    <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                      <span>Hybrid Bridge</span>
                      <span className="font-mono-tabular text-sky-300">Capacitor 8 · SQLite</span>
                    </div>
                  </div>
                </div>
              )}

              {active.id === 'cinephile' && (
                <div className="rounded-[24px] border border-[var(--m3-outline-variant)] bg-[#06070B] p-4 text-white space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#FF9B82]">
                      Cinema Frame Study
                    </span>
                    <GlassTabs
                      aria-label="Cinema aspect ratio"
                      size="sm"
                      value={cinemaRatio}
                      onValueChange={setCinemaRatio}
                      options={CINEMA_RATIOS}
                    />
                  </div>

                  {/* Interactive Letterbox Stage morphing cleanly between 2.39:1, 1.85:1, and 16:9 */}
                  <div className="flex h-44 items-center justify-center rounded-xl bg-black px-2 overflow-hidden">
                    <motion.div
                      layout
                      transition={M3_MOTION.defaultSpatial}
                      className={`relative w-full overflow-hidden rounded-lg ${cinemaHeightClass}`}
                    >
                      <img
                        src={PROFILE.banner}
                        alt="Cinematic starry sky aspect ratio preview"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 rounded-md bg-black/75 px-2 py-0.5 font-mono-tabular text-[10px] text-white/90">
                        {cinemaRatio === '2.39'
                          ? '2.39:1 ANAMORPHIC · 24 FPS'
                          : cinemaRatio === '1.85'
                            ? '1.85:1 THEATRICAL FLAT'
                            : '16:9 DIGITAL MASTER'}
                      </div>
                    </motion.div>
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed">
                    Switching aspect ratios changes the emotional weight of a frame — the exact same principle I apply to section pacing and modal reveals.
                  </p>
                </div>
              )}

              {active.id === 'astrophile' && (
                <div className="relative h-72 overflow-hidden rounded-[24px] border border-[var(--m3-outline-variant)] bg-black text-white">
                  <img
                    src={PROFILE.banner}
                    alt="Deep-sky cosmic moon and pixel nebula"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                    <GlassCard surface="liquid" className="rounded-full px-3 py-1 text-white">
                      <span className="font-mono-tabular text-[10px] uppercase tracking-wider">
                        Cosmic Banner · Real Glass Refraction
                      </span>
                    </GlassCard>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <GlassCard surface="liquid" className="rounded-2xl p-3.5 text-white">
                      <div className="font-display text-sm font-bold">
                        Midnight → 4:00 AM Observatory
                      </div>
                      <p className="mt-1 text-xs text-white/85">
                        Clear WebGL2 glass bends the moon and pixel stars directly behind this card — built for night-owl thinkers.
                      </p>
                    </GlassCard>
                  </div>
                </div>
              )}

              {active.id === 'vibecoding' && (
                <div className="relative overflow-hidden rounded-[24px] border border-[var(--m3-outline-variant)] p-4 text-white min-h-[280px]">
                  <img
                    src={PROFILE.banner}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#070A12]/80 via-[#0F172A]/60 to-[#070A12]/85"
                  />

                  <div className="relative z-10 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-sky-300">
                        Live Liquid Glass Tuner
                      </span>
                      <GlassTabs
                        aria-label="Global liquid glass material"
                        size="sm"
                        value={globalSurface}
                        onValueChange={onChangeSurface}
                        options={GLASS_SURFACES}
                      />
                    </div>

                    <GlassCard surface={globalSurface} blur={blurTune} className="rounded-2xl p-3.5 text-white">
                      <div className="text-xs font-medium">
                        Surface: <span className="font-mono-tabular uppercase text-sky-300">{globalSurface}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-white/80">
                        Switching surface updates every WebGL2 Liquid Glass component on the entire website.
                      </p>
                    </GlassCard>

                    <RangeSlider
                      label="Card Blur"
                      min={0}
                      max={12}
                      step={1}
                      value={blurTune}
                      onChange={setBlurTune}
                      theme="dark"
                      size="md"
                      color="#3291FF"
                    />

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] text-white/75">
                        Test droplet-merge action:
                      </span>
                      <GlassActionButton
                        aria-label="Run vibecoding glass pulse"
                        size="md"
                        material="tinted"
                        className="bg-[#2563EB] text-white"
                        icon={<Sparkles />}
                        pendingLabel="Vibecoding"
                        successLabel="Shipped"
                        resetAfter={2000}
                        onAction={runVibecodeDemo}
                      >
                        Run Pulse
                      </GlassActionButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
