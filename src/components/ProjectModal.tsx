import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Search, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { EngravedDivider } from './FolioDecor';
import { ProjectBlueprintView, ProjectEmblem } from './ProjectEmblem';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const prefersReduced = useReducedMotion();
  const [showBlueprint, setShowBlueprint] = useState(false);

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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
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
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="parchment-surface relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[3px] border border-[var(--gold-accent)]/85 p-5 sm:p-8"
          >
            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-3 border-b border-[var(--gold-hairline)]/70 pb-4">
              <div>
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Project {project.roman}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 text-xl font-semibold tracking-[0.04em] text-[var(--ink-primary)] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--gold-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--wax-accent)] hover:text-[var(--wax-accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Illustration / Blueprint Switch Area */}
            <div className="relative z-10 mt-5 space-y-3">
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
                <button
                  type="button"
                  onClick={() => setShowBlueprint((prev) => !prev)}
                  aria-pressed={showBlueprint}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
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
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#f6e8cf] transition-colors hover:bg-[var(--wax-highlight)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Full Description, Highlights & Tech Tags */}
            <div className="relative z-10 mt-5 space-y-4">
              <p className="text-[17px] leading-[1.68] text-[var(--ink-primary)]">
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
                className="inline-flex items-center gap-1 rounded-sm border border-[var(--gold-hairline)] px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] hover:border-[var(--gold-accent)] hover:bg-[var(--gold-soft)] cursor-pointer"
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
                className="inline-flex items-center gap-1 rounded-sm border border-[var(--gold-accent)] bg-[var(--gold-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] hover:border-[var(--wax-accent)] hover:bg-[var(--wax-accent)] hover:text-[#f6e8cf] cursor-pointer"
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
