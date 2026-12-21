import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTER_ORDER } from './data/chapters';
import { useCodexStorage } from './hooks/useCodexStorage';
import type { ChapterId, PlayableChapterId } from './types/codex';
import { ManuscriptViewer } from './components/ManuscriptViewer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProgressBookmark } from './components/ProgressBookmark';
import { ResumeModal } from './components/ResumeModal';
import { ReturnVisitorToast } from './components/ReturnVisitorToast';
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
  const [direction, setDirection] = useState<number>(1);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const navigateTo = useCallback(
    (nextChapter: ChapterId) => {
      setIsCoverSealed(false);
      setActiveChapter((current) => {
        if (current === nextChapter) return current;
        const currIdx = CHAPTER_ORDER.indexOf(current);
        const nextIdx = CHAPTER_ORDER.indexOf(nextChapter);
        setDirection(nextIdx >= currIdx ? 1 : -1);
        return nextChapter;
      });
      recordChapterVisit(nextChapter);
      dismissReturnToast(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [recordChapterVisit, dismissReturnToast]
  );

  const handleSealOpened = useCallback(() => {
    setDirection(1);
    setIsCoverSealed(false);
    setActiveChapter('cover');
    dismissReturnToast(false);
  }, [dismissReturnToast]);

  const handleResealCover = useCallback(() => {
    setDirection(-1);
    setActiveChapter('cover');
    setIsCoverSealed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
      if (isResumeOpen) return;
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
  }, [activeChapter, isResumeOpen, navigateTo]);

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

        {/* Book Page Viewer */}
        <ManuscriptViewer
          activeChapter={activeChapter}
          isCoverSealed={isCoverSealed}
          direction={direction}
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
      </div>
    </MotionConfig>
  );
}
