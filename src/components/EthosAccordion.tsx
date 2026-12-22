import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import { CAPABILITIES } from '../data/portfolio';
import { GlassBadge } from './LiquidGlassControls';

export function EthosAccordion() {
  const [openCode, setOpenCode] = useState<string>('A');
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 50%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32 });

  return (
    <section
      ref={sectionRef}
      className="about section-paper"
      id="about"
      data-nav-theme="light"
      aria-labelledby="about-title"
    >
      <div className="container about-grid">
        <div className="about-sticky">
          <span className="section-index">03 / Ethos</span>
          <h2 className="section-title" id="about-title">
            Less template, <em className="serif-accent">more craft</em>.
          </h2>
          <p className="about-lead">
            Every surface on this site balances calm editorial reading rhythm with engineered 3D glass tactility — zero visual clutter, zero wasted frames.
          </p>
          <div className="ethos-progress" aria-hidden="true">
            <motion.div className="ethos-progress-fill" style={{ scaleX }} />
          </div>
        </div>

        <div className="accordion-list">
          {CAPABILITIES.map((item) => {
            const isOpen = openCode === item.code;
            return (
              <motion.div
                key={item.code}
                className="lg-surface lg-daylight accordion-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  id={`accordion-trigger-${item.code}`}
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${item.code}`}
                  onClick={() => setOpenCode(isOpen ? '' : item.code)}
                >
                  <span className="mono-index">{item.code}</span>
                  <span className="accordion-title">{item.title}</span>
                  <motion.span
                    className="accordion-chevron"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  >
                    <ChevronDown size={16} strokeWidth={1.8} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`accordion-panel-${item.code}`}
                      role="region"
                      aria-labelledby={`accordion-trigger-${item.code}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="accordion-body-inner">
                        <p className="accordion-desc">{item.description}</p>
                        <div className="accordion-pills">
                          {item.pills.map((pill) => (
                            <GlassBadge key={pill} tone="light">
                              {pill}
                            </GlassBadge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
