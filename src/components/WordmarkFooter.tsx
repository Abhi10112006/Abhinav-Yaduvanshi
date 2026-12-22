import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import { SITE_META } from '../data/portfolio';
import { LiquidGlassButton } from './LiquidGlassButton';

export function WordmarkFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [34, 0]);

  function trackWordmark(e: MouseEvent<HTMLElement>) {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--wx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--wy', `${e.clientY - rect.top}px`);
  }

  return (
    <footer
      ref={footerRef}
      className="site-footer section-obsidian"
      data-nav-theme="dark"
      onMouseMove={trackWordmark}
    >
      <motion.div ref={wordmarkRef} className="wordmark-bleed" style={{ y }} aria-hidden="true">
        ABHINAV
      </motion.div>

      <div className="container footer-bar">
        <span className="mono-label mono-dark">© 2026 {SITE_META.name}</span>
        <span className="mono-label mono-dark">Refractive Daylight Monograph · v2</span>
        <LiquidGlassButton id="back-to-top" href="#top" variant="obsidian" size="sm">
          <span>Back to top</span>
          <ArrowUp size={13} />
        </LiquidGlassButton>
      </div>
    </footer>
  );
}
