import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { getChapterById } from '../data/chapters';
import type { PlayableChapterId } from '../types/codex';
import { WaxSeal } from './FolioDecor';

interface ReturnVisitorToastProps {
  returnTarget: PlayableChapterId | null;
  onResume: (target: PlayableChapterId) => void;
  onDismiss: () => void;
}

export function ReturnVisitorToast({
  returnTarget,
  onResume,
  onDismiss,
}: ReturnVisitorToastProps) {
  const targetMeta = returnTarget ? getChapterById(returnTarget) : undefined;

  return (
    <AnimatePresence>
      {returnTarget && targetMeta && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="no-print mx-auto w-full max-w-xl px-4 pt-4"
        >
          <div className="parchment-surface relative flex flex-col gap-3 rounded-sm border border-[var(--gold-accent)]/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative z-10 flex items-center gap-3">
              <WaxSeal monogram={targetMeta.roman} size="sm" />
              <div className="min-w-0">
                <p className="text-[15.5px] font-medium leading-snug text-[var(--ink-primary)]">
                  Welcome back! Pick up where you left off.
                </p>
                <p
                  className="text-[10.5px] text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Chapter {targetMeta.roman} — {targetMeta.navLabel}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex shrink-0 items-center gap-2 pl-11 sm:pl-0">
              <button
                type="button"
                onClick={() => onResume(returnTarget)}
                className="rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#f5e7cf] transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Jump Back
              </button>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss welcome note"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:text-[var(--wax-accent)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
