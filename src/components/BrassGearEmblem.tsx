import { motion, useReducedMotion } from 'framer-motion';

interface BrassGearEmblemProps {
  isSpinning: boolean;
  rotationCount: number;
  variant?: 'a' | 'b' | 'c' | 'd';
  label: string;
  onActivate: () => void;
}

/** Generate an SVG cogwheel polygon path centered at (0, 0). */
function buildGearPath(
  outerR: number,
  innerR: number,
  teeth: number
): string {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.42;
    const a3 = a0 + step * 0.72;
    const a4 = a0 + step * 0.86;

    points.push(`${(innerR * Math.cos(a0)).toFixed(2)},${(innerR * Math.sin(a0)).toFixed(2)}`);
    points.push(`${(outerR * Math.cos(a1)).toFixed(2)},${(outerR * Math.sin(a1)).toFixed(2)}`);
    points.push(`${(outerR * Math.cos(a2)).toFixed(2)},${(outerR * Math.sin(a2)).toFixed(2)}`);
    points.push(`${(innerR * Math.cos(a3)).toFixed(2)},${(innerR * Math.sin(a3)).toFixed(2)}`);
    points.push(`${(innerR * Math.cos(a4)).toFixed(2)},${(innerR * Math.sin(a4)).toFixed(2)}`);
  }

  return `M${points.join('L')}Z`;
}

const BIG_GEAR_PATH = buildGearPath(16.5, 13, 10);
const SMALL_GEAR_PATH = buildGearPath(10.5, 7.8, 7);

/**
 * Surprise #8: Custom engraved antique-brass interlocking gear / astrolabe emblem.
 * Smoothly rotates meshing gears in opposite directions when hovered or clicked.
 */
export function BrassGearEmblem({
  isSpinning,
  rotationCount,
  label,
  onActivate,
}: BrassGearEmblemProps) {
  const prefersReduced = useReducedMotion();
  const targetDeg = rotationCount * 120 + (isSpinning ? 60 : 0);

  return (
    <button
      type="button"
      onClick={onActivate}
      data-cursor="gear"
      aria-label={`Rotate ${label} astrolabe gears`}
      title={`Click or hover to rotate ${label} mechanism`}
      className="brass-gear-emblem group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--gold-accent)]/75 bg-[var(--gold-soft)]/70 text-[var(--gold-accent)] shadow-[inset_0_1px_4px_rgba(0,0,0,0.22)] transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--gold-soft)] cursor-pointer"
    >
      <svg
        viewBox="0 0 56 56"
        className="h-10 w-10 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer fine astrolabe ring */}
        <circle
          cx="28"
          cy="28"
          r="25"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 3"
          opacity="0.7"
        />

        {/* Primary large brass gear */}
        <g transform="translate(22, 26)">
          <motion.g
            animate={prefersReduced ? { rotate: 0 } : { rotate: targetDeg }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0px 0px' }}
          >
            <path
              d={BIG_GEAR_PATH}
              fill="rgba(180, 147, 85, 0.32)"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <circle cx="0" cy="0" r="5.5" stroke="currentColor" strokeWidth="1" />
            <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="currentColor" strokeWidth="0.9" />
            <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="2" fill="var(--wax-accent)" />
          </motion.g>
        </g>

        {/* Secondary meshing small brass gear (counter-rotates!) */}
        <g transform="translate(40, 37)">
          <motion.g
            animate={prefersReduced ? { rotate: 0 } : { rotate: -(targetDeg * 1.43) }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0px 0px' }}
          >
            <path
              d={SMALL_GEAR_PATH}
              fill="rgba(70, 83, 66, 0.25)"
              stroke="var(--forest-accent)"
              strokeWidth="1.15"
            />
            <circle cx="0" cy="0" r="2.6" fill="var(--parchment-light)" stroke="currentColor" strokeWidth="0.9" />
          </motion.g>
        </g>
      </svg>
    </button>
  );
}
