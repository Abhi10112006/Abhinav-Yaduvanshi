import { motion } from 'framer-motion';
import { useState } from 'react';
import { M3_MOTION } from '@/lib/m3Motion';
import { PROFILE } from '@/data/profile';

export type M3ShapeKind = 'squircle' | 'clover' | 'starburst' | 'scallop';

const SHAPE_PATHS: Record<M3ShapeKind, string> = {
  squircle:
    'M50,2 C79,2 98,21 98,50 C98,79 79,98 50,98 C21,98 2,79 2,50 C2,21 21,2 50,2 Z',
  clover:
    'M50,4 C62,4 68,14 75,14 C86,14 96,24 96,35 C96,42 86,48 86,50 C86,52 96,58 96,65 C96,76 86,86 75,86 C68,86 62,96 50,96 C38,96 32,86 25,86 C14,86 4,76 4,65 C4,58 14,52 14,50 C14,48 4,42 4,35 C4,24 14,14 25,14 C32,14 38,4 50,4 Z',
  starburst:
    'M50,2 L59,13 L73,7 L76,21 L91,23 L87,37 L98,47 L89,58 L95,72 L81,77 L79,91 L65,88 L55,98 L45,89 L31,95 L26,81 L12,79 L15,65 L5,55 L14,45 L8,31 L22,26 L24,12 L38,15 Z',
  scallop:
    'M50,3 C56,3 60,8 65,7 C71,6 76,11 79,16 C83,20 90,21 92,27 C94,33 91,39 94,44 C97,50 97,56 93,61 C90,66 93,73 89,78 C85,83 78,83 74,88 C70,93 64,95 58,93 C52,92 48,92 42,93 C36,95 30,93 26,88 C22,83 15,83 11,78 C7,73 10,66 7,61 C3,56 3,50 6,44 C9,39 6,33 8,27 C10,21 17,20 21,16 C24,11 29,6 35,7 C40,8 44,3 50,3 Z',
};

export function M3ShapeBadge({
  shape,
  accentHex,
  active = false,
  className = '',
  children,
}: {
  shape: M3ShapeKind;
  accentHex: string;
  active?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      animate={{
        rotate: active ? 12 : 0,
        scale: active ? 1.06 : 1,
      }}
      transition={M3_MOTION.expressiveBounce}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm" aria-hidden="true">
        <path
          d={SHAPE_PATHS[shape]}
          fill={accentHex}
          fillOpacity={active ? 0.24 : 0.14}
          stroke={accentHex}
          strokeOpacity={active ? 0.85 : 0.45}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center" style={{ color: accentHex }}>
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Interactive Material 3 Expressive Shape-Morphing Avatar Medallion
 * Showcases Abhinav's uploaded "A" emblem inside a porcelain-ringed morphing frame
 * that shifts smoothly between squircle, soft flower-scallop, and circle on hover/tap.
 */
export function MorphingAvatarMedallion() {
  const [step, setStep] = useState(0);
  const radii = ['28px', '42% 58% 44% 56% / 54% 42% 58% 46%', '999px'];

  return (
    <motion.button
      type="button"
      onClick={() => setStep((s) => (s + 1) % radii.length)}
      whileHover={{ scale: 1.05, rotate: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={M3_MOTION.expressiveBounce}
      aria-label="Abhinav Yaduvanshi profile emblem — click to morph shape"
      className="group relative size-24 sm:size-28 md:size-32 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3291FF]"
      style={{ borderRadius: radii[step] }}
    >
      {/* Subtle outer M3 iridescent halo */}
      <motion.span
        aria-hidden="true"
        animate={{ borderRadius: radii[step] }}
        transition={M3_MOTION.defaultSpatial}
        className="absolute -inset-1.5 bg-gradient-to-tr from-[#3291FF]/45 via-[#A855F7]/25 to-[#FFB870]/45 blur-md opacity-70 group-hover:opacity-100 transition-opacity"
      />
      {/* Crisp porcelain inner mat so the white-ground shattered A particles blend intentionally */}
      <motion.div
        animate={{ borderRadius: radii[step] }}
        transition={M3_MOTION.defaultSpatial}
        className="relative w-full h-full overflow-hidden bg-white p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.42)] ring-2 ring-white/80 dark:ring-[#1E2438]"
      >
        <img
          src={PROFILE.avatarSmall}
          srcSet={`${PROFILE.avatarSmall} 400w, ${PROFILE.avatar} 1024w`}
          sizes="(max-width: 640px) 96px, 128px"
          alt="Abhinav Yaduvanshi shattered A emblem profile photo"
          className="w-full h-full object-contain select-none"
          width={400}
          height={400}
          fetchPriority="high"
        />
      </motion.div>
    </motion.button>
  );
}
