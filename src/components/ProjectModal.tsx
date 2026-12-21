import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Search, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { EngravedDivider } from './FolioDecor';
import { ProjectBlueprintView, ProjectEmblem } from './ProjectEmblem';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Project details modal:
 * - Mobile (`<768px`): slide-up 85dvh Bottom Sheet with drag handle & prominent Blueprint View switch above illustration
 * - Desktop (`md:`+): centered manuscript modal
 */
export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const prefersReduced = useReducedMotion();
  const [showBlueprint, setShowBlueprint] = useState(false);
  useBodyScrollLock(Boolean(project));

  useEffect(() => {
    setShowBlueprint(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.stopPropagation();
        onNext();
      } else if (event.key === 'ArrowLeft') {
        event.stopPropagation();
        onPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [project, onClose, onPrev, onNext]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
          <motion.button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 bg-black/74 backdrop-blur-[3px] cursor-pointer"
          />

          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 80, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 90, scale: 0.99 }
            }
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="parchment-surface relative z-10 h-[85dvh] w-full overflow-y-auto overscroll-contain rounded-t-[18px] border-t-2 border-[var(--gold-accent)] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:h-auto md:max-h-[90vh] md:max-w-3xl md:rounded-[3px] md:border md:border-[var(--gold-accent)]/85 md:p-8"
          >
            {/* Mobile drag handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1 w-11 rounded-full bg-[var(--gold-accent)]/60 md:hidden"
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-3 border-b border-[var(--gold-hairline)]/70 pb-3.5">
              <div>
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Project {project.roman}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 text-xl font-semibold leading-snug tracking-[0.04em] text-[var(--ink-primary)] md:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--gold-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--wax-accent)] hover:text-[var(--wax-accent)] md:h-9 md:w-9 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile prominent Blueprint View pill switch ABOVE illustration */}
            <div className="relative z-10 mt-4 flex items-center justify-center md:hidden">
              <div className="grid w-full grid-cols-2 rounded-full border border-[var(--gold-accent)]/80 bg-[var(--gold-soft)]/60 p-1">
                <button
                  type="button"
                  onClick={() => setShowBlueprint(false)}
                  className={`min-h-[40px] rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    !showBlueprint
                      ? 'bg-[var(--wax-accent)] text-[#f6e8cf]'
                      : 'text-[var(--ink-primary)]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Emblem View
                </button>
                <button
                  type="button"
                  onClick={() => setShowBlueprint(true)}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    showBlueprint
                      ? 'bg-[#1B242B] text-[#E2C992]'
                      : 'text-[var(--ink-primary)]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Blueprint View</span>
                </button>
              </div>
            </div>

            {/* Illustration / Blueprint Switch Area */}
            <div className="relative z-10 mt-3.5 space-y-3 md:mt-5">
              <div className="min-h-[155px] overflow-hidden rounded-sm">
                <AnimatePresence mode="wait">
                  {showBlueprint ? (
                    <motion.div
                      key="blueprint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="min-h-[155px]"
                    >
                      <ProjectBlueprintView project={project} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="emblem"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="flex min-h-[155px] items-center justify-center rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--parchment-light)]/40 p-5"
                    >
                      <ProjectEmblem id={project.id} className="h-28 w-full max-w-xs" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* Desktop Blueprint View toggle */}
                <button
                  type="button"
                  onClick={() => setShowBlueprint((prev) => !prev)}
                  data-cursor="inspect"
                  aria-pressed={showBlueprint}
                  className={`hidden md:inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    showBlueprint
                      ? 'border-[#67E8F9]/80 bg-[#1B242B] text-[#E2C992]'
                      : 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--ink-primary)] hover:border-[var(--wax-accent)]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>{showBlueprint ? 'Show Illustration' : 'Blueprint View'}</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#f6e8cf] transition-colors hover:bg-[var(--wax-highlight)] md:min-h-0 md:w-auto md:py-1.5"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Full Description, Highlights & Tech Tags */}
            <div className="relative z-10 mt-5 space-y-4">
              <p className="text-[16.5px] leading-[1.68] text-[var(--ink-primary)] md:text-[17px]">
                {project.fullDescription}
              </p>

              <div>
                <h3
                  className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Highlights
                </h3>
                <ul className="mt-2 space-y-1.5 rounded-sm border border-[var(--gold-hairline)]/70 bg-[var(--gold-soft)]/40 p-3.5 text-[15.5px] text-[var(--ink-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-xs text-[var(--gold-accent)]">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--forest-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Tech Stack
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--parchment-light)]/50 px-2.5 py-1 text-[11px] font-medium text-[var(--ink-primary)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <EngravedDivider className="relative z-10 my-5" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onPrev}
                data-cursor="turn-prev"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-sm border border-[var(--gold-hairline)] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] hover:border-[var(--gold-accent)] hover:bg-[var(--gold-soft)] md:min-h-0 cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>
              <span
                className="text-[10px] text-[var(--ink-muted)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {project.roman} / V
              </span>
              <button
                type="button"
                onClick={onNext}
                data-cursor="turn-next"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-sm border border-[var(--gold-accent)] bg-[var(--gold-soft)] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] hover:border-[var(--wax-accent)] hover:bg-[var(--wax-accent)] hover:text-[#f6e8cf] md:min-h-0 cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
