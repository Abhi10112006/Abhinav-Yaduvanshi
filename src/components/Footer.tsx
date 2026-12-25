import { ArrowUp } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass';
import { PROFILE } from '@/data/profile';
import { M3WavyDivider } from './M3WavyProgress';

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-3 pt-4 pb-12 sm:px-6">
      <div className="mb-6">
        <M3WavyDivider accentHex="#3291FF" height={22} amplitude={3.6} />
      </div>

      <div className="m3-card-tonal px-5 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={PROFILE.avatarSmall}
            alt="Abhinav emblem"
            className="size-9 rounded-full bg-white p-0.5 object-contain ring-1 ring-black/10 dark:ring-white/20"
            width={36}
            height={36}
          />
          <div>
            <div className="font-display text-sm font-bold text-[var(--foreground)]">
              {PROFILE.name}
            </div>
            <div className="text-xs text-[var(--muted-foreground)]">
              Material 3 Expressive × WebGL2 Liquid Glass · Built with React &amp; late-night curiosity
            </div>
          </div>
        </div>

        <GlassButton
          size="md"
          material="clear"
          icon={<ArrowUp />}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top
        </GlassButton>
      </div>
    </footer>
  );
}
