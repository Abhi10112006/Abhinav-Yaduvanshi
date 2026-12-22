import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { SITE_META } from '../data/portfolio';
import { LiquidGlassButton } from './LiquidGlassButton';

const NAV_ITEMS = [
  { id: 'work', num: '01', label: 'Work' },
  { id: 'lab', num: '02', label: 'Lab' },
  { id: 'about', num: '03', label: 'About' },
  { id: 'contact', num: '04', label: 'Contact' },
];

export function LiquidGlassDock({ istTime }: { istTime: string }) {
  const [isDark, setIsDark] = useState(false);
  const [activeId, setActiveId] = useState<string>('work');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme]'));

    function syncTheme() {
      const probeY = 66;
      let nextDark = false;
      let nextActive = 'work';

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          nextDark = sec.dataset.navTheme === 'dark';
          if (sec.id) nextActive = sec.id;
          break;
        }
      }

      setIsDark(nextDark);
      setActiveId(nextActive);
    }

    syncTheme();
    window.addEventListener('scroll', syncTheme, { passive: true });
    window.addEventListener('resize', syncTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncTheme);
      window.removeEventListener('resize', syncTheme);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  function trackGlare(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--gx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--gy', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  }

  return (
    <>
      {/* Razor-thin optical scroll progress hairline */}
      <motion.div className="scroll-progress-rail" style={{ scaleX: smoothProgress }} aria-hidden="true" />

      <header className="nav-shell">
        <motion.nav
          aria-label="Primary navigation"
          onMouseMove={trackGlare}
          className={`lg-surface glass-dock ${isDark ? 'lg-obsidian' : 'lg-daylight'}`}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#top" className="dock-brand lg-content" id="dock-brand" style={{ width: 'auto' }}>
            <span>{SITE_META.monogram}</span>
            <span className="brand-dot" aria-hidden="true" />
          </a>

          <ul className="dock-links lg-content" role="list" style={{ width: 'auto' }}>
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    id={`nav-link-${item.id}`}
                    href={`#${item.id}`}
                    className={`dock-link ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="dock-active-lens"
                        className={`dock-active-lens ${isDark ? 'is-dark' : 'is-light'}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="dock-cta-wrap lg-content" style={{ width: 'auto' }}>
            <LiquidGlassButton
              id="dock-cta"
              href="#contact"
              variant={isDark ? 'ice' : 'ink'}
              size="sm"
            >
              <span>Let’s talk</span>
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </LiquidGlassButton>
          </div>

          <div className="dock-menu-btn lg-content" style={{ width: 'auto' }}>
            <LiquidGlassButton
              id="mobile-menu-toggle"
              variant={isDark ? 'obsidian' : 'daylight'}
              size="icon"
              ariaLabel="Toggle navigation menu"
              ariaExpanded={menuOpen}
              ariaControls="mobile-overlay"
              magnetic={false}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </LiquidGlassButton>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-overlay"
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <motion.div
              className="mobile-overlay-inner"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mono-label mono-dark">Navigation</span>
              <ul className="mobile-links" role="list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="mobile-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-link-left">
                        <span className="mono-index">{item.num}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight size={20} strokeWidth={1.4} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mobile-overlay-meta">
                <span className="mono-label mono-dark">India · IST</span>
                <span className="mono-label mono-dark mono-tabular">{istTime}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
