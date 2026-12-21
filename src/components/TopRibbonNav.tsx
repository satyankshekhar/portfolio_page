import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpenText, FileText, Menu, X } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import type { ChapterId, PlayableChapterId, ThemeMode } from '../types/codex';
import { CandleToggle } from './CandleToggle';

interface TopRibbonNavProps {
  activeChapter: ChapterId;
  visitedChapters: PlayableChapterId[];
  theme: ThemeMode;
  onNavigate: (chapterId: ChapterId) => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
}

export function TopRibbonNav({
  activeChapter,
  visitedChapters,
  theme,
  onNavigate,
  onOpenResume,
  onToggleTheme,
}: TopRibbonNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleJump = (id: ChapterId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="brass-ribbon no-print sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
        {/* Left: Compact Book Brand */}
        <button
          type="button"
          onClick={() => handleJump('cover')}
          className="flex shrink-0 items-center gap-2 rounded-sm py-1 text-left transition-opacity hover:opacity-90 cursor-pointer"
          title="Return to Cover"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[var(--gold-hairline)] bg-[var(--gold-soft)] text-[var(--gold-bright)]">
            <BookOpenText className="h-3.5 w-3.5" />
          </span>
          <span
            className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ribbon-text)] sm:inline lg:hidden"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            The Folio
          </span>
        </button>

        {/* Center: Clean Brass Quick Bar Links */}
        <nav
          aria-label="Chapter quick links"
          className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex"
        >
          <NavLinkButton
            label="Cover"
            isActive={activeChapter === 'cover'}
            onClick={() => handleJump('cover')}
          />
          <span className="mx-1 h-3 w-px bg-[var(--ribbon-border)] opacity-60" aria-hidden="true" />
          {CHAPTERS.map((chapter) => {
            const isVisited = visitedChapters.includes(chapter.id as PlayableChapterId);
            return (
              <NavLinkButton
                key={chapter.id}
                label={chapter.navLabel}
                isActive={activeChapter === chapter.id}
                isVisited={isVisited}
                onClick={() => handleJump(chapter.id)}
              />
            );
          })}
        </nav>

        {/* Right: Quick Resume + Candle Night-Mode Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--wax-accent)]/90 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#f5e7cf] shadow-sm transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Quick Resume</span>
            <span className="sm:hidden">Resume</span>
          </button>

          <CandleToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-links"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--ribbon-border)] text-[var(--ribbon-text)] transition-colors hover:border-[var(--gold-accent)] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-links"
            aria-label="Mobile chapter links"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--ribbon-border)] bg-[var(--ribbon-bg)] lg:hidden"
          >
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-1.5 px-4 py-3 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => handleJump('cover')}
                className={`rounded-sm border px-2.5 py-2 text-left text-[11px] tracking-[0.06em] transition-colors cursor-pointer ${
                  activeChapter === 'cover'
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--ribbon-border)]/50 text-[var(--ribbon-text-muted)] hover:border-[var(--gold-hairline)] hover:text-[var(--ribbon-text)]'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Cover
              </button>
              {CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                const isVisited = visitedChapters.includes(chapter.id as PlayableChapterId);
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className={`flex items-center justify-between gap-1 rounded-sm border px-2.5 py-2 text-left text-[11px] tracking-[0.04em] transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                        : 'border-[var(--ribbon-border)]/50 text-[var(--ribbon-text-muted)] hover:border-[var(--gold-hairline)] hover:text-[var(--ribbon-text)]'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span className="truncate">{chapter.navLabel}</span>
                    {isVisited && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold-bright)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLinkButton({
  label,
  isActive,
  isVisited,
  onClick,
}: {
  label: string;
  isActive: boolean;
  isVisited?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`relative whitespace-nowrap px-2.5 py-1.5 text-[11.5px] tracking-[0.08em] transition-colors duration-200 cursor-pointer ${
        isActive
          ? 'text-[var(--gold-bright)]'
          : 'text-[var(--ribbon-text-muted)] hover:text-[var(--ribbon-text)]'
      }`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="inline-flex items-center gap-1.5">
        {label}
        {isVisited && !isActive && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--gold-accent)] opacity-80"
          />
        )}
      </span>
      {isActive && (
        <motion.span
          layoutId="quick-bar-active"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          className="absolute inset-x-1.5 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--gold-bright)] to-transparent"
        />
      )}
    </button>
  );
}
