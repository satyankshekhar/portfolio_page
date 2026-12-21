import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import type { ChapterId } from '../types/codex';
import { CornerFlourish } from './FolioDecor';
import { ProjectEmblem } from './ProjectEmblem';
import { ProjectModal } from './ProjectModal';

interface ChapterThreeFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  nextTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
}

/** Chapter III — Projects ("Things I've Built"). Mobile: snap carousel; Desktop unchanged. */
export function ChapterThreeFolio({
  prevTarget,
  nextTarget,
  onNavigate,
}: ChapterThreeFolioProps) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const selectedIndex = selectedId
    ? PROJECTS.findIndex((p) => p.id === selectedId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    setSelectedId(PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    setSelectedId(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id);
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.86;
    if (cardWidth <= 0) return;
    const next = Math.max(
      0,
      Math.min(PROJECTS.length - 1, Math.round(el.scrollLeft / cardWidth))
    );
    setCarouselIdx(next);
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[idx] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setCarouselIdx(idx);
  };

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1140px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70 p-5 md:p-9 lg:p-11">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-3.5 right-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-3.5 right-3.5 z-10 h-6 w-6" />

        <div className="relative z-10">
          <header className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--gold-hairline)]/65 pb-4">
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Chapter III — Projects
              </p>
              <h1
                className="mt-1 text-2xl font-semibold tracking-[0.06em] text-[var(--ink-primary)] sm:text-[30px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Things I've Built
              </h1>
            </div>
            <p className="text-[14px] italic text-[var(--ink-muted)] md:text-[15px]">
              <span className="md:hidden">Swipe to browse artifacts</span>
              <span className="hidden md:inline">Click any pedestal to inspect details & Blueprint View.</span>
            </p>
          </header>

          {/* ================= MOBILE (<768px): Horizontal Snap Carousel ================= */}
          <div className="mt-5 md:hidden" data-no-chapter-swipe>
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-2 pb-2"
            >
              {PROJECTS.map((project) => (
                <article
                  key={`carousel-${project.id}`}
                  className="flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-[4px] border border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/30 shadow-sm"
                >
                  <div className="relative flex h-32 items-center justify-center border-b border-[var(--gold-hairline)]/60 bg-[var(--parchment-base)]/45 p-3">
                    <ProjectEmblem id={project.id} className="h-full w-full max-w-[200px]" />
                    <span
                      className="absolute top-2 left-2.5 text-[10px] font-semibold text-[var(--gold-accent)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {project.roman} / V
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h2
                        className="text-[18px] font-semibold leading-snug text-[var(--ink-primary)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {project.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[15.5px] leading-snug text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={`mt-${t}`}
                            className="rounded-[2px] border border-[var(--gold-hairline)]/75 bg-[var(--parchment-base)]/40 px-2 py-0.5 text-[10px] text-[var(--ink-primary)]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f6e8cf] cursor-pointer"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Inspect →
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Subtle Dot Indicators with comfortable touch targets */}
            <div className="mt-2 flex items-center justify-center gap-0.5">
              {PROJECTS.map((project, idx) => (
                <button
                  key={`dot-${project.id}`}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Show project ${idx + 1}: ${project.title}`}
                  className="inline-flex min-h-[44px] min-w-[36px] items-center justify-center p-1 cursor-pointer"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all ${
                      idx === carouselIdx
                        ? 'w-7 bg-[var(--wax-accent)]'
                        : 'w-2.5 bg-[var(--gold-accent)]/45'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ================= DESKTOP (`md:` and above): 100% UNCHANGED ================= */}
          <div className="hidden md:grid mt-6 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                className={`group flex flex-col overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/75 bg-[var(--parchment-light)]/25 text-left transition-all hover:border-[var(--wax-accent)] hover:bg-[var(--gold-soft)]/45 hover:shadow-[0_10px_24px_rgba(48,37,28,0.16)] cursor-pointer ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative flex h-28 items-center justify-center border-b border-[var(--gold-hairline)]/60 bg-[var(--parchment-base)]/45 p-3">
                  <ProjectEmblem
                    id={project.id}
                    className="h-full w-full max-w-[210px] transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <span
                    className="absolute top-2 left-2.5 text-[10px] font-semibold text-[var(--gold-accent)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {project.roman}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2
                      className="text-[17.5px] font-semibold leading-snug tracking-[0.03em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--wax-accent)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--gold-hairline)]/60 pt-2.5">
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-[2px] border border-[var(--gold-hairline)]/70 px-1.5 py-0.5 text-[9.5px] text-[var(--ink-primary)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span
                          className="px-1 py-0.5 text-[9.5px] text-[var(--ink-muted)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>

                    <span
                      className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--wax-accent)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Open →
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-6 hidden md:flex items-center justify-between px-4 text-[11px] text-[var(--ink-muted)] sm:px-0">
            <span style={{ fontFamily: 'var(--font-mono)' }}>p. 5</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>p. 6</span>
          </div>
        </div>

        {prevTarget && (
          <motion.button
            type="button"
            onClick={() => onNavigate(prevTarget.id)}
            whileHover={prefersReduced ? undefined : { scale: 1.15 }}
            aria-label={`Previous: ${prevTarget.label}`}
            title={`Previous: ${prevTarget.label}`}
            className="corner-curl-prev no-print hidden md:flex absolute bottom-0 left-0 z-20 h-12 w-12 items-end justify-start p-1.5 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
          </motion.button>
        )}
        {nextTarget && (
          <motion.button
            type="button"
            onClick={() => onNavigate(nextTarget.id)}
            whileHover={prefersReduced ? undefined : { scale: 1.15 }}
            aria-label={`Next: ${nextTarget.label}`}
            title={`Next: ${nextTarget.label}`}
            className="corner-curl-next no-print hidden md:flex absolute right-0 bottom-0 z-20 h-12 w-12 items-end justify-end p-1.5 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
          </motion.button>
        )}
      </article>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
