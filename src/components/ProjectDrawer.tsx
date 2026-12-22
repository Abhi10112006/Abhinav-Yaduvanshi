import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROJECTS, type ProjectSlot } from '../data/portfolio';
import { LiquidGlassButton } from './LiquidGlassButton';
import { GlassBadge } from './LiquidGlassControls';

interface ProjectDrawerProps {
  project: ProjectSlot | null;
  onClose: () => void;
  onSelect: (next: ProjectSlot) => void;
}

export function ProjectDrawer({ project, onClose, onSelect }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="project-drawer"
            initial={{ x: '108%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '108%', opacity: 0.8 }}
            transition={{ type: 'spring', stiffness: 310, damping: 32, mass: 0.8 }}
          >
            <div className="drawer-head">
              <span className="mono-label">
                Slot {project.num} — {project.categoryLabel}
              </span>
              <LiquidGlassButton
                id="drawer-close"
                variant="daylight"
                size="sm"
                onClick={onClose}
                ariaLabel="Close project drawer"
              >
                <span>Close</span>
                <X size={14} strokeWidth={1.8} />
              </LiquidGlassButton>
            </div>

            <div className="drawer-media">
              <img
                src={project.image}
                srcSet={`${project.image800} 800w, ${project.image} 1344w`}
                sizes="(max-width: 600px) 100vw, 520px"
                alt={project.alt}
                width={1344}
                height={756}
              />
            </div>

            <div>
              <h2 className="drawer-title" id="drawer-title">
                {project.title}
              </h2>
              <div className="drawer-tags">
                {project.tags.map((tag) => (
                  <GlassBadge key={tag} tone="light">
                    {tag}
                  </GlassBadge>
                ))}
              </div>
              <p className="drawer-desc">{project.description}</p>
              <div className="drawer-specs">
                {project.specs.map(([k, v]) => (
                  <div className="drawer-spec-row" key={k}>
                    <span className="drawer-spec-key">{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-nav">
              {prevProject && (
                <LiquidGlassButton
                  variant="daylight"
                  size="sm"
                  onClick={() => onSelect(prevProject)}
                >
                  <ArrowLeft size={14} />
                  <span>Prev Slot</span>
                </LiquidGlassButton>
              )}
              {nextProject && (
                <LiquidGlassButton
                  variant="ink"
                  size="sm"
                  onClick={() => onSelect(nextProject)}
                >
                  <span>Next Slot</span>
                  <ArrowRight size={14} />
                </LiquidGlassButton>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
