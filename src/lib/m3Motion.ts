import type { Transition } from 'framer-motion';

/**
 * Google Material 3 Expressive (M3E) Motion Physics Tokens
 * Mirrors the Compose Material3 1.5.0 spring spec:
 * - Spatial springs govern position, scale, corner/shape morphing (subtle overshoot)
 * - Effects springs govern color, opacity, and elevation (critically damped, zero overshoot)
 */
export const M3_MOTION = {
  fastSpatial: {
    type: 'spring',
    stiffness: 800,
    damping: 34,
    mass: 0.75,
  } satisfies Transition,

  defaultSpatial: {
    type: 'spring',
    stiffness: 380,
    damping: 28,
    mass: 0.9,
  } satisfies Transition,

  slowSpatial: {
    type: 'spring',
    stiffness: 200,
    damping: 22,
    mass: 1,
  } satisfies Transition,

  expressiveBounce: {
    type: 'spring',
    stiffness: 420,
    damping: 24,
    mass: 0.85,
  } satisfies Transition,

  fastEffects: {
    duration: 0.16,
    ease: [0.2, 0, 0, 1],
  } satisfies Transition,

  defaultEffects: {
    duration: 0.26,
    ease: [0.2, 0, 0, 1],
  } satisfies Transition,

  slowEffects: {
    duration: 0.42,
    ease: [0.2, 0, 0, 1],
  } satisfies Transition,
};
