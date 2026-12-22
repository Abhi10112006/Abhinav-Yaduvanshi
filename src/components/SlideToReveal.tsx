import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useOptical } from '../context/OpticalContext';
import { SITE_META } from '../data/portfolio';
import { LiquidGlassButton } from './LiquidGlassButton';

export function SlideToReveal() {
  const { showToast } = useOptical();
  const trackRef = useRef<HTMLDivElement>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [maxDrag, setMaxDrag] = useState(320);

  const x = useMotionValue(0);
  const fillWidth = useTransform(x, (val) => val + 58);
  const labelOpacity = useTransform(x, [0, 140], [1, 0]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setMaxDrag(Math.max(120, trackRef.current.clientWidth - 66));
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  function completeUnlock() {
    setUnlocked(true);
    showToast('Direct contact unlocked');
  }

  function handleDragEnd() {
    if (x.get() >= maxDrag * 0.78) {
      animate(x, maxDrag, { duration: 0.16 });
      window.setTimeout(completeUnlock, 110);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 420, damping: 28 });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      showToast('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Select email to copy');
    }
  }

  return (
    <section
      className="contact section-obsidian"
      id="contact"
      data-nav-theme="dark"
      aria-labelledby="contact-title"
    >
      <div className="container contact-inner">
        <span className="section-index section-index-dark">04 / Contact</span>
        <motion.h2
          className="contact-title"
          id="contact-title"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Ready to build something <em className="serif-accent">worth keeping</em>.
        </motion.h2>
        <p className="contact-subtitle">
          Have a project, collaboration, or idea in mind? Slide the glass control below to unlock direct contact, or reach out through GitHub and socials.
        </p>

        <div className="cta-panel">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div
                key="slider"
                ref={trackRef}
                className="lg-surface lg-obsidian slide-track"
                role="group"
                aria-label="Slide to reveal email contact"
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <motion.div className="slide-fill" style={{ width: fillWidth }} aria-hidden="true" />
                <motion.span className="slide-label" style={{ opacity: labelOpacity }}>
                  Slide to reveal contact →
                </motion.span>
                <motion.button
                  id="slide-thumb"
                  type="button"
                  className="slide-thumb"
                  aria-label="Drag right or press Enter to reveal contact email"
                  style={{ x }}
                  drag="x"
                  dragConstraints={{ left: 0, right: maxDrag }}
                  dragElastic={0.04}
                  dragMomentum={false}
                  onDragEnd={handleDragEnd}
                  whileTap={{ scale: 0.94 }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      completeUnlock();
                    }
                  }}
                >
                  <ArrowRight size={19} strokeWidth={1.9} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                className="lg-surface lg-obsidian revealed-card"
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              >
                <div className="revealed-card-inner">
                  <span className="mono-label mono-dark">Direct Email</span>
                  <div className="revealed-row">
                    <a href={`mailto:${SITE_META.email}`} className="email-link" id="email-link">
                      {SITE_META.email}
                    </a>
                    <LiquidGlassButton
                      id="copy-email-btn"
                      variant="ice"
                      size="sm"
                      onClick={copyEmail}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </LiquidGlassButton>
                  </div>
                  <p className="revealed-note">
                    Update this placeholder inside src/data/portfolio.ts with your real email address.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="social-strip">
          <LiquidGlassButton
            id="social-github"
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="obsidian"
            size="sm"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </LiquidGlassButton>

          <LiquidGlassButton id="social-linkedin" href="#contact" variant="obsidian" size="sm">
            <span>LinkedIn (add link)</span>
          </LiquidGlassButton>

          <LiquidGlassButton id="social-x" href="#contact" variant="obsidian" size="sm">
            <span>X / Twitter (add link)</span>
          </LiquidGlassButton>
        </div>
      </div>
    </section>
  );
}
