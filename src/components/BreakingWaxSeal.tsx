import { motion, useReducedMotion } from 'framer-motion';

export type SealPhase = 'intact' | 'cracking' | 'shattered';

interface BreakingWaxSealProps {
  phase: SealPhase;
  onBreak: () => void;
  animateStampIn?: boolean;
}

interface WaxShard {
  id: number;
  clipPath: string;
  tx: number;
  ty: number;
  rotate: number;
  scale: number;
}

/** 8 irregular crimson wax fragments radiating outward when the seal fractures. */
const WAX_SHARDS: WaxShard[] = [
  { id: 0, clipPath: 'polygon(50% 50%, 50% 0%, 84% 12%, 74% 46%)', tx: 46, ty: -68, rotate: 54, scale: 0.92 },
  { id: 1, clipPath: 'polygon(50% 50%, 84% 12%, 100% 48%, 74% 58%)', tx: 92, ty: -22, rotate: 82, scale: 0.84 },
  { id: 2, clipPath: 'polygon(50% 50%, 74% 58%, 100% 48%, 88% 88%)', tx: 82, ty: 56, rotate: 112, scale: 0.86 },
  { id: 3, clipPath: 'polygon(50% 50%, 88% 88%, 52% 100%, 48% 72%)', tx: 28, ty: 94, rotate: 68, scale: 0.9 },
  { id: 4, clipPath: 'polygon(50% 50%, 48% 72%, 52% 100%, 14% 86%)', tx: -34, ty: 88, rotate: -74, scale: 0.88 },
  { id: 5, clipPath: 'polygon(50% 50%, 14% 86%, 0% 52%, 28% 54%)', tx: -88, ty: 44, rotate: -108, scale: 0.82 },
  { id: 6, clipPath: 'polygon(50% 50%, 28% 54%, 0% 52%, 14% 14%)', tx: -92, ty: -28, rotate: -86, scale: 0.86 },
  { id: 7, clipPath: 'polygon(50% 50%, 14% 14%, 50% 0%, 48% 28%)', tx: -42, ty: -72, rotate: -58, scale: 0.92 },
];

/**
 * Surprise #1: Textured 3D deep crimson wax seal embossed with "SS".
 * Clicking triggers crack lines, micro-shake, and 8 scattering crimson wax fragments.
 */
export function BreakingWaxSeal({
  phase,
  onBreak,
  animateStampIn = false,
}: BreakingWaxSealProps) {
  const prefersReduced = useReducedMotion();
  const isIntact = phase === 'intact';
  const isCracking = phase === 'cracking';
  const isShattered = phase === 'shattered';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Soft crimson rim burst during fracture */}
        {!prefersReduced && (isCracking || isShattered) && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0.85, scale: 0.7 }}
            animate={{ opacity: 0, scale: 2.1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#c65c52] bg-[#8f3434]/30 blur-[2px]"
          />
        )}

        {/* Soft crimson stamp ripple when the book is freshly re-sealed */}
        {animateStampIn && isIntact && !prefersReduced && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.75 }}
            transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#d68c7d] bg-[#8f3434]/25 blur-[1px]"
          />
        )}

        {/* Intact / Cracking Seal Button */}
        {!isShattered && (
          <motion.button
            type="button"
            onClick={onBreak}
            disabled={!isIntact}
            aria-label="Break the crimson wax seal to open The Folio of Satyank Shekhar"
            data-cursor="seal"
            data-cursor-label="BREAK"
            whileHover={isIntact && !prefersReduced ? { scale: 1.07 } : undefined}
            whileTap={isIntact && !prefersReduced ? { scale: 0.94 } : undefined}
            initial={
              animateStampIn
                ? prefersReduced
                  ? { opacity: 0 }
                  : { scale: 1.85, rotate: -10, opacity: 0, y: -10 }
                : false
            }
            animate={
              isCracking && !prefersReduced
                ? {
                    x: [0, -3, 3, -2, 2, 0],
                    scale: [1, 1.04, 0.99, 1.03, 1.02],
                    rotate: [0, -2, 2, -1, 0],
                  }
                : { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
            }
            transition={
              animateStampIn && isIntact
                ? prefersReduced
                  ? { duration: 0.2, ease: 'easeOut' }
                  : { type: 'spring', stiffness: 280, damping: 20, mass: 0.9, delay: 0.08 }
                : { duration: 0.34, ease: 'easeInOut' }
            }
            className="group relative flex h-[86px] w-[86px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6c77e] cursor-pointer disabled:cursor-default"
          >
            {/* Irregular poured-wax outer rim */}
            <span
              aria-hidden="true"
              className="seal-3d absolute inset-0 transition-transform duration-300"
              style={{
                borderRadius: '48% 52% 46% 54% / 51% 45% 55% 49%',
              }}
            />

            {/* Secondary inner wax ridge */}
            <span
              aria-hidden="true"
              className="pointer-events-none relative flex h-[62px] w-[62px] items-center justify-center rounded-full border border-[#d69583]/40 bg-[#642222]/55 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55),inset_0_-1px_2px_rgba(255,214,196,0.2)]"
            >
              <span
                className="text-xl font-bold tracking-[0.16em] text-[#ecd2b0] drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] transition-colors group-hover:text-[#fae6c8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                SS
              </span>
            </span>

            {/* Spiderweb fracture crack lines revealed on click */}
            {(isCracking || isShattered) && (
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                {[
                  'M50 50 L48 26 L56 8',
                  'M50 50 L72 42 L94 34',
                  'M50 50 L70 68 L84 92',
                  'M50 50 L36 74 L24 94',
                  'M50 50 L24 46 L6 38',
                  'M48 26 L32 14',
                  'M72 42 L80 18',
                  'M36 74 L14 70',
                ].map((d, idx) => (
                  <motion.path
                    key={idx}
                    d={d}
                    stroke="#f7d8c2"
                    strokeWidth={idx < 5 ? '1.8' : '1.1'}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.9 }}
                    animate={{ pathLength: 1, opacity: [0.95, 1, 0.7] }}
                    transition={{
                      duration: prefersReduced ? 0.05 : 0.24,
                      delay: prefersReduced ? 0 : idx * 0.018,
                      ease: 'easeOut',
                    }}
                  />
                ))}
                {/* Dark deep fissure underglow */}
                <motion.path
                  d="M50 50 L48 26 L56 8 M50 50 L72 42 L94 34 M50 50 L70 68 L84 92 M50 50 L36 74 L24 94 M50 50 L24 46 L6 38"
                  stroke="#1c0606"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: prefersReduced ? 0.05 : 0.26, ease: 'easeOut' }}
                />
              </svg>
            )}
          </motion.button>
        )}

        {/* 8 Scattering Crimson Wax Fragments */}
        {isShattered && !prefersReduced && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {WAX_SHARDS.map((shard, idx) => (
              <motion.span
                key={shard.id}
                className="seal-3d absolute inset-1"
                style={{
                  clipPath: shard.clipPath,
                  borderRadius: '48% 52% 46% 54% / 51% 45% 55% 49%',
                }}
                initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                animate={{
                  x: shard.tx,
                  y: shard.ty + 26,
                  rotate: shard.rotate,
                  scale: shard.scale * 0.75,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.014,
                  ease: [0.18, 0.72, 0.34, 1],
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Subtle instructional label */}
      <motion.button
        type="button"
        onClick={onBreak}
        disabled={!isIntact}
        data-cursor="seal"
        data-cursor-label="BREAK"
        initial={animateStampIn ? { opacity: 0 } : false}
        animate={{ opacity: isIntact ? 1 : 0 }}
        transition={{
          duration: prefersReduced ? 0.18 : 0.28,
          delay: animateStampIn && !prefersReduced ? 0.32 : 0,
        }}
        className="text-[11px] font-medium tracking-[0.22em] text-[#dcc082]/90 transition-colors hover:text-[#f2dca7] cursor-pointer disabled:pointer-events-none"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        [ Break the Seal ]
      </motion.button>
    </div>
  );
}
