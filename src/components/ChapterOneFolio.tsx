import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider } from './FolioDecor';
import { SecretJourneyMap } from './SecretJourneyMap';

interface ChapterOneFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  nextTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
}

const EDUCATION_TIMELINE = [
  {
    years: '2025–2027',
    degree: 'M.Tech CSE',
    school: 'SVNIT Surat',
    score: 'CGPA: 8.05, Sem 2',
    current: true,
  },
  {
    years: '2021–2025',
    degree: 'B.Tech CSE',
    school: 'Bakhtiyarpur College of Engineering, Patna',
    score: 'CGPA: 8.22',
    current: false,
  },
  {
    years: '2021',
    degree: 'Class XII (CBSE)',
    school: 'Shivam Residential Public School',
    score: '80.8%',
    current: false,
  },
  {
    years: '2019',
    degree: 'Class X (CBSE)',
    school: 'Shivam Residential Public School',
    score: '91.1%',
    current: false,
  },
];

/** Chapter I — About Me ("Where It Started"). */
export function ChapterOneFolio({
  prevTarget,
  nextTarget,
  onNavigate,
}: ChapterOneFolioProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1140px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-3.5 right-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-3.5 right-3.5 z-10 h-6 w-6" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_28px_1fr]">
          {/* Left Page: Monogram/Silhouette, Bio & Motto Box */}
          <section
            aria-label="About Satyank Shekhar"
            className="flex flex-col justify-between p-5 md:p-9 lg:min-h-[620px] lg:p-11 lg:pr-9"
          >
            <div>
              <div className="flex items-start justify-between gap-2 border-b border-[var(--gold-hairline)]/65 pb-3">
                <div>
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Chapter I — About Me
                  </p>
                  <h1
                    className="mt-1 text-2xl font-semibold tracking-[0.06em] text-[var(--ink-primary)] sm:text-[30px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Where It Started
                  </h1>
                </div>
                <span
                  className="shrink-0 pt-1 text-[10px] text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  p. 1
                </span>
              </div>

              {/* Clean illustrated monogram / silhouette frame */}
              <div className="my-6 flex flex-col items-center">
                <div className="h-40 w-40 sm:h-44 sm:w-44">
                  <svg
                    viewBox="0 0 180 180"
                    className="h-full w-full"
                    role="img"
                    aria-label="Monogram silhouette emblem for Satyank Shekhar"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="84"
                      fill="var(--parchment-light)"
                      fillOpacity="0.45"
                      stroke="var(--gold-accent)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="76"
                      fill="none"
                      stroke="var(--gold-hairline)"
                      strokeWidth="0.8"
                      strokeDasharray="3 4"
                    />
                    {/* Minimalist silhouette */}
                    <g fill="var(--ink-primary)" opacity="0.88">
                      <circle cx="90" cy="69" r="14" />
                      <path d="M55 128 C55 103, 71 91, 90 91 C109 91, 125 103, 125 128 Z" />
                    </g>
                    {/* Small SS crest */}
                    <path
                      d="M90 91 L81 108 L90 124 L99 108 Z"
                      fill="var(--parchment-light)"
                      stroke="var(--gold-accent)"
                      strokeWidth="1"
                    />
                    <text
                      x="90"
                      y="112"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="var(--wax-accent)"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      SS
                    </text>
                    <text
                      x="90"
                      y="148"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill="var(--ink-muted)"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      2019 — 2027
                    </text>
                  </svg>
                </div>
              </div>

              {/* Short, friendly bio with Drop Cap on desktop */}
              <p className="md:codex-dropcap text-[16.5px] leading-[1.72] text-[var(--ink-primary)] md:text-[18px]">
                I'm Satyank Shekhar, an M.Tech Computer Science student at SVNIT Surat. I like understanding how software works under the hood and turning ideas into clean, working systems. My work sits at the intersection of software engineering, AI agents, backend APIs, computer vision, and parallel computing.
              </p>

              {/* Subtle italic margin note on desktop */}
              <p className="mt-4 hidden text-[14px] italic text-[var(--ink-muted)] md:block">
                Margin note — started with competitive problem solving in college and stayed hooked on systems that actually run fast.
              </p>

              {/* Motto Box */}
              <div className="mt-6 rounded-sm border-l-4 border-[var(--wax-accent)] bg-[var(--gold-soft)]/55 px-4 py-3.5">
                <p
                  className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Motto
                </p>
                <p className="mt-1 text-[16.5px] italic leading-relaxed text-[var(--ink-primary)]">
                  “Great software isn't just about writing code—it's about designing systems that solve real problems.”
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between px-4 text-[11px] text-[var(--ink-muted)] sm:px-0">
              <span className="italic">Where It Started</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>p. 1</span>
            </div>
          </section>

          {/* Spine Gutter (desktop hardcover shell renders unified spine crease) */}
          <div className="hidden lg:block w-7" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="mx-6 h-px bg-gradient-to-r from-transparent via-[var(--gold-hairline)] to-transparent lg:hidden"
          />

          {/* Right Page: Education Timeline + Dotted Journey Map */}
          <section
            aria-label="Education timeline and journey map"
            className="flex flex-col justify-between p-5 md:p-9 lg:min-h-[620px] lg:p-11 lg:pl-9"
          >
            <div>
              <div className="flex items-start justify-between gap-2 border-b border-[var(--gold-hairline)]/65 pb-3">
                <div>
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Education
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold tracking-[0.05em] text-[var(--ink-primary)] sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Timeline
                  </h2>
                </div>
                <span
                  className="shrink-0 pt-1 text-[10px] text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  p. 2
                </span>
              </div>

              <ol className="relative mt-6 space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-[var(--wax-accent)] before:via-[var(--gold-accent)] before:to-[var(--gold-hairline)]">
                {EDUCATION_TIMELINE.map((item) => (
                  <li key={item.years} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-2 -left-[22px] h-3 w-3 rotate-45 border ${
                        item.current
                          ? 'border-[var(--gold-bright)] bg-[var(--wax-accent)]'
                          : 'border-[var(--gold-accent)] bg-[var(--parchment-base)]'
                      }`}
                    />
                    <div className="rounded-sm border border-[var(--gold-hairline)]/65 bg-[var(--parchment-light)]/25 px-3.5 py-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full border border-[var(--wax-accent)]/40 bg-[var(--wax-accent)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--wax-accent)] md:rounded-none md:border-0 md:bg-transparent md:p-0"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.years}
                        </span>
                        <span
                          className="rounded-sm border border-[var(--forest-accent)]/45 bg-[var(--forest-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--forest-accent)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.score}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[17px] font-semibold leading-snug text-[var(--ink-primary)]">
                        {item.degree}
                      </h3>
                      <p className="text-[15px] text-[var(--ink-secondary)]">
                        {item.school}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <EngravedDivider className="my-5" />

              <SecretJourneyMap />
            </div>

            <div className="mt-6 flex items-center justify-between px-4 text-[11px] text-[var(--ink-muted)] sm:px-0">
              <span style={{ fontFamily: 'var(--font-mono)' }}>p. 2</span>
              <span className="italic">Satyank Shekhar</span>
            </div>
          </section>
        </div>

        {/* Bottom-corner Previous / Next buttons */}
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
