import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS, CHAPTER_ORDER, getChapterById } from '../data/chapters';
import type { ChapterId, PlayableChapterId, ThemeMode } from '../types/codex';
import { BookPageFlipStage, type FlipTransition } from './BookPageFlipStage';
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
  flip: FlipTransition | null;
  theme: ThemeMode;
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
  onToggleTheme: () => void;
  onSealOpened: () => void;
  onResealCover: () => void;
  onSkipToQuickView: () => void;
  onOpenResume: () => void;
}

export function ManuscriptViewer({
  activeChapter,
  isCoverSealed,
  flip,
  theme,
  visitedChapters,
  onNavigate,
  onToggleTheme,
  onSealOpened,
  onResealCover,
  onSkipToQuickView,
  onOpenResume,
}: ManuscriptViewerProps) {
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);
  const showSealedTome = activeChapter === 'cover' && isCoverSealed;
  const [pulseCurlHint, setPulseCurlHint] = useState(false);

  // Subtle one-time mobile corner-curl hint pulse on first visit
  useEffect(() => {
    if (showSealedTome) return;
    try {
      const seen = window.localStorage.getItem('folio_curl_hint_seen');
      if (seen) return;
      setPulseCurlHint(true);
      window.localStorage.setItem('folio_curl_hint_seen', '1');
      const timer = window.setTimeout(() => setPulseCurlHint(false), 1800);
      return () => window.clearTimeout(timer);
    } catch {
      // Ignore storage failures
    }
  }, [showSealedTome]);

  const currentOrderIndex = CHAPTER_ORDER.indexOf(activeChapter);
  const prevId = currentOrderIndex > 0 ? CHAPTER_ORDER[currentOrderIndex - 1] : null;
  const nextId =
    currentOrderIndex < CHAPTER_ORDER.length - 1
      ? CHAPTER_ORDER[currentOrderIndex + 1]
      : null;

  const prevLabel = prevId
    ? prevId === 'cover'
      ? 'Welcome'
      : `Ch. ${getChapterById(prevId)?.roman} · ${getChapterById(prevId)?.navLabel}`
    : null;

  const nextLabel = nextId
    ? `Ch. ${getChapterById(nextId)?.roman} · ${getChapterById(nextId)?.navLabel}`
    : null;

  const hasHorizontalScrollAncestor = (node: HTMLElement | null, boundary: HTMLElement): boolean => {
    let curr = node;
    while (curr && curr !== boundary) {
      const style = window.getComputedStyle(curr);
      const scrollable = style.overflowX === 'auto' || style.overflowX === 'scroll';
      if (scrollable && curr.scrollWidth > curr.clientWidth + 4) {
        return true;
      }
      curr = curr.parentElement;
    }
    return false;
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (showSealedTome || flip || window.innerWidth >= 768) return;
    const target = event.target as HTMLElement | null;
    const ignored =
      Boolean(
        target?.closest('input, textarea, select, pre, code, [role="dialog"], [data-no-chapter-swipe]')
      ) || hasHorizontalScrollAncestor(target, event.currentTarget);
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignored };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignored || showSealedTome || flip || window.innerWidth >= 768) return;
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

  const renderChapter = (chapterId: ChapterId) => {
    const idx = CHAPTER_ORDER.indexOf(chapterId);
    const chPrevId = idx > 0 ? CHAPTER_ORDER[idx - 1] : null;
    const chNextId = idx < CHAPTER_ORDER.length - 1 ? CHAPTER_ORDER[idx + 1] : null;

    const chPrevTarget = chPrevId
      ? {
          id: chPrevId,
          label:
            chPrevId === 'cover'
              ? 'Welcome'
              : `Ch. ${getChapterById(chPrevId)?.roman} · ${getChapterById(chPrevId)?.navLabel}`,
        }
      : null;

    const chNextTarget = chNextId
      ? {
          id: chNextId,
          label: `Ch. ${getChapterById(chNextId)?.roman} · ${getChapterById(chNextId)?.navLabel}`,
        }
      : null;

    switch (chapterId) {
      case 'cover':
        return (
          <WelcomeFolio
            visitedChapters={visitedChapters}
            onNavigate={onNavigate}
            onResealCover={onResealCover}
          />
        );
      case 'about':
        return (
          <ChapterOneFolio
            prevTarget={chPrevTarget}
            nextTarget={chNextTarget}
            onNavigate={onNavigate}
          />
        );
      case 'skills':
        return (
          <ChapterTwoFolio
            prevTarget={chPrevTarget}
            nextTarget={chNextTarget}
            onNavigate={onNavigate}
          />
        );
      case 'projects':
        return (
          <ChapterThreeFolio
            prevTarget={chPrevTarget}
            nextTarget={chNextTarget}
            onNavigate={onNavigate}
          />
        );
      case 'research-coding':
        return (
          <ChapterFourFolio
            prevTarget={chPrevTarget}
            nextTarget={chNextTarget}
            onNavigate={onNavigate}
          />
        );
      case 'notes':
        return (
          <ChapterFiveFolio
            prevTarget={chPrevTarget}
            nextTarget={chNextTarget}
            onNavigate={onNavigate}
          />
        );
      case 'contact':
        return (
          <ChapterSixFolio
            prevTarget={chPrevTarget}
            onNavigate={onNavigate}
            onOpenResume={onOpenResume}
          />
        );
    }
  };

  return (
    <main
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative z-10 mx-auto w-full max-w-[1300px] flex-1 overflow-x-clip ${
        showSealedTome
          ? 'p-0 md:px-10 md:pt-6 md:pb-20 lg:pr-20 lg:pl-10 lg:pb-14'
          : 'px-3 pt-4 pb-[calc(6.75rem+env(safe-area-inset-bottom))] sm:px-6 md:px-10 md:pt-6 md:pb-20 lg:pr-20 lg:pl-10 lg:pb-14'
      }`}
    >
      {showSealedTome ? (
        <TomeCoverScreen
          theme={theme}
          onToggleTheme={onToggleTheme}
          onSealOpened={onSealOpened}
          onSkipToQuickView={onSkipToQuickView}
          onOpenResume={onOpenResume}
        />
      ) : (
        <div className="relative">
          <BookPageFlipStage
            restingChapter={activeChapter}
            flip={flip}
            renderChapter={renderChapter}
          />

          {/* Subtle mobile bottom-right corner curl hint (pulses gently once on first visit) */}
          {nextId && !flip && (
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              aria-label={`Turn corner to ${nextLabel ?? 'next page'}`}
              title="Swipe left or tap corner to turn page"
              className={`corner-curl-next no-print md:hidden absolute right-0 bottom-0 z-20 flex items-end justify-end p-1.5 cursor-pointer ${
                pulseCurlHint ? 'animate-curl-hint' : ''
              }`}
            >
              <ChevronRight className="relative z-10 h-3.5 w-3.5 text-[var(--ink-primary)] opacity-85" />
            </button>
          )}
        </div>
      )}

      {/* Bottom Previous / Next Page Bar (Desktop/Tablet `md:`+ unchanged; mobile uses fixed bottom thumb bar) */}
      {!showSealedTome && (
        <nav
          aria-label="Turn pages"
          className="no-print mx-auto mt-6 hidden max-w-[1140px] items-center justify-between gap-3 md:flex"
        >
          {prevId && prevLabel ? (
            <button
              type="button"
              disabled={Boolean(flip)}
              onClick={() => onNavigate(prevId)}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--ribbon-border)] bg-[#19140f]/82 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ribbon-text)] transition-colors hover:border-[var(--gold-accent)] hover:text-[var(--gold-bright)] disabled:opacity-55 cursor-pointer"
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
              disabled={Boolean(flip)}
              onClick={() => onNavigate(nextId)}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[#201912]/88 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--gold-bright)] transition-colors hover:border-[var(--gold-bright)] hover:bg-[#2a2016] disabled:opacity-55 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="hidden sm:inline">{nextLabel}</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={Boolean(flip)}
              onClick={() => onNavigate('cover')}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[#201912]/88 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--gold-bright)] transition-colors hover:border-[var(--gold-bright)] hover:bg-[#2a2016] disabled:opacity-55 cursor-pointer"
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
