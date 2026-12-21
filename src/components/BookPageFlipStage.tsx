import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CHAPTER_ORDER, getSpreadMeta } from '../data/chapters';
import type { ChapterId } from '../types/codex';

export const FLIP_DURATION_S = 0.65;
export const FLIP_DURATION_MS = 660;
const BOOK_EASE: [number, number, number, number] = [0.645, 0.045, 0.355, 1.0];

export interface FlipTransition {
  from: ChapterId;
  to: ChapterId;
  direction: 1 | -1;
  id: number;
}

interface BookPageFlipStageProps {
  restingChapter: ChapterId;
  flip: FlipTransition | null;
  renderChapter: (chapterId: ChapterId) => React.ReactNode;
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/** Dynamic stacked paper-edge thickness shifting as the reader moves through the book. */
function useStackedEdgeWidths(chapterId: ChapterId) {
  const idx = Math.max(0, CHAPTER_ORDER.indexOf(chapterId));
  const maxIdx = Math.max(1, CHAPTER_ORDER.length - 1);
  const progress = idx / maxIdx; // 0 (Welcome) -> 1 (Ch. VI)
  const leftPx = Math.round(6 + progress * 10); // 6px -> 16px (5–6 crisp layers)
  const rightPx = Math.round(16 - progress * 10); // 16px -> 6px
  return { leftPx, rightPx };
}

function HardcoverCorner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const posClass =
    position === 'tl'
      ? 'top-[2px] left-[2px] rotate-0'
      : position === 'tr'
        ? 'top-[2px] right-[2px] rotate-90'
        : position === 'br'
          ? 'bottom-[2px] right-[2px] rotate-180'
          : 'bottom-[2px] left-[2px] -rotate-90';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`hardcover-corner-bracket pointer-events-none absolute z-40 h-7 w-7 text-[#B49355] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${posClass}`}
      fill="none"
    >
      <path
        d="M1 25V4C1 2.34315 2.34315 1 4 1H25L19 7H7V19L1 25Z"
        fill="rgba(180,147,85,0.28)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="4.5" cy="4.5" r="1.2" fill="#E6C77E" />
    </svg>
  );
}

/**
 * Physical Desktop Open Hardcover Book + 3D Book Page-Flip Engine:
 * - Mobile (`<768px`): completely unchanged single pocket-journal page swing + right-edge strip.
 * - Desktop (`md:`+): ~14px dark-leather hardcover frame with embossed gold corners,
 *   5–6 layered stacked page edges on left & right, realistic center spine gutter crease
 *   with binding stitches, running headers, outer folio page numbers, and 3D leaf flipping!
 */
export function BookPageFlipStage({
  restingChapter,
  flip,
  renderChapter,
}: BookPageFlipStageProps) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const edgeTargetChapter = flip ? flip.to : restingChapter;
  const { leftPx, rightPx } = useStackedEdgeWidths(edgeTargetChapter);
  const spreadMeta = getSpreadMeta(edgeTargetChapter);

  // Subtle mobile thin stacked-page edge along the right border of the viewport
  const mobileEdge = (
    <div
      aria-hidden="true"
      className="mobile-viewport-page-edge no-print pointer-events-none fixed top-14 right-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 w-[4px] opacity-75 md:hidden"
    />
  );

  // ================= MOBILE (<768px): 100% UNCHANGED =================
  if (!isDesktop) {
    if (!flip) {
      return (
        <div className="relative mx-auto w-full">
          {mobileEdge}
          <div className="relative z-10">{renderChapter(restingChapter)}</div>
        </div>
      );
    }

    if (prefersReduced) {
      return (
        <div className="relative mx-auto w-full">
          {mobileEdge}
          <motion.div
            key={`rm-${flip.id}`}
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {renderChapter(flip.to)}
          </motion.div>
        </div>
      );
    }

    const isForward = flip.direction === 1;
    return (
      <div className="book-stage-3d relative overflow-x-clip">
        {mobileEdge}

        <div aria-hidden={!isForward} className="relative">
          {renderChapter(isForward ? flip.to : flip.from)}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[3px]"
            style={{
              background: 'linear-gradient(90deg, var(--flip-shadow) 0%, transparent 65%)',
              willChange: 'opacity',
            }}
            initial={{ opacity: isForward ? 0.65 : 0 }}
            animate={{ opacity: isForward ? [0.65, 0.48, 0] : [0, 0.55, 0.65] }}
            transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
          />
        </div>

        <motion.div
          key={`m-flip-${flip.id}`}
          aria-hidden={isForward}
          className="book-leaf-3d pointer-events-none absolute inset-0 z-20"
          style={{ transformOrigin: 'left center', willChange: 'transform, opacity' }}
          initial={
            isForward
              ? { rotateY: 0, scale: 1, opacity: 1 }
              : { rotateY: -115, scale: 0.98, opacity: 0.2 }
          }
          animate={
            isForward
              ? { rotateY: -115, scale: 0.98, opacity: [1, 1, 0.92, 0] }
              : { rotateY: 0, scale: 1, opacity: [0.2, 0.95, 1, 1] }
          }
          transition={{
            duration: FLIP_DURATION_S,
            ease: BOOK_EASE,
            opacity: {
              duration: FLIP_DURATION_S,
              times: isForward ? [0, 0.52, 0.78, 1] : [0, 0.24, 0.55, 1],
            },
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[3px] shadow-[14px_0_32px_rgba(0,0,0,0.42)]">
            {renderChapter(isForward ? flip.from : flip.to)}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, var(--flip-shadow) 0%, var(--flip-sheen) 38%, transparent 72%, var(--flip-shadow) 100%)',
                willChange: 'opacity',
              }}
              initial={{ opacity: isForward ? 0 : 0.85 }}
              animate={{ opacity: isForward ? 0.85 : 0 }}
              transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  // ================= DESKTOP (`md:` and above): Physical Open Hardcover Book =================
  const isForward = flip ? flip.direction === 1 : true;

  const bookInnerContent = !flip ? (
    <div className="relative z-10">{renderChapter(restingChapter)}</div>
  ) : prefersReduced ? (
    <motion.div
      key={`rm-${flip.id}`}
      className="relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {renderChapter(flip.to)}
    </motion.div>
  ) : (
    <div className="book-stage-3d relative w-full">
      {/* Base Layer Left Half (0% -> 50%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 w-full select-none"
        style={{ clipPath: 'inset(0 50% 0 0)' }}
      >
        {renderChapter(isForward ? flip.from : flip.to)}
      </div>

      {/* Base Layer Right Half (50% -> 100%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 select-none"
        style={{ clipPath: 'inset(0 0 0 50%)' }}
      >
        {renderChapter(isForward ? flip.to : flip.from)}
      </div>

      {/* Cast Shadow Sweep across underlying spread */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.25, 0.95, 0.72, 0] }}
        transition={{
          duration: FLIP_DURATION_S,
          times: [0, 0.22, 0.48, 0.74, 1],
          ease: 'easeInOut',
        }}
        style={{
          willChange: 'opacity',
          background: isForward
            ? 'linear-gradient(90deg, transparent 8%, var(--flip-shadow) 49%, var(--flip-shadow) 64%, transparent 92%)'
            : 'linear-gradient(270deg, transparent 8%, var(--flip-shadow) 49%, var(--flip-shadow) 64%, transparent 92%)',
        }}
      />

      {/* Turning 3D Paper Leaf with front & back faces */}
      <motion.div
        key={`d-flip-${flip.id}`}
        aria-hidden="true"
        className={`book-leaf-3d pointer-events-none absolute inset-y-0 z-30 w-1/2 select-none ${
          isForward ? 'left-1/2' : 'left-0'
        }`}
        style={{
          transformOrigin: isForward ? 'left center' : 'right center',
          willChange: 'transform',
        }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isForward ? -180 : 180 }}
        transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
      >
        {/* Front Face */}
        <div className="book-face absolute inset-0 overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
          <div
            className="absolute inset-y-0 w-[200%]"
            style={{ left: isForward ? '-100%' : '0%' }}
          >
            {renderChapter(flip.from)}
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.78, 0.96] }}
            transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
            style={{
              willChange: 'opacity',
              background: isForward
                ? 'linear-gradient(90deg, var(--flip-shadow) 0%, var(--flip-sheen) 30%, transparent 62%, var(--flip-shadow) 100%)'
                : 'linear-gradient(270deg, var(--flip-shadow) 0%, var(--flip-sheen) 30%, transparent 62%, var(--flip-shadow) 100%)',
            }}
          />
        </div>

        {/* Back Face */}
        <div className="book-face book-face-back absolute inset-0 overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
          <div
            className="absolute inset-y-0 w-[200%]"
            style={{ left: isForward ? '0%' : '-100%' }}
          >
            {renderChapter(flip.to)}
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0.96 }}
            animate={{ opacity: [0.96, 0.56, 0] }}
            transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
            style={{
              willChange: 'opacity',
              background: isForward
                ? 'linear-gradient(270deg, var(--flip-shadow) 0%, var(--flip-sheen) 32%, transparent 64%, var(--flip-shadow) 100%)'
                : 'linear-gradient(90deg, var(--flip-shadow) 0%, var(--flip-sheen) 32%, transparent 64%, var(--flip-shadow) 100%)',
            }}
          />
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1190px]">
      {/* Outer Dark-Leather Hardcover Board (~14px visible border around all 4 sides) */}
      <div className="hardcover-board relative rounded-[6px] border border-[#B49355]/55 p-[14px]">
        {/* Subtle inner embossed leather gold stitch line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[4px] border border-dashed border-[#B49355]/30"
        />

        {/* 4 Embossed antique-gold hardcover corner brackets */}
        <HardcoverCorner position="tl" />
        <HardcoverCorner position="tr" />
        <HardcoverCorner position="bl" />
        <HardcoverCorner position="br" />

        {/* Inner Page Block with Stacked Page Edges on Left & Right */}
        <div className="relative flex items-stretch overflow-hidden rounded-[2px] border border-[#8e7040]/55 shadow-[inset_0_0_16px_rgba(0,0,0,0.45)]">
          {/* Left Stacked Page Edges (5–6 thin layered parchment strips) */}
          <div
            aria-hidden="true"
            className="stacked-page-edge-left shrink-0 border-r border-[#8d7144]/60"
            style={{ width: `${leftPx}px` }}
          />

          {/* Active Two-Page Spread Well */}
          <div className="hardcover-page-well relative min-w-0 flex-1 bg-[var(--parchment-base)]">
            {/* Authentic Running Header across Left & Right Pages */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 grid grid-cols-2 px-7 pt-2.5 text-[9.5px] tracking-[0.2em] text-[var(--ink-muted)] opacity-75"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="truncate pr-6 text-left">
                THE FOLIO OF SATYANK SHEKHAR
              </span>
              <span className="truncate pl-6 text-right">
                {spreadMeta.rightHeader}
              </span>
            </div>

            {/* Active Spread / 3D Flip Stage */}
            {bookInnerContent}

            {/* Hidden Parchment Watermarks — revealed only where cursor candlelight sweeps */}
            <div
              aria-hidden="true"
              className="parchment-watermark-layer pointer-events-none absolute inset-0 z-[15] overflow-hidden"
            >
              <svg
                viewBox="0 0 1100 680"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
              >
                {/* Left page delicate astrolabe rings & compass lines */}
                <g transform="translate(275, 340)" stroke="#B49355" strokeWidth="0.9">
                  <circle cx="0" cy="0" r="195" strokeDasharray="3 7" />
                  <circle cx="0" cy="0" r="152" />
                  <circle cx="0" cy="0" r="108" strokeDasharray="8 6" />
                  <circle cx="0" cy="0" r="56" />
                  <line x1="-220" y1="0" x2="220" y2="0" strokeWidth="0.65" />
                  <line x1="0" y1="-220" x2="0" y2="220" strokeWidth="0.65" />
                  <line x1="-155" y1="-155" x2="155" y2="155" strokeWidth="0.55" strokeDasharray="2 6" />
                  <line x1="155" y1="-155" x2="-155" y2="155" strokeWidth="0.55" strokeDasharray="2 6" />
                  <path d="M0 -195 L12 -14 L195 0 L12 14 L0 195 L-12 14 L-195 0 L-12 -14 Z" strokeWidth="0.7" />
                </g>

                {/* Right page minimal geometric circuit-runes & orbital arcs */}
                <g transform="translate(825, 340)" stroke="#B49355" strokeWidth="0.85">
                  <circle cx="0" cy="0" r="185" strokeDasharray="2 8" />
                  <circle cx="0" cy="0" r="134" />
                  <polygon points="0,-134 116,-67 116,67 0,134 -116,67 -116,-67" strokeWidth="0.65" strokeDasharray="5 5" />
                  <polygon points="0,-92 80,-46 80,46 0,92 -80,46 -80,-46" strokeWidth="0.75" />
                  <path d="M-205 -120 H-135 L-100 -85 M205 -120 H135 L100 -85 M-205 120 H-135 L-100 85 M205 120 H135 L100 85" strokeWidth="0.7" />
                  <circle cx="-135" cy="-120" r="3" fill="#B49355" />
                  <circle cx="135" cy="-120" r="3" fill="#B49355" />
                  <circle cx="-135" cy="120" r="3" fill="#B49355" />
                  <circle cx="135" cy="120" r="3" fill="#B49355" />
                  <circle cx="0" cy="0" r="24" strokeDasharray="2 3" />
                </g>

                {/* Subtle center spine meridian ticks */}
                <g stroke="#B49355" strokeWidth="0.6" opacity="0.75">
                  <line x1="550" y1="40" x2="550" y2="640" strokeDasharray="2 10" />
                  <circle cx="550" cy="170" r="42" strokeDasharray="3 5" />
                  <circle cx="550" cy="510" r="42" strokeDasharray="3 5" />
                </g>
              </svg>
            </div>

            {/* Center Spine Gutter Crease & Binding Stitches */}
            <div
              aria-hidden="true"
              className="book-center-crease pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[56px] -translate-x-1/2"
            >
              {/* Crisp center seam line */}
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#2b1d10]/35" />
              {/* Subtle vertical binding stitch marks */}
              <div className="absolute inset-y-14 left-1/2 flex -translate-x-1/2 flex-col justify-between">
                {[0, 1, 2, 3, 4].map((stitch) => (
                  <span
                    key={stitch}
                    className="h-3.5 w-[2px] rounded-full bg-[#3f2c1a]/38"
                  />
                ))}
              </div>
            </div>

            {/* Outer Bottom Folio Page Numbers (`i`/`ii`, `01`/`02`, ..., `11`/`12`) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-12 pb-2 text-[10.5px] tracking-[0.14em] text-[var(--ink-muted)] opacity-80"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>{spreadMeta.leftPage}</span>
              <span>{spreadMeta.rightPage}</span>
            </div>
          </div>

          {/* Right Stacked Page Edges (5–6 thin layered parchment strips) */}
          <div
            aria-hidden="true"
            className="stacked-page-edge-right shrink-0 border-l border-[#8d7144]/60"
            style={{ width: `${rightPx}px` }}
          />
        </div>
      </div>
    </div>
  );
}
