import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BOOK_META } from '../data/chapters';
import { BreakingWaxSeal, type SealPhase } from './BreakingWaxSeal';

interface TomeCoverScreenProps {
  onSealOpened: () => void;
  onSkipToQuickView: () => void;
}

/** Worn dark-leather book cover with gold corners, red SS wax seal, and 3D open animation. */
export function TomeCoverScreen({
  onSealOpened,
  onSkipToQuickView,
}: TomeCoverScreenProps) {
  const prefersReduced = useReducedMotion();
  const [sealPhase, setSealPhase] = useState<SealPhase>('intact');
  const [isCoverSwinging, setIsCoverSwinging] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) {
        window.clearTimeout(timer);
      }
    };
  }, []);

  const handleBreakSeal = () => {
    if (sealPhase !== 'intact') return;

    if (prefersReduced) {
      setSealPhase('shattered');
      onSealOpened();
      return;
    }

    setSealPhase('cracking');
    timersRef.current.push(
      window.setTimeout(() => setSealPhase('shattered'), 340),
      window.setTimeout(() => setIsCoverSwinging(true), 600),
      window.setTimeout(() => onSealOpened(), 1420)
    );
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] w-full max-w-4xl flex-col items-center justify-center px-2 py-4 sm:py-8">
      <div
        className="relative w-full max-w-[480px]"
        style={{ perspective: '1900px', transformStyle: 'preserve-3d' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 rounded-[16px] bg-[radial-gradient(ellipse_at_40%_30%,rgba(218,168,84,0.18)_0%,rgba(116,46,46,0.12)_48%,transparent_76%)] blur-2xl"
        />

        {/* Gilded page-edge thickness */}
        <div
          aria-hidden="true"
          className="tome-edge-right pointer-events-none absolute top-3 -right-3 bottom-2 w-4 rounded-r-[3px]"
        />
        <div
          aria-hidden="true"
          className="tome-edge-bottom pointer-events-none absolute right-0 -bottom-3 left-5 h-4 rounded-b-[3px]"
        />

        {/* Warm page visible underneath as the cover swings open */}
        <div
          aria-hidden="true"
          className="parchment-surface absolute inset-y-2 right-1 left-6 flex flex-col items-center justify-center rounded-[2px] border border-[var(--gold-accent)]/60 p-8 text-center"
        >
          <p className="text-lg italic text-[var(--ink-secondary)]">Opening the book…</p>
        </div>

        {/* Leather front cover */}
        <motion.div
          animate={
            isCoverSwinging && !prefersReduced
              ? { rotateY: -138, opacity: [1, 1, 0.25], scale: [1, 0.99, 0.97] }
              : { rotateY: 0, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.88, ease: [0.36, 0.08, 0.22, 1] }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="leather-tome-cover relative z-10 overflow-hidden rounded-[6px] rounded-l-[4px] border border-[#B49355]/55"
        >
          <div className="flex min-h-[560px] sm:min-h-[620px]">
            {/* Left spine */}
            <div
              aria-hidden="true"
              className="tome-spine relative flex w-10 shrink-0 flex-col items-center justify-between border-r border-[#B49355]/35 py-7 sm:w-12"
            >
              {[0, 1, 2, 3, 4].map((band) => (
                <span
                  key={band}
                  className="h-[3px] w-full bg-gradient-to-b from-[#6a4e32]/55 via-[#0f0a06]/85 to-[#4f3923]/40"
                />
              ))}
            </div>

            {/* Cover board */}
            <div className="relative flex flex-1 flex-col items-center justify-between px-6 py-10 text-center sm:px-9 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-[3px] border border-[#B49355]/55"
              />
              <GoldCornerBracket position="tl" />
              <GoldCornerBracket position="tr" />
              <GoldCornerBracket position="bl" />
              <GoldCornerBracket position="br" />

              {/* Small top ornament */}
              <div className="relative z-10 flex items-center gap-2 text-[#B49355]">
                <span className="h-px w-8 bg-[#B49355]/60" />
                <span className="h-2 w-2 rotate-45 border border-[#B49355]" />
                <span className="h-px w-8 bg-[#B49355]/60" />
              </div>

              {/* Title, Subtitle & Tagline */}
              <div className="relative z-10 my-6 flex flex-col items-center">
                <h1
                  className="gold-emboss text-[26px] font-semibold leading-[1.24] tracking-[0.12em] sm:text-[33px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {BOOK_META.title}
                </h1>

                <div
                  aria-hidden="true"
                  className="my-5 h-px w-36 bg-gradient-to-r from-transparent via-[#B49355] to-transparent"
                />

                <p
                  className="text-[13px] font-medium tracking-[0.12em] text-[#e0c486] sm:text-[14px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {BOOK_META.subtitle}
                </p>

                <p className="mt-5 max-w-[300px] text-[17px] italic leading-[1.58] text-[#cfbc9d]">
                  “{BOOK_META.tagline}”
                </p>
              </div>

              {/* Red Wax Seal */}
              <div className="relative z-10 pt-2">
                <BreakingWaxSeal phase={sealPhase} onBreak={handleBreakSeal} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onSkipToQuickView}
        className="mt-8 border-b border-transparent pb-0.5 text-[11px] uppercase tracking-[0.18em] text-[#b9a582]/85 transition-colors hover:border-[#B49355]/70 hover:text-[#e6c77e] cursor-pointer"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        Skip to Quick View →
      </button>
    </div>
  );
}

function GoldCornerBracket({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const posClass =
    position === 'tl'
      ? 'top-2 left-2 rotate-0'
      : position === 'tr'
        ? 'top-2 right-2 rotate-90'
        : position === 'br'
          ? 'bottom-2 right-2 rotate-180'
          : 'bottom-2 left-2 -rotate-90';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={`pointer-events-none absolute h-9 w-9 text-[#B49355] sm:h-11 sm:w-11 ${posClass}`}
      fill="none"
    >
      <path
        d="M2 36V6C2 3.79086 3.79086 2 6 2H36L28 10H12C10.8954 10 10 10.8954 10 12V28L2 36Z"
        fill="rgba(180, 147, 85, 0.24)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="7" cy="7" r="1.6" fill="#e6c77e" />
    </svg>
  );
}
