import { useEffect, useRef } from 'react';

/**
 * Material 3 Expressive Sinusoidal Wavy Divider / Focus Progress Wave
 * Inspired directly by Google M3 Expressive wavy indicators and Abhinav's Pomoelo wavy timer.
 * Animates gently at 60fps when visible and freezes cleanly under reduced motion or offscreen.
 */
export function M3WavyDivider({
  accentHex = '#3291FF',
  height = 24,
  amplitude = 4.5,
  frequency = 0.042,
  className = '',
}: {
  accentHex?: string;
  height?: number;
  amplitude?: number;
  frequency?: number;
  className?: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    const svgEl = svgRef.current;
    if (!pathEl || !svgEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phase = 0;
    let visible = false;
    let rafId: number | null = null;

    const buildPath = (p: number) => {
      const w = 600;
      const mid = height / 2;
      let d = `M 0 ${mid.toFixed(2)}`;
      for (let x = 0; x <= w; x += 6) {
        const y = mid + Math.sin(x * frequency + p) * amplitude;
        d += ` L ${x} ${y.toFixed(2)}`;
      }
      pathEl.setAttribute('d', d);
    };

    const tick = () => {
      if (!visible || document.hidden || reduced) {
        rafId = null;
        return;
      }
      phase += 0.032;
      buildPath(phase);
      rafId = requestAnimationFrame(tick);
    };

    buildPath(0);

    const obs = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !reduced && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(svgEl);

    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [amplitude, frequency, height]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 600 ${height}`}
      preserveAspectRatio="none"
      className={`w-full overflow-visible ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        fill="none"
        stroke={accentHex}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * Circular Material 3 Expressive Wavy Ring — used inside the interactive Pomoelo preview
 */
export function M3WavyRing({
  progress = 0.72,
  size = 112,
  color = '#FF6B4A',
  active = true,
}: {
  progress?: number;
  size?: number;
  color?: string;
  active?: boolean;
}) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phase = 0;
    let raf: number | null = null;

    const draw = (p: number) => {
      const cx = size / 2;
      const cy = size / 2;
      const baseR = size * 0.39;
      const waveAmp = active ? 2.6 : 0;
      const maxAngle = Math.PI * 2 * Math.max(0.05, Math.min(1, progress));
      const steps = 96;
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const angle = -Math.PI / 2 + t * maxAngle;
        const r = baseR + Math.sin(angle * 10 + p) * waveAmp;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        d += i === 0 ? `M ${x.toFixed(2)} ${y.toFixed(2)}` : ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
      }
      el.setAttribute('d', d);
    };

    draw(0);
    if (!active || reduced) return;

    const step = () => {
      if (!document.hidden) {
        phase += 0.055;
        draw(phase);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active, progress, size]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size * 0.39}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="4"
      />
      <path
        ref={pathRef}
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
