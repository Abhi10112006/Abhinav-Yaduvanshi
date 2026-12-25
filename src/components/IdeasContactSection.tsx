import { ArrowUpRight, Check, Lightbulb, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GlassButton,
  GlassSlideToConfirm,
  GlassTabs,
  type GlassTabOption,
} from '@/components/liquid-glass';
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import { toast } from '@/components/liquid-glass/glass-toast';
import { COLLAB_IDEAS, PROFILE } from '@/data/profile';
import { GitHubBrandIcon, InstagramBrandIcon, XBrandIcon } from './SocialIcons';

type PitchTarget = 'New Project' | 'Pomoelo' | "Abhi's Ledger" | 'Daily Tasks';

const PITCH_TARGETS: readonly GlassTabOption<PitchTarget>[] = [
  { value: 'New Project', label: 'New' },
  { value: 'Pomoelo', label: 'Pomoelo' },
  { value: "Abhi's Ledger", label: 'Ledger' },
  { value: 'Daily Tasks', label: 'Tasks' },
];

function copyWithTimeout(text: string): Promise<boolean> {
  const fallbackCopy = () => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  if (!navigator.clipboard?.writeText) {
    return Promise.resolve(fallbackCopy());
  }

  return Promise.race([
    navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy()),
    new Promise<boolean>((resolve) => {
      window.setTimeout(() => resolve(fallbackCopy()), 220);
    }),
  ]);
}

export function IdeasContactSection({ preselectedTarget }: { preselectedTarget?: string }) {
  const [target, setTarget] = useState<PitchTarget>('New Project');
  const [ideaText, setIdeaText] = useState('');
  const [pitchedReady, setPitchedReady] = useState(false);

  useEffect(() => {
    if (!preselectedTarget) return;
    if (preselectedTarget.includes('Pomoelo')) setTarget('Pomoelo');
    else if (preselectedTarget.includes('Ledger')) setTarget("Abhi's Ledger");
    else if (preselectedTarget.includes('Daily Tasks')) setTarget('Daily Tasks');
    else setTarget('New Project');
  }, [preselectedTarget]);

  async function handleConfirmPitch() {
    const cleanNote =
      ideaText.trim() || `Hey Abhinav! I have an idea to collaborate on ${target}.`;
    const formatted = `[${target}] ${cleanNote} — via abhinavyaduvanshi`;
    await copyWithTimeout(formatted);
    setPitchedReady(true);
    toast.success('Idea brief copied!', {
      description: `Ready to share on X (@Abhinav_1289Y) for ${target}.`,
    });
  }

  const tweetShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `Hey @Abhinav_1289Y — ${ideaText.trim() || `got a fresh idea for ${target}!`}`
  )}`;

  return (
    <section id="ideas" className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14">
      <div className="space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[var(--m3-primary)]">
          <Lightbulb className="size-3.5" aria-hidden="true" />
          <span>03 · Open for Ideas &amp; Socials</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
          Have an idea for a <span className="font-serif-accent text-[1.15em] text-[var(--m3-primary)]">build or feature</span>?
        </h2>
        <p className="text-sm sm:text-base text-[var(--muted-foreground)] max-w-[60ch]">
          I’m always open to new ideas — whether improving <strong>Pomoelo</strong>, refreshing <strong>Ledger’s</strong> landing page, expanding <strong>NEET Daily Tasks</strong>, or vibecoding a fresh project from scratch.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Liquid Glass Idea Pitch Studio */}
        <div className="lg:col-span-7 m3-card p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[var(--foreground)]">
              Pitch an Idea
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-mono-tabular font-semibold text-emerald-600 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Open to Ideas
            </span>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)] block">
              1. Pick a project or start fresh
            </span>
            <div>
              <GlassTabs
                aria-label="Select project for idea pitch"
                size="sm"
                value={target}
                onValueChange={(next) => {
                  setTarget(next);
                  setPitchedReady(false);
                }}
                options={PITCH_TARGETS}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="idea-pitch-input"
              className="text-xs font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)] block"
            >
              2. Drop your idea or feature spark
            </label>
            <GlassInput
              id="idea-pitch-input"
              size="lg"
              value={ideaText}
              onValueChange={(val: string) => {
                setIdeaText(val);
                setPitchedReady(false);
              }}
              placeholder={`Suggest a feature for ${target} or pitch a brand-new app...`}
              start={<Sparkles className="size-4 text-[var(--m3-primary)]" />}
              className="w-full"
            />

            {/* Quick Idea Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'New cinema / astro app idea',
                'Ambient sounds for Pomoelo',
                'Modern landing for Ledger',
                'Study heatmap for Daily Tasks',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setIdeaText(chip);
                    setPitchedReady(false);
                  }}
                  className="rounded-full border border-[var(--m3-outline-variant)] bg-[var(--m3-surface-container)] px-3 py-1 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--m3-outline)] transition-colors cursor-pointer"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Slide-to-Confirm Liquid Glass Action (resolves reliably via 220ms clipboard race) */}
          <div className="space-y-3 pt-1">
            <GlassSlideToConfirm
              size="lg"
              fillClassName="bg-[#2563EB] text-white"
              pendingLabel="Packaging"
              successLabel="Copied to Clipboard"
              resetAfter={3200}
              onConfirm={handleConfirmPitch}
            >
              Slide to copy &amp; pitch idea
            </GlassSlideToConfirm>

            {pitchedReady && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-200">
                <span className="flex items-center gap-1.5 font-medium">
                  <Check className="size-4" />
                  Pitch brief copied — send it directly on X or open a GitHub issue!
                </span>
                <GlassButton
                  size="sm"
                  material="tinted"
                  asChild
                  icon={<ArrowUpRight />}
                  iconPosition="end"
                  className="bg-[#2563EB] text-white"
                >
                  <a href={tweetShareUrl} target="_blank" rel="noopener noreferrer">
                    Post to @Abhinav_1289Y
                  </a>
                </GlassButton>
              </div>
            )}
          </div>
        </div>

        {/* Right: WebGL2 GlassAccordion (uniform w-full tiles) + Real Socials */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <GlassAccordion variant="tiles" defaultValue={['idea-new']} className="w-full">
            <GlassAccordionList className="w-full items-stretch">
              {COLLAB_IDEAS.map((item) => (
                <GlassAccordionItem key={item.id} value={item.id} className="w-full">
                  <GlassAccordionTrigger>
                    <span className="flex items-center justify-between gap-2 w-full pr-2">
                      <span className="text-sm font-semibold text-left">{item.title}</span>
                      <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[var(--m3-primary)] shrink-0">
                        {item.tag}
                      </span>
                    </span>
                  </GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {item.summary}
                    </p>
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordionList>
          </GlassAccordion>

          {/* Verified Social Connections */}
          <div className="m3-card-tonal p-5 space-y-3">
            <div className="text-xs font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
              Connect Elsewhere
            </div>

            <div className="flex flex-wrap gap-2.5">
              <GlassButton
                size="md"
                material="tinted"
                asChild
                icon={<XBrandIcon />}
                className="bg-[#2563EB] text-white"
              >
                <a href={PROFILE.socials.twitter.url} target="_blank" rel="noopener noreferrer">
                  {PROFILE.socials.twitter.handle}
                </a>
              </GlassButton>

              <GlassButton
                size="md"
                material="clear"
                asChild
                icon={<GitHubBrandIcon />}
              >
                <a href={PROFILE.socials.github.url} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </GlassButton>

              <GlassButton
                size="md"
                material="clear"
                asChild
                icon={<InstagramBrandIcon />}
              >
                <a href={PROFILE.socials.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </GlassButton>
            </div>

            <p className="text-xs text-[var(--muted-foreground)] pt-1">
              <strong>LinkedIn:</strong> {PROFILE.socials.linkedin.status}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
