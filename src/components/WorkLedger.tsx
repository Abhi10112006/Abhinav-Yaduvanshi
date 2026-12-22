import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectSlot } from '../data/portfolio';
import { GlassBadge, GlassSegmentedControl } from './LiquidGlassControls';
import { LiquidGlassButton } from './LiquidGlassButton';

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string; id: string }[] = [
  { value: 'all', label: 'All', id: 'filter-all' },
  { value: 'engineering', label: 'Engineering', id: 'filter-engineering' },
  { value: 'interactive', label: 'Interactive', id: 'filter-interactive' },
  { value: 'design', label: 'Design', id: 'filter-design' },
];

export function WorkLedger({ onSelectProject }: { onSelectProject: (p: ProjectSlot) => void }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [hovered, setHovered] = useState<ProjectSlot | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.4 });
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.4 });

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  function handleRowMove(e: MouseEvent<HTMLElement>) {
    rawX.set(e.clientX + 28);
    rawY.set(e.clientY - 110);
  }

  return (
    <section className="work section-paper" id="work" data-nav-theme="light" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head-left">
            <span className="section-index">01 / Selected Index</span>
            <h2 className="section-title" id="work-title">
              Curated slots for <em className="serif-accent">real work</em>.
            </h2>
          </div>

          <GlassSegmentedControl
            options={FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
            layoutId="work-filter-lens"
            tone="light"
            ariaLabel="Filter projects by discipline"
          />
        </div>

        <p className="work-intro">
          Clean architecture engineered for upcoming case studies. Hover any row to inspect the optical plate in 3D, or click to launch its Liquid Glass drawer.
        </p>

        <motion.div className="work-ledger" role="list" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="work-row"
                role="listitem"
                tabIndex={0}
                onMouseEnter={(e) => {
                  setHovered(project);
                  handleRowMove(e);
                }}
                onMouseMove={handleRowMove}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <div className="work-row-num mono-tabular">{project.num}</div>
                <div>
                  <h3 className="work-row-title">{project.title}</h3>
                  <p className="work-row-desc">{project.shortDesc}</p>
                </div>
                <div className="work-row-meta">
                  <GlassBadge tone="light">{project.categoryLabel}</GlassBadge>
                  <span className="mono-tabular work-year">{project.year}</span>
                  <LiquidGlassButton
                    variant="daylight"
                    size="icon"
                    ariaLabel={`Inspect ${project.title}`}
                    magnetic={false}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                  >
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </LiquidGlassButton>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Floating 3D Liquid Glass Hover Preview Frame */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="hover-preview"
            className="hover-preview"
            style={{ x: previewX, y: previewY }}
            initial={{ opacity: 0, scale: 0.86, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <img src={hovered.image800} alt="" width={800} height={450} decoding="async" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
