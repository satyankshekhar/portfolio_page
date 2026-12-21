import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CHAPTER_ORDER } from '../data/chapters';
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

/**
 * Dynamic outer stacked-page edge widths shifting as the reader progresses through the book.
 * Thicker on the right at the start, thicker on the left near the end.
 */
function useStackedEdgeWidths(chapterId: ChapterId) {
  const idx = Math.max(0, CHAPTER_ORDER.indexOf(chapterId));
  const maxIdx = Math.max(1, CHAPTER_ORDER.length - 1);
  const progress = idx / maxIdx; // 0 (Cover) -> 1 (Ch. VI)
  const leftPx = Math.round(2 + progress * 12); // 2px -> 14px
  const rightPx = Math.round(14 - progress * 12); // 14px -> 2px
  return { leftPx, rightPx };
}

/**
 * Realistic 3D Book Page-Flip Engine with theme-aware dynamic lighting, spine shadow
 * sweep, curved paper crease sheen, stacked page edges, and 200ms reduced-motion fade.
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

  const desktopEdges = (
    <>
      <div
        aria-hidden="true"
        className="stacked-page-edge-left pointer-events-none hidden md:block absolute top-2 bottom-2 z-0 rounded-l-[2px]"
        style={{ width: `${leftPx}px`, left: `-${leftPx}px` }}
      />
      <div
        aria-hidden="true"
        className="stacked-page-edge-right pointer-events-none hidden md:block absolute top-2 bottom-2 z-0 rounded-r-[2px]"
        style={{ width: `${rightPx}px`, right: `-${rightPx}px` }}
      />
    </>
  );

  // Subtle mobile thin stacked-page edge along the right border of the viewport
  const mobileEdge = (
    <div
      aria-hidden="true"
      className="mobile-viewport-page-edge no-print pointer-events-none fixed top-14 right-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 w-[4px] opacity-75 md:hidden"
    />
  );

  // At rest: zero 3D transform wrapper so vertical scrolling stays 100% native
  if (!flip) {
    return (
      <div className="relative mx-auto w-full max-w-[1140px]">
        {desktopEdges}
        {mobileEdge}
        <div className="relative z-10">{renderChapter(restingChapter)}</div>
      </div>
    );
  }

  // Reduced motion: gentle 200ms crossfade replacing 3D rotation
  if (prefersReduced) {
    return (
      <div className="relative mx-auto w-full max-w-[1140px]">
        {desktopEdges}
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

  // ================= MOBILE (<768px): Single-Page Pocket-Journal Swing =================
  if (!isDesktop) {
    const isForward = flip.direction === 1;

    return (
      <div className="book-stage-3d relative overflow-x-clip">
        {mobileEdge}

        {/* Flat base page underneath */}
        <div aria-hidden={!isForward} className="relative">
          {renderChapter(isForward ? flip.to : flip.from)}
          {/* Shadow cast onto the underlying page as the swinging leaf passes 45° */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[3px]"
            style={{
              background:
                'linear-gradient(90deg, var(--flip-shadow) 0%, transparent 65%)',
              willChange: 'opacity',
            }}
            initial={{ opacity: isForward ? 0.65 : 0 }}
            animate={{ opacity: isForward ? [0.65, 0.48, 0] : [0, 0.55, 0.65] }}
            transition={{ duration: FLIP_DURATION_S, ease: BOOK_EASE }}
          />
        </div>

        {/* Swinging leaf anchored along the left spine edge */}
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
            {/* Theme-aware curved paper sheen & shadow */}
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

  // ================= DESKTOP (`md:` and above): Real Two-Page Center-Spine Flip =================
  const isForward = flip.direction === 1;

  return (
    <div className="book-stage-3d relative mx-auto w-full max-w-[1140px]">
      {desktopEdges}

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

      {/* Cast Shadow Sweep across the underlying page (peaks as the leaf lifts past 45°) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[3px]"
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

      {/* The Turning 3D Paper Leaf (front & back faces with backface-visibility: hidden) */}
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
        {/* FRONT FACE (0deg -> 90deg) with curved crease highlight & spine shadow */}
        <div className="book-face absolute inset-0 overflow-hidden rounded-[3px] shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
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

        {/* BACK FACE (90deg -> 180deg, rotated 180deg so text stays upright) */}
        <div className="book-face book-face-back absolute inset-0 overflow-hidden rounded-[3px] shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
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
}
