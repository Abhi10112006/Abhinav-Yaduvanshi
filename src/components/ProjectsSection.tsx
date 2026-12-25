import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, ExternalLink, Layers, Lightbulb, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  GlassButton,
  GlassTabs,
  type GlassTabOption,
} from '@/components/liquid-glass';
import { M3_MOTION } from '@/lib/m3Motion';
import { PROJECTS, type ProjectItem, type ProjectKind } from '@/data/profile';
import { ProjectVisualPreview } from './ProjectVisualPreview';

type FilterKind = 'all' | ProjectKind;

const FILTER_OPTIONS: readonly GlassTabOption<FilterKind>[] = [
  { value: 'all', label: 'All' },
  { value: 'android', label: 'Android' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'web', label: 'Web' },
];

export function ProjectsSection({
  onInspectProject,
  onPitchForProject,
}: {
  onInspectProject: (project: ProjectItem) => void;
  onPitchForProject: (projectLabel: string) => void;
}) {
  const [filter, setFilter] = useState<FilterKind>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-14">
      {/* Header + WebGL2 Traveling Lens Filter (no overflow wrapper -> zero scrollbars) */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[var(--m3-primary)]">
            <Layers className="size-3.5" aria-hidden="true" />
            <span>01 · Shipped Builds</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
            Real apps across <span className="font-serif-accent text-[1.15em] text-[var(--m3-primary)]">Android &amp; Web</span>.
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted-foreground)] max-w-[58ch]">
            Every build is open-source on GitHub — and I’m open to new ideas, feature pitches, or collaborating on brand-new projects.
          </p>
        </div>

        <div className="self-start sm:self-end shrink-0">
          <GlassTabs
            aria-label="Filter projects by platform"
            size="sm"
            value={filter}
            onValueChange={setFilter}
            options={FILTER_OPTIONS}
          />
        </div>
      </div>

      {/* M3 Expressive Bento Showcase Cards */}
      <motion.div layout className="space-y-6">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ ...M3_MOTION.defaultSpatial, delay: idx * 0.04 }}
              className="m3-card relative overflow-hidden p-4 sm:p-6 md:p-7"
            >
              {/* Subtle tonal gradient wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradientClass} opacity-65`}
              />

              <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {/* Left Content Column */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--muted-foreground)]">
                      {project.index}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-mono-tabular font-semibold"
                      style={{
                        backgroundColor: `${project.accentHex}22`,
                        color: project.accentHex,
                      }}
                    >
                      {project.badgeWord}
                    </span>
                    <span className="rounded-full bg-[var(--m3-surface-container-high)] px-3 py-1 text-xs font-medium text-[var(--foreground)]">
                      {project.kindLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-[var(--m3-primary)]">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {project.summary}
                  </p>

                  {/* Highlight Chips */}
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--foreground)]/88">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 size-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: project.accentHex }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Explicit Status Notice (e.g. Ledger legacy web note) */}
                  {project.statusNote && (
                    <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                      <strong>Web status:</strong> {project.statusNote}
                    </div>
                  )}

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--m3-outline-variant)] bg-[var(--m3-surface-container-low)]/80 px-2.5 py-1 text-[11px] font-mono-tabular text-[var(--muted-foreground)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Uniform 40px (size="md") Liquid Glass Action Bar, spaced >= 8px (gap-2.5) */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <GlassButton
                      size="md"
                      material="tinted"
                      tempo="quick"
                      icon={<Sparkles />}
                      onClick={() => onInspectProject(project)}
                      className="bg-[#2563EB] text-white"
                    >
                      Deep Dive
                    </GlassButton>

                    {project.links.map((lnk) => (
                      <GlassButton
                        key={lnk.href}
                        size="md"
                        material="clear"
                        tempo="quick"
                        asChild
                        icon={
                          lnk.label.includes('APK') ? (
                            <Download />
                          ) : lnk.label.includes('Web') ? (
                            <ExternalLink />
                          ) : (
                            <ArrowUpRight />
                          )
                        }
                        iconPosition="end"
                      >
                        <a href={lnk.href} target="_blank" rel="noopener noreferrer">
                          {lnk.label}
                        </a>
                      </GlassButton>
                    ))}

                    <GlassButton
                      size="md"
                      material="clear"
                      tempo="quick"
                      icon={<Lightbulb />}
                      onClick={() => onPitchForProject(project.name)}
                    >
                      Pitch Idea
                    </GlassButton>
                  </div>
                </div>

                {/* Right Interactive Device UI Preview Column */}
                <div className="lg:col-span-5 space-y-3">
                  <ProjectVisualPreview projectId={project.id} />
                  <p className="px-1 text-xs text-[var(--muted-foreground)] flex items-start gap-1.5">
                    <Lightbulb className="size-3.5 shrink-0 mt-0.5 text-[var(--m3-tertiary)]" aria-hidden="true" />
                    <span>{project.ideaPrompt}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
