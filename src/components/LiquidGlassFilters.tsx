import { useOptical } from '../context/OpticalContext';

/**
 * Shared SVG refraction filter definitions driving subtle optical edge lensing
 * across featured Liquid Glass surfaces on supporting engines.
 */
export function LiquidGlassFilters() {
  const { refractionStrength } = useOptical();
  const scale = Math.round((refractionStrength / 100) * 10);

  return (
    <svg className="svg-defs" aria-hidden="true" width="0" height="0">
      <defs>
        <filter id="liquid-lens-edge" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.016"
            numOctaves="2"
            seed="11"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2.4" result="smoothNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothNoise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
