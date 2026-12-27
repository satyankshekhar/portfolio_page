import { motion, useReducedMotion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { ChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider, WaxSeal } from './FolioDecor';

interface ChapterFourFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  nextTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
}

const ACHIEVEMENTS = [
  {
    id: 'gate',
    monogram: 'G',
    title: 'GATE CS & IT 2024',
    detail: 'All India Rank (AIR) 2741',
    tag: 'National Exam',
  },
  {
    id: 'mhc',
    monogram: 'M',
    title: 'Meta Hacker Cup 2025',
    detail: 'Round 1 — Global Rank 5287',
    tag: 'Contest',
  },
  {
    id: 'leetcode',
    monogram: 'LC',
    title: 'LeetCode',
    detail: '400+ DSA Problems Solved',
    tag: 'Profile',
    href: 'https://leetcode.com/u/satyank_shekhar',
  },
  {
    id: 'codechef',
    monogram: 'CC',
    title: 'CodeChef',
    detail: '3★ Rated, Max Rating 1772',
    tag: 'Profile',
    href: 'https://www.codechef.com/users/satyankshekhar',
  },
];

const STARS = [
  { cx: 52, cy: 18, r: 1.2 }, { cx: 120, cy: 36, r: 0.9 }, { cx: 188, cy: 14, r: 1.4 },
  { cx: 262, cy: 40, r: 1.0 }, { cx: 342, cy: 22, r: 1.3 }, { cx: 430, cy: 38, r: 0.9 },
  { cx: 518, cy: 16, r: 1.2 }, { cx: 610, cy: 34, r: 1.1 }, { cx: 688, cy: 18, r: 1.4 },
  { cx: 760, cy: 36, r: 1.0 }, { cx: 830, cy: 20, r: 1.2 },
];

/** Chapter IV — Research & Problem Solving ("Experiments & Logic"). */
export function ChapterFourFolio({
  prevTarget,
  nextTarget,
  onNavigate,
}: ChapterFourFolioProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1140px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70 p-5 md:p-9 lg:p-11">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-3.5 right-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-3.5 right-3.5 z-10 h-6 w-6" />

        <div className="relative z-10 grid grid-cols-1 gap-7 md:min-h-[600px] md:grid-cols-2 md:gap-0">
          {/* LEFT PAGE (07): Header + COMSNETS 2027 Card + Warm Reflection */}
          <div className="flex flex-col justify-between gap-6 md:pr-10">
            <div className="space-y-6">
              <header className="border-b border-[var(--gold-hairline)]/65 pb-4">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Chapter IV — Research & Problem Solving
                </p>
                <h1
                  className="mt-1 text-2xl font-semibold tracking-[0.06em] text-[var(--ink-primary)] sm:text-[30px]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Experiments & Logic
                </h1>
              </header>

              {/* Research & Publication Card with subtle starry-sky header */}
              <section aria-label="Research and Publication">
                <div className="overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/85 bg-[var(--parchment-light)]/30 shadow-sm">
                  <div className="relative overflow-hidden border-b border-[var(--gold-accent)]/60 bg-[#151210] px-5 py-4 text-[#f0dec0]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 880 56"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      {STARS.map((star, i) => (
                        <circle key={i} cx={star.cx} cy={star.cy} r={star.r} fill="#F3DEB0" opacity={0.7} />
                      ))}
                      <path
                        d="M188 14 L262 40 L342 22 M610 34 L688 18 L760 36"
                        stroke="#B49355"
                        strokeWidth="0.6"
                        opacity="0.35"
                        fill="none"
                      />
                    </svg>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#E6C77E]/65 bg-[#742E2E] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F7E8CF]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <Award className="h-3.5 w-3.5 shrink-0" />
                        Accepted for Oral Presentation — COMSNETS 2027
                      </span>
                      <span
                        className="text-[10px] uppercase tracking-[0.16em] text-[#D7B977]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        SVNIT Surat
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h2
                      className="text-lg font-semibold leading-snug tracking-[0.02em] text-[var(--ink-primary)] sm:text-[20px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      “Fragile Paths, Robust Networks: Uncovering and Fixing Layer-Wise Quantization Vulnerabilities in Mobile Vision Backbones”
                    </h2>
                    <p className="mt-3 text-[16.5px] leading-[1.68] text-[var(--ink-secondary)]">
                      Research conducted at SVNIT Surat on making lightweight computer vision models smaller and more reliable for edge devices (To appear, Jan 2027).
                    </p>
                  </div>
                </div>
              </section>

              {/* Short warm reflection on research & problem solving (desktop balance) */}
              <p className="md:codex-dropcap hidden text-[17px] leading-[1.72] text-[var(--ink-primary)] md:block">
                What connects research papers and competitive coding is the same habit: test assumptions early, notice where a clean idea breaks on edge cases, and keep simplifying until the solution holds up cleanly.
              </p>
            </div>

            <p className="hidden border-t border-[var(--gold-hairline)]/50 pt-3 text-[14px] italic text-[var(--ink-muted)] md:block">
              Margin note — accepted work appears at COMSNETS 2027 (Jan 2027).
            </p>
          </div>

          <EngravedDivider className="md:hidden" />

          {/* RIGHT PAGE (08): 4 Competitive Programming Achievement Seals + Certifications */}
          <section
            aria-label="Competitive Programming and Achievements"
            className="flex flex-col justify-between gap-6 md:pl-10"
          >
            <div>
              <div className="mb-5 border-b border-[var(--gold-hairline)]/65 pb-4">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Milestones
                </p>
                <h2
                  className="mt-1 text-xl font-semibold tracking-[0.05em] text-[var(--ink-primary)] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Competitive Programming & Achievements
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {ACHIEVEMENTS.map((item) => {
                  const card = (
                    <motion.div
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      className="flex h-full min-h-[146px] flex-col justify-between gap-2.5 rounded-[3px] border border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/28 p-3 transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--gold-soft)]/50 md:gap-3 md:p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-1.5">
                        <WaxSeal monogram={item.monogram} size="sm" />
                        <span
                          className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--gold-hairline)] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)] md:text-[9px]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.tag}
                          {item.href && <ExternalLink className="h-2.5 w-2.5" />}
                        </span>
                      </div>
                      <div>
                        <h3
                          className="text-[14.5px] font-semibold leading-snug text-[var(--ink-primary)] md:text-[16px]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="mt-1 text-[11px] font-medium leading-snug text-[var(--forest-accent)] md:text-[12px]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  );

                  return item.href ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="block rounded-[3px]"
                    >
                      {card}
                    </a>
                  ) : (
                    <div key={item.id}>{card}</div>
                  );
                })}
              </div>

              {/* Certifications Strip */}
              <div className="mt-5 rounded-sm border border-[var(--gold-hairline)]/80 bg-[var(--gold-soft)]/45 px-4 py-3.5 text-center">
                <p
                  className="text-[11.5px] font-medium leading-relaxed text-[var(--ink-primary)] sm:text-[12px]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span className="uppercase tracking-[0.14em] text-[var(--wax-accent)]">
                    Certifications:{' '}
                  </span>
                  NPTEL Java Programming (Top 5% Gold) • Spoken Tutorial Linux Essentials
                </p>
              </div>
            </div>

            <p className="hidden border-t border-[var(--gold-hairline)]/50 pt-3 text-[14px] italic text-[var(--ink-muted)] md:block">
              Click the LeetCode or CodeChef tiles above to open public coding profiles.
            </p>
          </section>
        </div>

        {prevTarget && (
          <motion.button
            type="button"
            onClick={() => onNavigate(prevTarget.id)}
            whileHover={prefersReduced ? undefined : { scale: 1.15 }}
            aria-label={`Previous: ${prevTarget.label}`}
            title={`Previous: ${prevTarget.label}`}
            className="corner-curl-prev no-print hidden md:flex absolute bottom-0 left-0 z-20 h-12 w-12 items-end justify-start p-1.5 cursor-pointer"
            data-cursor="turn-prev"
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
            data-cursor="turn-next"
          >
            <ChevronRight className="h-3.5 w-3.5 text-[var(--ink-primary)] opacity-80" />
          </motion.button>
        )}
      </article>
    </div>
  );
}
