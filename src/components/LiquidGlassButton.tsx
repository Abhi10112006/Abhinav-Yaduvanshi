import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type MouseEvent, type ReactNode } from 'react';

export type GlassVariant = 'daylight' | 'obsidian' | 'ink' | 'ice' | 'vermilion';
export type GlassSize = 'sm' | 'md' | 'lg' | 'icon';

interface BaseProps {
  variant?: GlassVariant;
  size?: GlassSize;
  magnetic?: boolean;
  refract?: boolean;
  className?: string;
  children: ReactNode;
  id?: string;
  ariaLabel?: string;
}

interface ButtonModeProps extends BaseProps {
  href?: undefined;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaExpanded?: boolean;
  ariaControls?: string;
}

interface LinkModeProps extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export type LiquidGlassButtonProps = ButtonModeProps | LinkModeProps;

/**
 * Tactile 3D Liquid Glass button/link featuring:
 * - Pointer-tracked caustic glare (--gx / --gy)
 * - Subtle spring-damped 3D perspective tilt & magnetic pull
 * - Multi-layer Fresnel bevel rim & meniscus reflection
 */
export function LiquidGlassButton(props: LiquidGlassButtonProps) {
  const {
    variant = 'daylight',
    size = 'md',
    magnetic = true,
    refract = false,
    className = '',
    children,
    id,
    ariaLabel,
  } = props;

  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springConfig = { stiffness: 360, damping: 24, mass: 0.55 };
  const tx = useSpring(mx, springConfig);
  const ty = useSpring(my, springConfig);
  const rotateY = useTransform(tx, [-10, 10], [-6, 6]);
  const rotateX = useTransform(ty, [-10, 10], [6, -6]);

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    el.style.setProperty('--gx', `${((relX / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((relY / rect.height) * 100).toFixed(1)}%`);

    if (magnetic) {
      const dx = (relX / rect.width - 0.5) * 2;
      const dy = (relY / rect.height - 0.5) * 2;
      mx.set(dx * 5.5);
      my.set(dy * 4.5);
    }
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  const classes = [
    'lg-surface',
    'lg-btn',
    `lg-${variant}`,
    `lg-btn-${size}`,
    refract ? 'lg-refract-strong' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.div
      ref={ref}
      style={{
        display: 'inline-flex',
        x: magnetic ? tx : 0,
        y: magnetic ? ty : 0,
        rotateX: magnetic ? rotateX : 0,
        rotateY: magnetic ? rotateY : 0,
        transformPerspective: 700,
      }}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.965 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
    >
      {props.href !== undefined ? (
        <a
          id={id}
          href={props.href}
          target={props.target}
          rel={props.rel}
          aria-label={ariaLabel}
          className={classes}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={props.onClick}
        >
          <span className="lg-content">{children}</span>
        </a>
      ) : (
        <button
          id={id}
          type={props.type ?? 'button'}
          aria-label={ariaLabel}
          aria-expanded={props.ariaExpanded}
          aria-controls={props.ariaControls}
          className={classes}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={props.onClick}
        >
          <span className="lg-content">{children}</span>
        </button>
      )}
    </motion.div>
  );
}
