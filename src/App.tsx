import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { EthosAccordion } from './components/EthosAccordion';
import { LiquidGlassButton } from './components/LiquidGlassButton';
import { GlassSegmentedControl } from './components/LiquidGlassControls';
import { LiquidGlassDock } from './components/LiquidGlassDock';
import { LiquidGlassFilters } from './components/LiquidGlassFilters';
import { OpticalLab } from './components/OpticalLab';
import { ProjectDrawer } from './components/ProjectDrawer';
import { SlideToReveal } from './components/SlideToReveal';
import { WordmarkFooter } from './components/WordmarkFooter';
import { WorkLedger } from './components/WorkLedger';
import { OpticalProvider, useOptical, type HeroMaterialMode } from './context/OpticalContext';
import { SITE_META, type ProjectSlot } from './data/portfolio';

// Lazy-load Three.js so initial hero text & WebP plate render instantaneously
const HeroMonolith3D = lazy(() => import('./components/HeroMonolith3D'));

const HERO_MODE_OPTIONS: { value: HeroMaterialMode; label: string; id: string }[] = [
  { value: 'daylight', label: 'Daylight', id: 'hero-mode-daylight' },
  { value: 'prism', label: 'Prism', id: 'hero-mode-prism' },
  { value: 'obsidian', label: 'Obsidian', id: 'hero-mode-obsidian' },
];

function useIstClock() {
  const [time, setTime] = useState('--:--:-- IST');

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime('India · IST');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function PortfolioShell() {
  const istTime = useIstClock();
  const { heroMode, setHeroMode, refractionStrength, toastMessage } = useOptical();
  const [activeProject, setActiveProject] = useState<ProjectSlot | null>(null);

  return (
    <>
      <LiquidGlassFilters />
      <LiquidGlassDock istTime={istTime} />

      <main id="top">
        {/* =============================================================
            BAND 01: DAYLIGHT EDITORIAL HERO + INTERACTIVE 3D GLASS STAGE
            ============================================================= */}
        <section
          className="hero section-paper"
          data-nav-theme="light"
          aria-labelledby="hero-title"
        >
          <div className="container hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="hero-title" id="hero-title">
                Building <em className="serif-accent">quietly sharp</em> digital work &amp; 3D glass interfaces.
              </h1>
            </motion.div>

            <motion.div
              className="hero-aside"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero-summary">
                Personal space of <strong>{SITE_META.name}</strong>. Rebuilt with React, Framer Motion, Three.js optical 3D, and custom liquid glass across every interaction.
              </p>
              <div className="hero-actions">
                <LiquidGlassButton id="hero-cta-work" href="#work" variant="ink" size="md">
                  <span>Explore work</span>
                  <ArrowRight size={15} strokeWidth={1.8} />
                </LiquidGlassButton>
                <LiquidGlassButton id="hero-cta-lab" href="#lab" variant="daylight" size="md">
                  <Sparkles size={14} strokeWidth={1.8} />
                  <span>Optical lab</span>
                </LiquidGlassButton>
              </div>
            </motion.div>
          </div>

          {/* Interactive 3D Liquid Glass Hero Stage */}
          <motion.div
            className="container hero-stage-wrap"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={`hero-stage ${
                heroMode === 'obsidian'
                  ? 'is-obsidian-mode'
                  : heroMode === 'prism'
                    ? 'is-prism-mode'
                    : ''
              }`}
            >
              {/* Instant LCP WebP plate underneath & graceful fallback if WebGL disabled */}
              <img
                src="./assets/hero-monolith.webp"
                srcSet="./assets/hero-monolith-800.webp 800w, ./assets/hero-monolith.webp 1344w"
                sizes="(max-width: 720px) 100vw, 1300px"
                alt="Clear ribbed optical glass monolith resting on warm matte travertine stone"
                className="hero-backdrop-img"
                width={1344}
                height={756}
                fetchPriority="high"
              />

              {/* Interactive Three.js Refractive Sculpture */}
              <Suspense fallback={null}>
                <HeroMonolith3D mode={heroMode} refractionStrength={refractionStrength} />
              </Suspense>

              {/* Floating Liquid Glass Stage Controls */}
              <div className="hero-stage-hud">
                <div
                  className={`lg-surface hero-plate-pill ${
                    heroMode === 'obsidian' ? 'lg-obsidian' : 'lg-daylight'
                  }`}
                >
                  <span className="stage-dot" aria-hidden="true" />
                  <span className="mono-label">Drag to orbit · Interactive 3D Glass</span>
                </div>

                <GlassSegmentedControl
                  options={HERO_MODE_OPTIONS}
                  value={heroMode}
                  onChange={setHeroMode}
                  layoutId="hero-mode-lens"
                  tone={heroMode === 'obsidian' ? 'dark' : 'light'}
                  ariaLabel="Switch 3D glass material mode"
                />
              </div>
            </div>
          </motion.div>

          {/* Ruled Metadata Strip */}
          <div className="container hero-strip">
            <div className="strip-item">
              <span className="strip-key">Base</span>
              <span className="strip-val">{SITE_META.base}</span>
            </div>
            <div className="strip-item">
              <span className="strip-key">Local Time</span>
              <span className="strip-val mono-tabular" id="ist-clock">
                {istTime}
              </span>
            </div>
            <div className="strip-item">
              <span className="strip-key">Stack</span>
              <span className="strip-val">{SITE_META.focus}</span>
            </div>
            <div className="strip-item strip-item-right">
              <LiquidGlassButton id="hero-scroll-cue" href="#work" variant="daylight" size="sm">
                <span>Scroll to index</span>
                <ArrowDown size={13} />
              </LiquidGlassButton>
            </div>
          </div>
        </section>

        <WorkLedger onSelectProject={setActiveProject} />
        <OpticalLab />
        <EthosAccordion />
        <SlideToReveal />
      </main>

      <WordmarkFooter />

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelect={setActiveProject}
      />

      {/* Global Liquid Glass Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="global-toast"
            role="status"
            aria-live="polite"
            className="lg-surface lg-ice toast"
            initial={{ opacity: 0, x: '-50%', y: 18, scale: 0.94 }}
            animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
            exit={{ opacity: 0, x: '-50%', y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <span className="lg-content">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <OpticalProvider>
      <PortfolioShell />
    </OpticalProvider>
  );
}
