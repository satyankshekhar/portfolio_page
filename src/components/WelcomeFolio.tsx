import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { BOOK_META, CHAPTERS } from '../data/chapters';
import type { ChapterId, PlayableChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider, WaxSeal } from './FolioDecor';

interface WelcomeFolioProps {
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
  onResealCover: () => void;
}

/** Short, warm welcome page shown after breaking the wax seal. */
export function WelcomeFolio({
  visitedChapters,
  onNavigate,
  onResealCover,
}: WelcomeFolioProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[980px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70 p-5 md:p-12 lg:p-14">
        <CornerFlourish position="tl" className="absolute top-4 left-4 h-6 w-6" />
        <CornerFlourish position="tr" className="absolute top-4 right-4 h-6 w-6" />
        <CornerFlourish position="bl" className="absolute bottom-4 left-4 h-6 w-6" />
        <CornerFlourish position="br" className="absolute bottom-4 right-4 h-6 w-6" />

        <div className="relative z-10 mx-auto flex min-h-[440px] max-w-2xl flex-col items-center justify-between text-center">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--wax-accent)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Welcome Page
          </p>

          <div className="my-8 flex flex-col items-center">
            <WaxSeal monogram="SS" size="lg" className="mb-6" />

            <h1
              className="text-2xl font-semibold tracking-[0.08em] text-[var(--ink-primary)] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {BOOK_META.author}
            </h1>
            <p
              className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--forest-accent)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {BOOK_META.role}
            </p>

            <EngravedDivider className="my-6 w-full max-w-sm" />

            <p className="text-[19px] leading-[1.7] text-[var(--ink-primary)] sm:text-[21px]">
              {BOOK_META.welcomeText}
            </p>

            <motion.button
              type="button"
              onClick={() => onNavigate('about')}
              whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="mt-9 inline-flex items-center gap-2 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6e8cf] shadow-sm transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>Start Reading →</span>
            </motion.button>
          </div>

          <div className="w-full space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CHAPTERS.map((chapter) => {
                const isVisited = visitedChapters.includes(chapter.id as PlayableChapterId);
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onNavigate(chapter.id)}
                    className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-[11px] transition-colors md:min-h-0 md:px-2.5 md:py-1 md:text-[10.5px] cursor-pointer ${
                      isVisited
                        ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--gold-hairline)]/65 text-[var(--ink-muted)] hover:border-[var(--gold-accent)] hover:text-[var(--ink-primary)]'
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Ch. {chapter.roman} · {chapter.navLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onResealCover}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--wax-accent)] md:min-h-0 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <RotateCcw className="h-3 w-3" />
              <span>Close & Re-seal Cover</span>
            </button>
          </div>
        </div>

        {/* Bottom-right page curl (desktop/tablet; mobile uses unified corner curl hint) */}
        <motion.button
          type="button"
          onClick={() => onNavigate('about')}
          whileHover={prefersReduced ? undefined : { scale: 1.15 }}
          aria-label="Turn to Chapter I: About"
          title="Chapter I: About"
          className="corner-curl-next no-print hidden md:flex absolute right-0 bottom-0 z-20 h-12 w-12 items-end justify-end p-1.5 cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
        </motion.button>
      </article>
    </div>
  );
}
