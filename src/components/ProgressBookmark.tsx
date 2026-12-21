import { motion } from 'framer-motion';
import { CHAPTERS } from '../data/chapters';
import type { ChapterId, PlayableChapterId } from '../types/codex';
import { ChapterRune } from './FolioDecor';

interface ProgressBookmarkProps {
  activeChapter: ChapterId;
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
}

/** Crimson ribbon on the right edge showing which of the 6 chapters have been opened. */
export function ProgressBookmark({
  activeChapter,
  visitedChapters,
  onNavigate,
}: ProgressBookmarkProps) {
  const discoveredCount = visitedChapters.length;
  const totalCount = CHAPTERS.length;

  return (
    <aside aria-label="Reading progress bookmark" className="no-print">
      {/* Desktop: Vertical crimson ribbon */}
      <div className="hidden lg:flex fixed right-3 xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center">
        <div
          className="bookmark-ribbon relative flex w-11 flex-col items-center gap-2.5 rounded-t-sm border-x border-t border-[#d8b46d]/35 px-1.5 pt-3.5 pb-7"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 91%, 0 100%)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-[#d8b46d]/25"
          />

          <span
            className="relative z-10 text-[9px] font-semibold tracking-[0.14em] text-[#f0dab3]"
            style={{ fontFamily: 'var(--font-mono)' }}
            title={`${discoveredCount} of ${totalCount} chapters read`}
          >
            {discoveredCount}/{totalCount}
          </span>

          <div className="relative z-10 flex flex-col items-center gap-2">
            {CHAPTERS.map((chapter) => {
              const id = chapter.id as PlayableChapterId;
              const isVisited = visitedChapters.includes(id);
              const isActive = activeChapter === id;

              return (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  data-cursor="link"
                  whileHover={{ scale: 1.16 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label={`Chapter ${chapter.roman}: ${chapter.navLabel}${isVisited ? ' (opened)' : ''}`}
                  title={`Ch. ${chapter.roman} · ${chapter.navLabel}`}
                  className={`group relative flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#f0d18a] bg-[#2e1612]/90 text-[#f3d48c] shadow-[0_0_12px_rgba(226,193,115,0.58)]'
                      : isVisited
                        ? 'border-[#B49355] bg-[#3d1b18]/85 text-[#d8b468]'
                        : 'border-[#d6b99c]/25 bg-[#461919]/50 text-[#d8c1aa]/50 hover:border-[#B49355]/75 hover:text-[#e6cf9c]'
                  }`}
                >
                  <ChapterRune chapterId={id} className="h-3.5 w-3.5" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-9 whitespace-nowrap rounded-sm border border-[var(--gold-hairline)] bg-[#191410]/95 px-2.5 py-1 text-[10px] tracking-[0.06em] text-[#ecd9b3] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Ch. {chapter.roman} · {chapter.navLabel}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div
          className="mt-2 rounded-sm border border-[var(--gold-hairline)]/60 bg-[#17120e]/88 px-2 py-1 text-center text-[9px] uppercase leading-tight tracking-[0.1em] text-[#e5cfa4] shadow-md backdrop-blur-sm"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {discoveredCount} / {totalCount}
          <span className="block text-[8px] opacity-75">Opened</span>
        </div>
      </div>

      {/* Tablet only (768px–1023px): Compact bottom-right crimson progress pill; replaced on mobile by top 2px gold thread + bottom bar */}
      <div className="hidden md:flex lg:hidden fixed bottom-4 right-4 z-30 items-center gap-2 rounded-full border border-[#d8b46d]/45 bg-[#5d2424]/95 px-3 py-2 text-[#f1deb8] shadow-[0_8px_22px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {CHAPTERS.map((chapter) => {
            const isVisited = visitedChapters.includes(chapter.id as PlayableChapterId);
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                data-cursor="link"
                aria-label={`Jump to ${chapter.navLabel}`}
                className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'scale-125 bg-[#f7d992]'
                    : isVisited
                      ? 'bg-[#B49355]'
                      : 'bg-[#e6d3bd]/30'
                }`}
              />
            );
          })}
        </div>
        <span
          className="text-[10px] font-medium tracking-[0.1em]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {discoveredCount}/{totalCount}
        </span>
      </div>
    </aside>
  );
}
