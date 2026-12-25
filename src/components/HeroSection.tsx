import NumberFlow from '@number-flow/react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Lightbulb, Sparkles, Telescope } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
} from '@/components/liquid-glass';
import { M3_MOTION } from '@/lib/m3Motion';
import { PROFILE } from '@/data/profile';
import { MorphingAvatarMedallion } from './M3Shape';
import { GitHubBrandIcon, InstagramBrandIcon, XBrandIcon } from './SocialIcons';

function useIstTelemetry() {
  const [clock, setClock] = useState({ hh: 0, mm: 0, ss: 0 });

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).formatToParts(now);
        const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
        setClock({ hh: get('hour'), mm: get('minute'), ss: get('second') });
      } catch {
        // Ignore if Intl fails
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}

export function HeroSection({
  onExploreProjects,
  onPitchIdea,
}: {
  onExploreProjects: () => void;
  onPitchIdea: () => void;
}) {
  const clock = useIstTelemetry();

  return (
    <section id="home" className="mx-auto max-w-6xl px-3 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16">
      {/* Main M3 Expressive Profile & Banner Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={M3_MOTION.defaultSpatial}
        className="m3-card overflow-hidden p-2.5 sm:p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.08)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.52)]"
      >
        {/* Cosmic Nebula + Pixel Moon Banner Stage (WebGL2 Clear Glass refracts these stars!) */}
        <div className="relative h-52 sm:h-72 md:h-[340px] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#040508]">
          <img
            src={PROFILE.banner}
            alt="Starry cosmos night sky with glowing pixel-mosaic moon and warm golden nebula clouds"
            className="h-full w-full object-cover object-center scale-[1.01]"
            width={896}
            height={352}
            fetchPriority="high"
          />

          {/* Subtle vignette gradient for guaranteed foreground contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
          />

          {/* Top Floating Clear Liquid Glass Pills over Cosmic Banner */}
          <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
            <GlassCard
              surface="liquid"
              live
              className="rounded-full px-3.5 py-1.5 text-white"
            >
              <div className="flex items-center gap-2 text-xs font-medium tracking-tight">
                <Telescope className="size-3.5 text-[#7DD3FC]" aria-hidden="true" />
                <span>Astrophile · Cinephile · Vibecoder</span>
              </div>
            </GlassCard>

            <div className="hidden sm:flex items-center gap-2">
              <GlassCard surface="liquid" className="rounded-full px-3 py-1.5 text-white">
                <span className="font-mono-tabular text-[11px] flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span>IST</span>
                  <NumberFlow value={clock.hh} format={{ minimumIntegerDigits: 2 }} />:
                  <NumberFlow value={clock.mm} format={{ minimumIntegerDigits: 2 }} />:
                  <NumberFlow value={clock.ss} format={{ minimumIntegerDigits: 2 }} />
                </span>
              </GlassCard>
            </div>
          </div>

          {/* Bottom-Right Interactive Cosmic Caption Card */}
          <div className="hidden md:block absolute bottom-4 right-4 max-w-xs">
            <GlassCard surface="liquid" className="rounded-2xl p-3.5 text-white">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-sky-300/90">
                Open for Ideas
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/90">
                Looking to collaborate on Android, Web, or creative new vibecoding builds.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Profile Identity Body beneath Banner */}
        <div className="px-3 pb-4 pt-2 sm:px-6 sm:pb-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between -mt-12 sm:-mt-16 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
              {/* Uploaded "A" Emblem in M3 Morphing Medallion */}
              <MorphingAvatarMedallion />

              <div className="pt-1 sm:pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--m3-primary-container)] px-3 py-1 text-xs font-semibold text-[var(--m3-on-primary-container)]">
                    <span className="size-1.5 rounded-full bg-[var(--m3-primary)] animate-pulse" />
                    Student · Age <NumberFlow value={PROFILE.age} />
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[var(--m3-surface-container-high)] px-3 py-1 text-xs font-mono-tabular text-[var(--muted-foreground)]">
                    {PROFILE.handle} · {PROFILE.location}
                  </span>
                </div>

                <h1 className="mt-2.5 font-display text-3xl sm:text-4xl md:text-[44px] font-extrabold tracking-tight text-[var(--foreground)] leading-[1.06]">
                  {PROFILE.name}
                </h1>
              </div>
            </div>

            {/* Social Bar — Joined in a Single WebGL2 GlassButtonGroup */}
            <div className="flex items-center gap-2 self-start sm:self-end">
              <GlassButtonGroup aria-label="Social profiles">
                <GlassButtonGroupItem
                  reveal="X / Twitter"
                  aria-label="X Twitter profile"
                  onClick={() => window.open(PROFILE.socials.twitter.url, '_blank', 'noopener,noreferrer')}
                >
                  <XBrandIcon />
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem
                  reveal="GitHub"
                  aria-label="GitHub profile"
                  onClick={() => window.open(PROFILE.socials.github.url, '_blank', 'noopener,noreferrer')}
                >
                  <GitHubBrandIcon />
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem
                  reveal="Instagram"
                  aria-label="Instagram profile"
                  onClick={() => window.open(PROFILE.socials.instagram.url, '_blank', 'noopener,noreferrer')}
                >
                  <InstagramBrandIcon />
                </GlassButtonGroupItem>
              </GlassButtonGroup>
            </div>
          </div>

          {/* Expressive Value Proposition & Action Row */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-t border-[var(--m3-outline-variant)] pt-6">
            <div className="lg:col-span-7 space-y-2.5">
              <h2 className="font-display text-xl sm:text-2xl md:text-[28px] font-bold tracking-tight text-[var(--foreground)] leading-[1.18]">
                Building <span className="font-serif-accent text-[1.18em] text-[var(--m3-primary)]">expressive software</span> between cinema, stars &amp; code.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--muted-foreground)] max-w-[64ch]">
                {PROFILE.heroSubcopy}
              </p>
            </div>

            {/* Uniform 48px (size="lg") Liquid Glass CTA Row */}
            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-2.5">
              <GlassButton
                size="lg"
                material="tinted"
                tempo="quick"
                icon={<ArrowDownRight />}
                iconPosition="end"
                onClick={onExploreProjects}
                className="bg-[#2563EB] text-white"
              >
                Explore Projects
              </GlassButton>

              <GlassButton
                size="lg"
                material="clear"
                tempo="quick"
                icon={<Lightbulb />}
                onClick={onPitchIdea}
              >
                New Ideas
              </GlassButton>
            </div>
          </div>

          {/* M3 Expressive Tonal Metric Strip (clean wrap on phones, single-line aligned at 1280px) */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="m3-card-tonal rounded-2xl px-3.5 sm:px-4 py-3">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                Shipped Builds
              </div>
              <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 font-display text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                <NumberFlow value={3} />
                <span className="text-[11px] sm:text-xs font-normal text-[var(--muted-foreground)] leading-snug">
                  Android · Hybrid · Web
                </span>
              </div>
            </div>

            <div className="m3-card-tonal rounded-2xl px-3.5 sm:px-4 py-3">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                Focus Window
              </div>
              <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 font-display text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                <span>4:00 AM</span>
                <span className="text-[11px] sm:text-xs font-normal text-[var(--muted-foreground)] leading-snug">
                  Night-owl cycle
                </span>
              </div>
            </div>

            <div className="m3-card-tonal rounded-2xl px-3.5 sm:px-4 py-3">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                Motion Spec
              </div>
              <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 font-display text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                <span>M3E + GL2</span>
                <span className="text-[11px] sm:text-xs font-normal text-[var(--muted-foreground)] leading-snug">
                  3D lenses
                </span>
              </div>
            </div>

            <div className="m3-card-tonal rounded-2xl px-3.5 sm:px-4 py-3">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                Collaborations
              </div>
              <div className="mt-1 flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-[var(--m3-primary)]">
                <Sparkles className="size-4 shrink-0" aria-hidden="true" />
                <span>Open to Ideas</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
