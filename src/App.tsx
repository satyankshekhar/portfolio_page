import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTER_ORDER } from './data/chapters';
import { useCodexStorage } from './hooks/useCodexStorage';
import type { ChapterId, PlayableChapterId } from './types/codex';
import {
  FLIP_DURATION_MS,
  type FlipTransition,
} from './components/BookPageFlipStage';
import { ManuscriptViewer } from './components/ManuscriptViewer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProgressBookmark } from './components/ProgressBookmark';
import { ResumeModal } from './components/ResumeModal';
import { ReturnVisitorToast } from './components/ReturnVisitorToast';
import { ScribeCursor } from './components/ScribeCursor';
import { StudyAtmosphere } from './components/StudyAtmosphere';
import { TopRibbonNav } from './components/TopRibbonNav';

export default function App() {
  const {
    theme,
    toggleTheme,
    visitedChapters,
    recordChapterVisit,
    returnTarget,
    dismissReturnToast,
  } = useCodexStorage();

  const [activeChapter, setActiveChapter] = useState<ChapterId>('cover');
  const [isCoverSealed, setIsCoverSealed] = useState<boolean>(true);
  const [isClosingBook, setIsClosingBook] = useState<boolean>(false);
  const [coverJustResealed, setCoverJustResealed] = useState<boolean>(false);
  const [flip, setFlip] = useState<FlipTransition | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const isFlippingRef = useRef(false);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const flipIdRef = useRef(0);
  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const navigateTo = useCallback(
    (nextChapter: ChapterId) => {
      // Lock rapid double-clicks / swipes while a 3D flip or closing sequence is running
      if (isFlippingRef.current || isClosingRef.current) return;

      const wasSealed = isCoverSealed && activeChapter === 'cover';
      if (!wasSealed && nextChapter === activeChapter) return;

      dismissReturnToast(false);
      recordChapterVisit(nextChapter);
      setIsCoverSealed(false);
      setCoverJustResealed(false);

      // Opening straight from the sealed leather cover swaps directly without slicing the cover
      if (wasSealed) {
        setActiveChapter(nextChapter);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const currIdx = CHAPTER_ORDER.indexOf(activeChapter);
      const nextIdx = CHAPTER_ORDER.indexOf(nextChapter);
      const direction: 1 | -1 = nextIdx >= currIdx ? 1 : -1;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      isFlippingRef.current = true;
      setActiveChapter(nextChapter);
      setFlip({
        from: activeChapter,
        to: nextChapter,
        direction,
        id: ++flipIdRef.current,
      });

      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      flipTimerRef.current = window.setTimeout(
        () => {
          setFlip(null);
          isFlippingRef.current = false;
          flipTimerRef.current = null;
          // Scroll newly revealed page cleanly to top right as the flip completes
          window.scrollTo({ top: 0, behavior: 'auto' });
        },
        prefersReduced ? 200 : FLIP_DURATION_MS
      );
    },
    [activeChapter, isCoverSealed, recordChapterVisit, dismissReturnToast]
  );

  const handleSealOpened = useCallback(() => {
    setIsCoverSealed(false);
    setCoverJustResealed(false);
    setActiveChapter('cover');
    setFlip(null);
    isFlippingRef.current = false;
    dismissReturnToast(false);
  }, [dismissReturnToast]);

  const handleResealCover = useCallback(() => {
    if (isFlippingRef.current || isClosingRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dismissReturnToast(false);
    isClosingRef.current = true;
    setFlip(null);
    setIsClosingBook(true);

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(
      () => {
        setIsClosingBook(false);
        isClosingRef.current = false;
        closeTimerRef.current = null;
        setActiveChapter('cover');
        setCoverJustResealed(true);
        setIsCoverSealed(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
      },
      prefersReduced ? 200 : 700
    );
  }, [dismissReturnToast]);

  const handleResumeChapter = useCallback(
    (target: PlayableChapterId) => {
      navigateTo(target);
      dismissReturnToast(false);
    },
    [navigateTo, dismissReturnToast]
  );

  // Left/Right arrow keys flip pages when no modal is open
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isResumeOpen || isFlippingRef.current || isClosingRef.current || isCoverSealed) return;
      if (document.querySelector('[role="dialog"]')) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const idx = CHAPTER_ORDER.indexOf(activeChapter);
      if (event.key === 'ArrowRight' && idx < CHAPTER_ORDER.length - 1) {
        navigateTo(CHAPTER_ORDER[idx + 1]);
      } else if (event.key === 'ArrowLeft' && idx > 0) {
        navigateTo(CHAPTER_ORDER[idx - 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter, isCoverSealed, isResumeOpen, navigateTo]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="codex-desk flex min-h-screen flex-col">
        {/* Soft floating dust motes & warm candlelight */}
        <StudyAtmosphere />

        {/* Brass Quick Bar (Desktop/Tablet unchanged; minimal antique parchment header on mobile) */}
        <TopRibbonNav
          activeChapter={activeChapter}
          isCoverSealed={isCoverSealed}
          visitedChapters={visitedChapters}
          theme={theme}
          onNavigate={navigateTo}
          onOpenResume={() => setIsResumeOpen(true)}
          onToggleTheme={toggleTheme}
        />

        {/* Return-Visitor Note */}
        <div className={activeChapter === 'cover' && isCoverSealed ? 'hidden md:block' : ''}>
          <ReturnVisitorToast
            returnTarget={returnTarget}
            onResume={handleResumeChapter}
            onDismiss={() => dismissReturnToast(true)}
          />
        </div>

        {/* Book Page Viewer with 3D Page-Flip Engine */}
        <ManuscriptViewer
          activeChapter={activeChapter}
          isCoverSealed={isCoverSealed}
          isClosingBook={isClosingBook}
          coverJustResealed={coverJustResealed}
          flip={flip}
          theme={theme}
          visitedChapters={visitedChapters}
          onNavigate={navigateTo}
          onToggleTheme={toggleTheme}
          onSealOpened={handleSealOpened}
          onResealCover={handleResealCover}
          onSkipToQuickView={() => navigateTo('about')}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Mobile Bottom Thumb-Zone Navigation & Slide-Up Index Drawer (<768px only) */}
        <MobileBottomNav
          activeChapter={activeChapter}
          isCoverSealed={isCoverSealed}
          visitedChapters={visitedChapters}
          onNavigate={navigateTo}
        />

        {/* Right-edge crimson progress bookmark */}
        <ProgressBookmark
          activeChapter={activeChapter}
          visitedChapters={visitedChapters}
          onNavigate={navigateTo}
        />

        {/* Quick Printable Resume Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Desktop-only mysterious context-aware cursor */}
        <ScribeCursor />
      </div>
    </MotionConfig>
  );
}
