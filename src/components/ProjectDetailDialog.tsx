import { ArrowUpRight, Lightbulb } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import type { ProjectItem } from '@/data/profile';
import { ProjectVisualPreview } from './ProjectVisualPreview';

/**
 * WebGL2 Liquid Glass modal pane following exact Liquid Glass dialog anatomy:
 * - GlassDialogContent is NEVER a scroll container itself
 * - GlassDialogTitle + GlassDialogDescription sit directly inside GlassDialogContent
 * - Long content scrolls inside its own `min-h-0 flex-1 overflow-y-auto` container
 * - GlassDialogFooter stays pinned inside `max-h-[84dvh]` with working Close button
 */
export function ProjectDetailDialog({
  project,
  onClose,
  onPitchIdea,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onPitchIdea: (projectName: string) => void;
}) {
  return (
    <GlassDialog
      open={Boolean(project)}
      onOpenChange={(open: boolean) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent className="w-[min(34rem,calc(100%-1.5rem))] max-h-[84dvh]">
        {project && (
          <>
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--m3-primary)]">
              {project.index} · {project.kindLabel}
            </div>

            <GlassDialogTitle className="text-xl sm:text-2xl font-display font-bold">
              {project.repoName}
            </GlassDialogTitle>

            <GlassDialogDescription className="text-sm leading-relaxed">
              {project.deepDive}
            </GlassDialogDescription>

            <div className="min-h-0 flex-1 overflow-y-auto space-y-4 pr-1">
              <ProjectVisualPreview projectId={project.id} />

              <div className="space-y-2">
                <div className="text-xs font-mono-tabular uppercase tracking-wider text-[var(--muted-foreground)]">
                  Key Architecture &amp; Features
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--foreground)]/90">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 size-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.statusNote && (
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
                  {project.statusNote}
                </div>
              )}
            </div>

            <GlassDialogFooter>
              <GlassDialogClose variant="quiet" onClick={onClose}>
                Close
              </GlassDialogClose>

              <GlassButton
                size="lg"
                material="clear"
                icon={<Lightbulb />}
                onClick={() => {
                  const name = project.name;
                  onClose();
                  onPitchIdea(name);
                }}
              >
                Pitch Idea
              </GlassButton>

              <GlassButton
                size="lg"
                material="tinted"
                asChild
                icon={<ArrowUpRight />}
                iconPosition="end"
                className="bg-[#2563EB] text-white"
              >
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  Open Repo
                </a>
              </GlassButton>
            </GlassDialogFooter>
          </>
        )}
      </GlassDialogContent>
    </GlassDialog>
  );
}
