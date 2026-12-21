import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, X } from 'lucide-react';
import { CHAPTERS, CHAPTER_ORDER } from '../data/chapters';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import type { ChapterId, PlayableChapterId } from '../types/codex';
import { EngravedDivider } from './FolioDecor';

interface MobileBottomNavProps {
  activeChapter: ChapterId;
  isCoverSealed: boolean;
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
}

/**
 * Mobile-only (<768px) fixed frosted-parchment bottom thumb-zone navigation bar
 * with safe-area padding and a smooth slide-up Parchment Index Drawer.
 */
export function MobileBottomNav({
  activeChapter,
  isCoverSealed,
  visitedChapters,
  onNavigate,
}: MobileBottomNavProps) {
  const prefersReduced = useReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);
  useBodyScrollLock(drawerOpen);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  // Hide bar while viewing the full-screen 100dvh leather cover
  if (activeChapter === 'cover' && isCoverSealed) {
    return null;
  }

  const currentIdx = CHAPTER_ORDER.indexOf(activeChapter);
  const prevId = currentIdx > 0 ? CHAPTER_ORDER[currentIdx - 1] : null;
  const nextId =
    currentIdx < CHAPTER_ORDER.length - 1 ? CHAPTER_ORDER[currentIdx + 1] : null;

  const activeChapterNum = CHAPTERS.findIndex((c) => c.id === activeChapter) + 1;
  const currentIndicatorLabel =
    activeChapter === 'cover' || activeChapterNum <= 0
      ? 'Welcome'
      : `Chapter ${activeChapterNum} / ${CHAPTERS.length}`;

  const handleSelect = (id: ChapterId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Fixed Bottom Thumb-Zone Navigation Bar */}
      <nav
        aria-label="Mobile chapter navigation"
        className="mobile-parchment-bar no-print fixed inset-x-0 bottom-0 z-40 border-t px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.28)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left: Prev */}
          <button
            type="button"
            disabled={!prevId}
            onClick={() => prevId && onNavigate(prevId)}
            className="inline-flex h-10 items-center justify-center rounded-sm border border-[var(--gold-accent)]/60 bg-[var(--gold-soft)]/50 px-3 text-[11px] font-semibold tracking-[0.06em] text-[var(--ink-primary)] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-default"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            ← Prev
          </button>

          {/* Center: Active Chapter Indicator / Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={`Open chapters index. Currently on ${currentIndicatorLabel}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-4 text-[11px] font-semibold tracking-[0.06em] text-[#f6e8cf] shadow-sm transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{currentIndicatorLabel}</span>
          </button>

          {/* Right: Next */}
          <button
            type="button"
            onClick={() => onNavigate(nextId ?? 'cover')}
            className="inline-flex h-10 items-center justify-center rounded-sm border border-[var(--gold-accent)]/80 bg-[var(--gold-soft)]/70 px-3 text-[11px] font-semibold tracking-[0.06em] text-[var(--ink-primary)] transition-colors cursor-pointer"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {nextId ? 'Next →' : 'Cover ↺'}
          </button>
        </div>
      </nav>

      {/* Smooth Slide-Up Parchment Index Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="no-print fixed inset-0 z-50 flex flex-col justify-end md:hidden">
            <motion.button
              type="button"
              aria-label="Close chapters drawer"
              onClick={() => setDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/62 backdrop-blur-[2px] cursor-pointer"
            />

            <motion.aside
              id="mobile-chapter-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Chapters Index"
              initial={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="parchment-surface relative z-10 max-h-[82dvh] overflow-y-auto overscroll-contain rounded-t-[14px] border-t-2 border-[var(--gold-accent)] px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-18px_40px_rgba(0,0,0,0.55)]"
            >
              {/* Drag-style handle bar */}
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--gold-accent)]/60"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div>
                  <p
                    className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[var(--wax-accent)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Pocket Journal Index
                  </p>
                  <h2
                    className="text-xl font-semibold tracking-[0.06em] text-[var(--ink-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Chapters · {currentIndicatorLabel}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close index"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold-hairline)] text-[var(--ink-secondary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <EngravedDivider className="relative z-10 my-3.5" />

              {/* Cover / Welcome row */}
              <button
                type="button"
                onClick={() => handleSelect('cover')}
                className={`relative z-10 mb-2 flex w-full items-center justify-between rounded-sm border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  activeChapter === 'cover'
                    ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)]/12 text-[var(--ink-primary)]'
                    : 'border-[var(--gold-hairline)]/65 text-[var(--ink-secondary)]'
                }`}
              >
                <span
                  className="text-[14px] font-semibold tracking-[0.05em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Cover / Welcome Page
                </span>
                <span
                  className="text-[10px] text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Front
                </span>
              </button>

              {/* All 6 Chapters with Illuminated Gold Checkmarks */}
              <ol className="relative z-10 space-y-2">
                {CHAPTERS.map((chapter) => {
                  const id = chapter.id as PlayableChapterId;
                  const isActive = activeChapter === id;
                  const isVisited = visitedChapters.includes(id);

                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-sm border px-3.5 py-3 text-left transition-all cursor-pointer ${
                          isActive
                            ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)]/14 shadow-[inset_3px_0_0_var(--wax-accent)]'
                            : 'border-[var(--gold-hairline)]/65 bg-[var(--parchment-light)]/25'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                              isVisited || isActive
                                ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--ink-primary)]'
                                : 'border-[var(--gold-hairline)] text-[var(--ink-muted)]'
                            }`}
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {chapter.roman}
                          </span>
                          <div className="min-w-0">
                            <span
                              className="block truncate text-[15px] font-semibold text-[var(--ink-primary)]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {chapter.title}
                            </span>
                            <span
                              className="block text-[10px] text-[var(--ink-muted)]"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {chapter.navLabel} · {chapter.pageRange}
                            </span>
                          </div>
                        </div>

                        {/* Illuminated Gold Checkmark for visited chapters */}
                        <span
                          aria-label={isVisited ? 'Visited' : 'Not yet visited'}
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isVisited
                              ? 'border-[#C9A968] bg-[#B49355]/25 text-[#D9B45F] shadow-[0_0_8px_rgba(180,147,85,0.45)]'
                              : 'border-[var(--gold-hairline)]/50 text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
