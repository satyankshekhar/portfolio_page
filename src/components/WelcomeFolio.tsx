import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { BOOK_META, CHAPTERS } from '../data/chapters';
import type { ChapterId, PlayableChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider, WaxSeal } from './FolioDecor';

interface WelcomeFolioProps {
  visitedChapters: PlayableChapterId[];
  onNavigate: (chapterId: ChapterId) => void;
  onResealCover: () => void;
}

const TOC_ENTRIES: Array<{ id: PlayableChapterId; page: string; subtitle: string }> = [
  { id: 'about', page: '01', subtitle: 'Background, story, education & journey map' },
  { id: 'skills', page: '03', subtitle: 'Languages, AI/ML, backend & systems tools' },
  { id: 'projects', page: '05', subtitle: 'Five real builds with blueprint diagrams' },
  { id: 'research-coding', page: '07', subtitle: 'COMSNETS 2027 paper & coding milestones' },
  { id: 'notes', page: '09', subtitle: 'Short practical logs & a hidden note' },
  { id: 'contact', page: '11', subtitle: 'Direct links, resume & a blank letter' },
];

/**
 * Welcome Spread (Pages i–ii):
 * - Desktop (`md:`+): True two-page spread with Frontispiece/Author's Note (Page i)
 *   and classic dotted-leader Table of Contents (Page ii).
 * - Mobile (`<768px`): Unchanged single warm welcome card.
 */
export function WelcomeFolio({
  visitedChapters,
  onNavigate,
  onResealCover,
}: WelcomeFolioProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* ================= MOBILE (<768px): 100% UNCHANGED ================= */}
      <div className="md:hidden folio-book-frame mx-auto w-full max-w-[980px]">
        <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70 p-5">
          <CornerFlourish position="tl" className="absolute top-4 left-4 h-6 w-6" />
          <CornerFlourish position="tr" className="absolute top-4 right-4 h-6 w-6" />
          <CornerFlourish position="bl" className="absolute bottom-4 left-4 h-6 w-6" />
          <CornerFlourish position="br" className="absolute bottom-4 right-4 h-6 w-6" />

          <div className="relative z-10 mx-auto flex min-h-[440px] max-w-2xl flex-col items-center justify-between text-center">
            <p
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--wax-accent)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Welcome Page
            </p>

            <div className="my-8 flex flex-col items-center">
              <WaxSeal monogram="SS" size="lg" className="mb-6" />

              <h1
                className="text-2xl font-semibold tracking-[0.08em] text-[var(--ink-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {BOOK_META.author}
              </h1>
              <p
                className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--forest-accent)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {BOOK_META.role}
              </p>

              <EngravedDivider className="my-6 w-full max-w-sm" />

              <p className="text-[19px] leading-[1.7] text-[var(--ink-primary)]">
                {BOOK_META.welcomeText}
              </p>

              <motion.button
                type="button"
                onClick={() => onNavigate('about')}
                whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="mt-9 inline-flex items-center gap-2 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6e8cf] shadow-sm transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>Start Reading →</span>
              </motion.button>
            </div>

            <div className="w-full space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {CHAPTERS.map((chapter) => {
                  const isVisited = visitedChapters.includes(chapter.id as PlayableChapterId);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => onNavigate(chapter.id)}
                      className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-[11px] transition-colors cursor-pointer ${
                        isVisited
                          ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--gold-hairline)]/65 text-[var(--ink-muted)] hover:border-[var(--gold-accent)] hover:text-[var(--ink-primary)]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Ch. {chapter.roman} · {chapter.navLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onResealCover}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--wax-accent)] cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Close & Re-seal Cover</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* ================= DESKTOP (`md:`+): Pages i & ii — Frontispiece + Classic ToC ================= */}
      <div className="hidden md:block folio-book-frame w-full">
        <article className="parchment-surface relative overflow-hidden">
          <div className="relative z-10 grid min-h-[640px] grid-cols-2">
            {/* LEFT PAGE (Page i — Frontispiece / Author's Note) */}
            <section className="relative flex flex-col justify-between px-12 pt-11 pb-11 pr-14">
              {/* Fine-line illustrated bookplate border inside left page */}
              <div className="relative flex flex-1 flex-col justify-between rounded-[2px] border border-[var(--gold-hairline)]/70 p-8">
                <CornerFlourish position="tl" className="absolute top-1.5 left-1.5 h-5 w-5" />
                <CornerFlourish position="tr" className="absolute top-1.5 right-1.5 h-5 w-5" />
                <CornerFlourish position="bl" className="absolute bottom-1.5 left-1.5 h-5 w-5" />
                <CornerFlourish position="br" className="absolute bottom-1.5 right-1.5 h-5 w-5" />

                {/* Wax Seal + Compass Bookplate Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative flex items-center justify-center gap-4">
                    <span aria-hidden="true" className="h-px w-12 bg-[var(--gold-accent)]/60" />
                    <WaxSeal monogram="SS" size="lg" />
                    <span aria-hidden="true" className="h-px w-12 bg-[var(--gold-accent)]/60" />
                  </div>

                  {/* Subtle engraved compass ring */}
                  <svg
                    viewBox="0 0 120 20"
                    className="mt-3 h-4 w-28 text-[var(--gold-accent)] opacity-75"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M4 10H46M74 10H116" stroke="currentColor" strokeWidth="0.9" />
                    <path d="M60 2L66 10L60 18L54 10L60 2Z" stroke="currentColor" strokeWidth="1" />
                    <circle cx="60" cy="10" r="1.8" fill="var(--wax-accent)" />
                  </svg>

                  <h1
                    className="mt-4 text-[25px] font-semibold leading-snug tracking-[0.07em] text-[var(--ink-primary)] lg:text-[28px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {BOOK_META.title}
                  </h1>
                  <p
                    className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--forest-accent)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {BOOK_META.subtitle}
                  </p>
                </div>

                {/* Short, warm 2-paragraph Author's Note with Drop Cap */}
                <div className="my-6 space-y-4 text-left text-[17.5px] leading-[1.72] text-[var(--ink-primary)]">
                  <p className="codex-dropcap">
                    Welcome. This book is a simple record of what I've learned, built, and explored as a computer science engineer—from backend systems and AI agents to parallel computing and computer vision.
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    Instead of a standard resume list, each chapter opens a different part of my work: where I started, the tools I use every day, the systems I've built, and the problems I enjoy solving. Flip through at your own pace, or use the quick index above if you're short on time.
                  </p>
                </div>

                {/* Bottom Italic Serif Signature */}
                <p className="text-right text-[16px] italic tracking-[0.02em] text-[var(--ink-muted)]">
                  — Satyank Shekhar, SVNIT Surat
                </p>
              </div>
            </section>

            {/* RIGHT PAGE (Page ii — Classic Table of Contents) */}
            <section className="relative flex flex-col justify-between px-12 pt-11 pb-11 pl-14">
              <div>
                <div className="text-center">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--wax-accent)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Index of Chapters
                  </p>
                  <h2
                    className="mt-1.5 text-[24px] font-semibold tracking-[0.14em] text-[var(--ink-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    TABLE OF CONTENTS
                  </h2>
                  <EngravedDivider className="mx-auto mt-4 max-w-xs" />
                </div>

                {/* Dotted-leader book Table of Contents */}
                <ol className="mt-7 space-y-4">
                  {TOC_ENTRIES.map((entry) => {
                    const meta = CHAPTERS.find((c) => c.id === entry.id);
                    if (!meta) return null;
                    const isVisited = visitedChapters.includes(entry.id);

                    return (
                      <li key={entry.id}>
                        <button
                          type="button"
                          onClick={() => onNavigate(entry.id)}
                          data-cursor="link"
                          className="group w-full rounded-[2px] px-2 py-1.5 text-left transition-colors hover:bg-[var(--gold-soft)]/60 cursor-pointer"
                        >
                          <div className="flex items-baseline gap-2">
                            <span
                              className="w-7 shrink-0 text-[12px] font-semibold text-[var(--wax-accent)]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {meta.roman}.
                            </span>
                            <span
                              className="shrink-0 text-[15.5px] font-semibold tracking-[0.04em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--wax-accent)]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {meta.title}
                            </span>
                            {/* Classic dotted leader line */}
                            <span
                              aria-hidden="true"
                              className="mx-1 min-w-[16px] flex-1 translate-y-[-3px] border-b border-dotted border-[var(--ink-muted)]/60"
                            />
                            <span
                              className={`shrink-0 text-[12px] font-semibold ${
                                isVisited ? 'text-[var(--forest-accent)]' : 'text-[var(--ink-muted)]'
                              }`}
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {entry.page}
                            </span>
                          </div>
                          <p className="mt-0.5 pl-9 text-[14px] italic text-[var(--ink-muted)]">
                            {entry.subtitle}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Actions below Contents */}
              <div className="mt-7 flex flex-col items-center gap-3 border-t border-[var(--gold-hairline)]/60 pt-5">
                <motion.button
                  type="button"
                  onClick={() => onNavigate('about')}
                  data-cursor="turn-next"
                  whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--wax-accent)] bg-[var(--wax-accent)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6e8cf] shadow-sm transition-colors hover:bg-[var(--wax-highlight)] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>Open Chapter I →</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onResealCover}
                  data-cursor="seal"
                  data-cursor-label="SEAL"
                  className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--wax-accent)] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Close & Re-Seal Cover</span>
                </button>
              </div>
            </section>
          </div>

          {/* Desktop bottom-right peeling corner curl */}
          <motion.button
            type="button"
            onClick={() => onNavigate('about')}
            data-cursor="turn-next"
            whileHover={prefersReduced ? undefined : { scale: 1.15 }}
            aria-label="Turn to Chapter I: Where It Started"
            title="Open Chapter I"
            className="corner-curl-next no-print absolute right-0 bottom-0 z-20 flex h-12 w-12 items-end justify-end p-1.5 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
          </motion.button>
        </article>
      </div>
    </>
  );
}
