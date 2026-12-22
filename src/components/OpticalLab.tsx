import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import { useOptical, type HeroMaterialMode } from '../context/OpticalContext';
import { LAB_CARDS, type LabCardItem } from '../data/portfolio';
import { CausticShaderCanvas } from './CausticShaderCanvas';
import { LiquidGlassButton } from './LiquidGlassButton';
import { GlassSegmentedControl, GlassSlider, GlassSwitch } from './LiquidGlassControls';

function OpticalTiltCard({ card, index }: { card: LabCardItem; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 260, damping: 24, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useTransform(sx, [-1, 1], [-7.5, 7.5]);
  const rotateX = useTransform(sy, [-1, 1], [7.5, -7.5]);

  function onMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    el.style.setProperty('--gx', `${((rx / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((ry / rect.height) * 100).toFixed(1)}%`);
    mx.set((rx / rect.width - 0.5) * 2);
    my.set((ry / rect.height - 0.5) * 2);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.article
      ref={ref}
      id={card.id}
      className="lg-surface lg-obsidian optical-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="optical-card-inner">
        <div className="optical-card-media">
          <img
            src={card.image}
            srcSet={`${card.image800} 800w, ${card.image} 1344w`}
            sizes="(max-width: 960px) 100vw, 400px"
            alt={card.alt}
            width={1344}
            height={756}
            decoding="async"
          />
        </div>
        <div className="optical-card-body">
          <div className="optical-card-top">
            <span className="mono-label mono-dark">{card.label}</span>
            <span className="optical-dot" aria-hidden="true" />
          </div>
          <h3 className="optical-card-title">{card.title}</h3>
          <p className="optical-card-desc">{card.description}</p>
        </div>
      </div>
    </motion.article>
  );
}

const MODE_OPTIONS: { value: HeroMaterialMode; label: string; id: string }[] = [
  { value: 'daylight', label: 'Daylight', id: 'lab-mode-daylight' },
  { value: 'prism', label: 'Prism', id: 'lab-mode-prism' },
  { value: 'obsidian', label: 'Obsidian', id: 'lab-mode-obsidian' },
];

export function OpticalLab() {
  const {
    blurPx,
    setBlurPx,
    refractionStrength,
    setRefractionStrength,
    causticsEnabled,
    setCausticsEnabled,
    heroMode,
    setHeroMode,
    showToast,
  } = useOptical();

  function resetOptics() {
    setBlurPx(22);
    setRefractionStrength(100);
    setCausticsEnabled(true);
    setHeroMode('daylight');
    showToast('Optical defaults restored');
  }

  return (
    <section
      className="lab section-obsidian"
      id="lab"
      data-nav-theme="dark"
      aria-labelledby="lab-title"
    >
      <CausticShaderCanvas />

      <div className="container lab-content">
        <div className="section-head">
          <div className="section-head-left">
            <span className="section-index section-index-dark">02 / Optical Lab</span>
            <h2 className="section-title" id="lab-title">
              Built to feel <em className="serif-accent">physical</em> in 3D.
            </h2>
          </div>
          <p className="lab-aside">
            A smoked obsidian chamber running a live WebGL caustic shader, multi-depth tilt glass plates, and real-time controls that tune every glass surface on this page.
          </p>
        </div>

        <div className="glass-grid">
          {LAB_CARDS.map((card, i) => (
            <OpticalTiltCard key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Live Interactive Liquid Glass Bench */}
        <motion.div
          className="lg-surface lg-obsidian glass-playground"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="playground-grid">
            <div className="playground-info">
              <span className="mono-label mono-dark">Interactive Material Bench</span>
              <h3 className="playground-title">
                Tune the <em className="serif-accent">liquid glass</em> live.
              </h3>
              <p className="playground-desc">
                Adjust blur, refraction intensity, caustics, and hero 3D material presets — every button, dock, drawer, and lens updates instantaneously.
              </p>
            </div>

            <div className="playground-controls">
              <GlassSlider
                id="slider-blur"
                label="Glass Blur"
                value={blurPx}
                min={6}
                max={36}
                unit="px"
                onChange={setBlurPx}
              />

              <GlassSlider
                id="slider-refraction"
                label="Refraction"
                value={refractionStrength}
                min={20}
                max={140}
                unit="%"
                onChange={setRefractionStrength}
              />

              <div className="playground-row-full">
                <div className="switch-row">
                  <GlassSwitch
                    id="switch-caustics"
                    checked={causticsEnabled}
                    onChange={setCausticsEnabled}
                    ariaLabel="Toggle caustic shader animation"
                  />
                  <span className="mono-label mono-dark">
                    Caustics {causticsEnabled ? 'On' : 'Paused'}
                  </span>
                </div>

                <GlassSegmentedControl
                  options={MODE_OPTIONS}
                  value={heroMode}
                  onChange={setHeroMode}
                  layoutId="lab-hero-mode-lens"
                  tone="dark"
                  ariaLabel="Switch hero 3D glass material"
                />

                <div className="playground-actions">
                  <LiquidGlassButton
                    id="btn-reset-optics"
                    variant="obsidian"
                    size="sm"
                    onClick={resetOptics}
                  >
                    <RotateCcw size={13} />
                    <span>Reset</span>
                  </LiquidGlassButton>
                  <LiquidGlassButton
                    id="btn-preview-toast"
                    variant="ice"
                    size="sm"
                    onClick={() => showToast(`Optics: ${blurPx}px blur · ${refractionStrength}% refraction`)}
                  >
                    <Sparkles size={13} />
                    <span>Inspect</span>
                  </LiquidGlassButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
