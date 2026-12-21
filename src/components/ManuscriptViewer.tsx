import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS, CHAPTER_ORDER, getChapterById } from '../data/chapters';
import type { ChapterId, PlayableChapterId, ThemeMode } from '../types/codex';
import { ChapterFiveFolio } from './ChapterFiveFolio';
import { ChapterFourFolio } from './ChapterFourFolio';
import { ChapterOneFolio } from './ChapterOneFolio';
import { ChapterSixFolio } from './ChapterSixFolio';
import { ChapterThreeFolio } from './ChapterThreeFolio';
import { ChapterTwoFolio } from './ChapterTwoFolio';
import { TomeCoverScreen } from './TomeCoverScreen';
import { WelcomeFolio } from './WelcomeFolio';

interface ManuscriptViewerProps {
  activeChapter: ChapterId;
  isCoverSealed: boolean;
  direction: number;
  theme: ThemeMode;
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
  onToggleTheme: () => void;
  onSealOpened: () => void;
  onResealCover: () => void;
  onSkipToQuickView: () => void;
  onOpenResume: () => void;
}

const pageTurnVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    rotateY: direction >= 0 ? 18 : -18,
    skewY: direction >= 0 ? -1.2 : 1.2,
    x: direction >= 0 ? 40 : -40,
    scale: 0.97,
    transformOrigin: direction >= 0 ? 'left center' : 'right center',
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    skewY: 0,
    x: 0,
    scale: 1,
    transformOrigin: 'center center',
  },
  exit: (direction: number) => ({
    opacity: 0,
    rotateY: direction >= 0 ? -22 : 22,
    skewY: direction >= 0 ? 1.5 : -1.5,
    x: direction >= 0 ? -44 : 44,
    scale: 0.97,
    transformOrigin: direction >= 0 ? 'left center' : 'right center',
  }),
};

const reducedMotionVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export function ManuscriptViewer({
  activeChapter,
  isCoverSealed,
  direction,
  theme,
  visitedChapters,
  onNavigate,
  onToggleTheme,
  onSealOpened,
  onResealCover,
  onSkipToQuickView,
  onOpenResume,
}: ManuscriptViewerProps) {
  const prefersReduced = useReducedMotion();
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);
  const showSealedTome = activeChapter === 'cover' && isCoverSealed;

  const currentOrderIndex = CHAPTER_ORDER.indexOf(activeChapter);
  const prevId = currentOrderIndex > 0 ? CHAPTER_ORDER[currentOrderIndex - 1] : null;
  const nextId =
    currentOrderIndex < CHAPTER_ORDER.length - 1
      ? CHAPTER_ORDER[currentOrderIndex + 1]
      : null;

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (showSealedTome || window.innerWidth >= 768) return;
    const target = event.target as HTMLElement | null;
    const ignored = Boolean(
      target?.closest('input, textarea, select, pre, code, [role="dialog"], [data-no-chapter-swipe]')
    );
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignored };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignored || showSealedTome || window.innerWidth >= 768) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

    if (dx < 0 && nextId) {
      onNavigate(nextId);
    } else if (dx > 0 && prevId) {
      onNavigate(prevId);
    }
  };

  const prevLabel = prevId
    ? prevId === 'cover'
      ? 'Welcome'
      : `Ch. ${getChapterById(prevId)?.roman} · ${getChapterById(prevId)?.navLabel}`
    : null;

  const nextLabel = nextId
    ? `Ch. ${getChapterById(nextId)?.roman} · ${getChapterById(nextId)?.navLabel}`
    : null;

  const activeMeta = getChapterById(activeChapter);
  const viewKey = showSealedTome ? 'sealed-tome' : activeChapter;

  return (
    <main
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative z-10 mx-auto w-full max-w-[1300px] flex-1 overflow-x-clip ${
        showSealedTome
          ? 'p-0 md:px-10 md:pt-6 md:pb-20 lg:pr-20 lg:pl-10 lg:pb-14'
          : 'px-3 pt-4 pb-24 sm:px-6 md:px-10 md:pt-6 md:pb-20 lg:pr-20 lg:pl-10 lg:pb-14'
      }`}
    >
      <div className="manuscript-perspective relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={viewKey}
            custom={direction}
            variants={prefersReduced ? reducedMotionVariants : pageTurnVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: prefersReduced ? 0.14 : 0.44,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {!prefersReduced && !showSealedTome && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.38, x: direction >= 0 ? '38%' : '-38%' }}
                animate={{ opacity: 0, x: direction >= 0 ? '-52%' : '52%' }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[40%] -translate-x-1/2 rounded-[3px] bg-gradient-to-r from-transparent via-[#1c130a]/40 to-transparent"
              />
            )}

            {showSealedTome ? (
              <TomeCoverScreen
                theme={theme}
                onToggleTheme={onToggleTheme}
                onSealOpened={onSealOpened}
                onSkipToQuickView={onSkipToQuickView}
                onOpenResume={onOpenResume}
              />
            ) : activeChapter === 'cover' || !activeMeta ? (
              <WelcomeFolio
                visitedChapters={visitedChapters}
                onNavigate={onNavigate}
                onResealCover={onResealCover}
              />
            ) : activeChapter === 'about' ? (
              <ChapterOneFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                nextTarget={nextId && nextLabel ? { id: nextId, label: nextLabel } : null}
                onNavigate={onNavigate}
              />
            ) : activeChapter === 'skills' ? (
              <ChapterTwoFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                nextTarget={nextId && nextLabel ? { id: nextId, label: nextLabel } : null}
                onNavigate={onNavigate}
              />
            ) : activeChapter === 'projects' ? (
              <ChapterThreeFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                nextTarget={nextId && nextLabel ? { id: nextId, label: nextLabel } : null}
                onNavigate={onNavigate}
              />
            ) : activeChapter === 'research-coding' ? (
              <ChapterFourFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                nextTarget={nextId && nextLabel ? { id: nextId, label: nextLabel } : null}
                onNavigate={onNavigate}
              />
            ) : activeChapter === 'notes' ? (
              <ChapterFiveFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                nextTarget={nextId && nextLabel ? { id: nextId, label: nextLabel } : null}
                onNavigate={onNavigate}
              />
            ) : (
              <ChapterSixFolio
                prevTarget={prevId && prevLabel ? { id: prevId, label: prevLabel } : null}
                onNavigate={onNavigate}
                onOpenResume={onOpenResume}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Previous / Next Page Bar (Desktop/Tablet `md:`+ unchanged; mobile uses fixed bottom thumb bar) */}
      {!showSealedTome && (
        <nav
          aria-label="Turn pages"
          className="no-print mx-auto mt-6 hidden max-w-[1140px] items-center justify-between gap-3 md:flex"
        >
          {prevId && prevLabel ? (
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--ribbon-border)] bg-[#19140f]/82 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ribbon-text)] transition-colors hover:border-[var(--gold-accent)] hover:text-[var(--gold-bright)] cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{prevLabel}</span>
              <span className="sm:hidden">Previous</span>
            </button>
          ) : (
            <div />
          )}

          <span
            className="hidden text-[10px] uppercase tracking-[0.18em] text-[#b9a582]/75 md:inline"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {visitedChapters.length} / {CHAPTERS.length} Chapters Opened
          </span>

          {nextId && nextLabel ? (
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[#201912]/88 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--gold-bright)] transition-colors hover:border-[var(--gold-bright)] hover:bg-[#2a2016] cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="hidden sm:inline">{nextLabel}</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('cover')}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[#201912]/88 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--gold-bright)] transition-colors hover:border-[var(--gold-bright)] hover:bg-[#2a2016] cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>Back to Welcome</span>
            </button>
          )}
        </nav>
      )}
    </main>
  );
}
