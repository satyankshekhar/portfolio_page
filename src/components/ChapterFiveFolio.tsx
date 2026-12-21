import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, KeyRound, LockOpen } from 'lucide-react';
import type { ChapterId } from '../types/codex';
import { CornerFlourish, EngravedDivider } from './FolioDecor';

interface ChapterFiveFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  nextTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
}

interface MarginNote {
  id: string;
  label: string;
  shortTab: string;
  title: string;
  tag: string;
  body: string;
  takeaway: string;
  snippetTitle: string;
  snippet: string;
}

const MARGIN_NOTES: MarginNote[] = [
  {
    id: 'agents',
    label: '01 · Agent Workflows',
    shortTab: 'Agent Workflows',
    title: 'Building Reliable Agent Workflows',
    tag: 'FastAPI · Agentic AI',
    body: 'Single-prompt scripts often mix planning, search, and writing together—which makes errors hard to trace. Splitting an agent into clear steps (planner, search provider, writer, and reflection check) keeps each piece easy to test and swap out, while one shared FastAPI layer serves both web and CLI users.',
    takeaway: 'Give every agent one clear job and cap reflection loops so runs stay predictable.',
    snippetTitle: 'workflow.py',
    snippet: `def run_research(query: str, provider) -> str:
    plan = planner.make_steps(query)
    docs = provider.search(plan)
    draft = writer.build_report(query, docs)
    return critic.verify_sources(draft, docs)  # grounded Markdown`,
  },
  {
    id: 'cuda',
    label: '02 · OpenMP & CUDA',
    shortTab: 'OpenMP & CUDA',
    title: 'Speeding Up C++ with OpenMP & CUDA',
    tag: 'C++ · Parallel Computing',
    body: 'In the Lyrebird Optimization project, adding OpenMP threads to sequential C++ loops gave a modest 1.13x speedup because thread sync overhead showed up on smaller loops. Moving candidate evaluations onto CUDA GPU kernels ran hundreds of positions together across threads—reaching a 14x speedup across 10 benchmark functions.',
    takeaway: 'Measure first: parallel overhead matters just as much as core count.',
    snippetTitle: 'benchmark_summary.txt',
    snippet: `Sequential C++  :  1.00x  (baseline)
OpenMP (CPU)    :  1.13x  (multi-threaded loops)
CUDA (GPU)      : 14.00x  (grid/block parallel kernels)
Benchmarks      : 10 standard optimization functions`,
  },
  {
    id: 'rag-actions',
    label: '03 · RAG to Actions',
    shortTab: 'RAG + Actions',
    title: 'Connecting RAG to Real Actions',
    tag: 'LangGraph · ChromaDB · Calendly',
    body: 'Answering questions with ChromaDB retrieval is helpful, but users also want to finish a task—like booking a meeting. By pairing semantic search with GPT intent detection inside a LangGraph workflow, the assistant decides smoothly whether to answer from documents, score lead intent, or trigger a real Calendly booking slot.',
    takeaway: 'Separate retrieval (facts) from routing (actions) so chatbots stay reliable.',
    snippetTitle: 'flow_notes.txt',
    snippet: `User Message
   └─> LangGraph Router
         ├─> Info needed  -> ChromaDB RAG -> Grounded reply
         └─> Ready to book -> Intent check -> Calendly API`,
  },
];

const PLAIN_SECRET =
  "Thanks for reading closely. If you enjoy building useful software, let's connect!";
const CIPHER_SHIFT = 3;

function shiftText(text: string, shift: number): string {
  const normalized = ((shift % 26) + 26) % 26;
  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= 'a' && char <= 'z' ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + normalized) % 26) + base);
  });
}

const ENCODED_SECRET = shiftText(PLAIN_SECRET, CIPHER_SHIFT);

/** Chapter V — Engineering Notes ("Margin Notes") + Hidden Caesar-Cipher Easter Egg. */
export function ChapterFiveFolio({
  prevTarget,
  nextTarget,
  onNavigate,
}: ChapterFiveFolioProps) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(MARGIN_NOTES[0].id);
  const [hiddenOpen, setHiddenOpen] = useState(false);
  const [shift, setShift] = useState(0);

  const activeNote =
    MARGIN_NOTES.find((note) => note.id === selectedId) ?? MARGIN_NOTES[0];
  const decoded = shiftText(ENCODED_SECRET, -shift);
  const isSolved = shift === CIPHER_SHIFT;

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1140px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-3.5 right-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-3.5 right-3.5 z-10 h-6 w-6" />

        <header className="relative z-10 border-b border-[var(--gold-hairline)]/65 px-5 pt-5 pb-4 md:px-9 md:pt-8 lg:px-11">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Chapter V — Engineering Notes
          </p>
          <h1
            className="mt-1 text-2xl font-semibold tracking-[0.06em] text-[var(--ink-primary)] sm:text-[30px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Margin Notes
          </h1>
        </header>

        {/* ================= MOBILE (<768px): Horizontally Scrollable Pill Tabs ================= */}
        <div
          data-no-chapter-swipe
          className="no-scrollbar relative z-10 flex gap-2 overflow-x-auto border-b border-[var(--gold-hairline)]/60 px-4 py-3 md:hidden"
        >
          {MARGIN_NOTES.map((note) => {
            const isActive = note.id === activeNote.id;
            return (
              <button
                key={`pill-${note.id}`}
                type="button"
                onClick={() => setSelectedId(note.id)}
                aria-pressed={isActive}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)] text-[#f6e8cf]'
                    : 'border-[var(--gold-accent)]/75 bg-[var(--parchment-light)]/50 text-[var(--ink-primary)]'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {note.shortTab}
              </button>
            );
          })}
        </div>

        <div className="relative z-10 grid grid-cols-1 md:min-h-[600px] md:grid-cols-2">
          {/* Left Page (09): Selectable 3 Notes + Subtle Margin Note + Hidden Note Cipher Flap */}
          <aside className="hidden md:flex flex-col justify-between p-9 pr-12">
            <div className="space-y-4">
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--wax-accent)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Notebook Tabs · Select a Note
              </p>
              <div className="space-y-3">
                {MARGIN_NOTES.map((note) => {
                  const isActive = note.id === activeNote.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setSelectedId(note.id)}
                      data-cursor="link"
                      aria-pressed={isActive}
                      className={`w-full rounded-sm border p-3.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)]/12 shadow-[inset_3px_0_0_var(--wax-accent)]'
                          : 'border-[var(--gold-hairline)]/70 bg-[var(--parchment-light)]/22 hover:border-[var(--gold-accent)] hover:bg-[var(--gold-soft)]/50'
                      }`}
                    >
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--wax-accent)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {note.label}
                      </span>
                      <h2 className="mt-1 text-[16.5px] font-semibold leading-snug text-[var(--ink-primary)]">
                        {note.title}
                      </h2>
                      <span
                        className="mt-1 block text-[10px] text-[var(--ink-muted)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {note.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="pt-1 text-[14px] italic text-[var(--ink-muted)]">
                Margin note — short lessons scribbled down right after fixing real bugs and benchmarks.
              </p>
            </div>

            {/* Desktop Hidden Note Caesar Cipher Flap on bottom of Left Page (09) */}
            <div className="mt-6 border-t border-[var(--gold-hairline)]/60 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setHiddenOpen((prev) => !prev)}
                  data-cursor="cipher"
                  aria-expanded={hiddenOpen}
                  className="group relative inline-flex items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--gold-soft)]/55 px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:border-[var(--wax-accent)] hover:text-[var(--wax-accent)] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 h-2.5 w-2.5 bg-gradient-to-bl from-[var(--wax-accent)]/55 via-[var(--gold-accent)]/60 to-transparent"
                  />
                  <KeyRound className="h-3.5 w-3.5 text-[var(--wax-accent)]" />
                  <span>Hidden Note</span>
                </button>

                {hiddenOpen && (
                  <button
                    type="button"
                    onClick={() => setShift(CIPHER_SHIFT)}
                    data-cursor="cipher"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--gold-hairline)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--wax-accent)] hover:text-[#f6e8cf] cursor-pointer"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <LockOpen className="h-3 w-3" />
                    <span>Solve for me</span>
                  </button>
                )}
              </div>

              <AnimatePresence initial={false}>
                {hiddenOpen && (
                  <motion.div
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-sm border border-[var(--gold-accent)]/80 bg-[#191512] p-3.5 text-[#E8D7B4]">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
                            isSolved ? 'text-[#67E8F9]' : 'text-[#E2C992]'
                          }`}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {isSolved ? 'Decoded!' : `Caesar Shift: ${shift}`}
                        </span>
                        <span className="text-[9px] text-[#B8A57E]" style={{ fontFamily: 'var(--font-mono)' }}>
                          0 – 25
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={25}
                        value={shift}
                        onChange={(e) => setShift(Number(e.target.value))}
                        aria-label="Caesar cipher shift from 0 to 25"
                        data-cursor="cipher"
                        className="cipher-slider mt-2.5 w-full cursor-pointer"
                      />
                      <p
                        className={`mt-2.5 rounded-sm border px-3 py-2 text-[13.5px] leading-relaxed ${
                          isSolved
                            ? 'border-[#67E8F9]/60 bg-[#141D22] italic text-[#F5E8C8]'
                            : 'border-[#B49355]/35 bg-[#120F0C] text-[#CBB58A]'
                        }`}
                        style={{ fontFamily: isSolved ? 'var(--font-body)' : 'var(--font-mono)' }}
                      >
                        “{decoded}”
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>

          {/* Right Page (10): Open Notebook Page */}
          <section className="flex min-w-0 flex-col justify-between p-5 md:p-9 md:pl-12">
            <motion.div
              key={activeNote.id}
              initial={prefersReduced ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="border-b border-[var(--gold-hairline)]/65 pb-3">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--forest-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {activeNote.tag}
                </span>
                <h2
                  className="mt-1 text-xl font-semibold tracking-[0.04em] text-[var(--ink-primary)] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeNote.title}
                </h2>
              </div>

              <p className="md:codex-dropcap text-[17px] leading-[1.74] text-[var(--ink-primary)] md:text-[18px]">
                {activeNote.body}
              </p>

              <div className="rounded-sm border-l-4 border-[var(--gold-accent)] bg-[var(--gold-soft)]/50 px-4 py-3">
                <p className="text-[15.5px] italic text-[var(--ink-primary)]">
                  Takeaway: {activeNote.takeaway}
                </p>
              </div>

              <div className="overflow-hidden rounded-sm border border-[#B49355]/60 bg-[#191512]">
                <div className="flex items-center justify-between border-b border-[#B49355]/30 px-3.5 py-1.5">
                  <span
                    className="text-[10px] font-medium text-[#E2C992]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {activeNote.snippetTitle}
                  </span>
                </div>
                <pre
                  className="overflow-x-auto p-4 text-[11.5px] leading-[1.65] text-[#EDE0C4]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <code>{activeNote.snippet}</code>
                </pre>
              </div>
            </motion.div>

            <div className="mt-6 hidden md:block">
              <EngravedDivider />
            </div>
          </section>
        </div>

        {/* Mobile-only Hidden Note flap (desktop version sits inside Left Page 09 above) */}
        <div className="md:hidden relative z-10 border-t border-[var(--gold-hairline)]/65 px-5 pt-4 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setHiddenOpen((prev) => !prev)}
              aria-expanded={hiddenOpen}
              className="group relative inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--gold-accent)]/75 bg-[var(--gold-soft)]/55 px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] transition-colors hover:border-[var(--wax-accent)] hover:text-[var(--wax-accent)] md:min-h-0 cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 h-2.5 w-2.5 bg-gradient-to-bl from-[var(--wax-accent)]/55 via-[var(--gold-accent)]/60 to-transparent"
              />
              <KeyRound className="h-3.5 w-3.5 text-[var(--wax-accent)]" />
              <span>Hidden Note</span>
            </button>

            {hiddenOpen && (
              <button
                type="button"
                onClick={() => setShift(CIPHER_SHIFT)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[var(--gold-hairline)] px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--wax-accent)] hover:bg-[var(--wax-accent)] hover:text-[#f6e8cf] md:min-h-0 md:px-3 md:py-1.5 cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <LockOpen className="h-3 w-3" />
                <span>Solve for me</span>
              </button>
            )}
          </div>

          <AnimatePresence initial={false}>
            {hiddenOpen && (
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24 }}
                className="overflow-hidden"
              >
                <div className="mt-3.5 rounded-sm border border-[var(--gold-accent)]/80 bg-[#191512] p-4 text-[#E8D7B4] sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isSolved ? 'text-[#67E8F9]' : 'text-[#E2C992]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {isSolved ? 'Decoded Message!' : `Caesar Cipher · Shift: ${shift}`}
                    </span>
                    <span
                      className="text-[10px] text-[#B8A57E]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Slide 0 – 25
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={25}
                    value={shift}
                    onChange={(e) => setShift(Number(e.target.value))}
                    aria-label="Caesar cipher shift from 0 to 25"
                    className="cipher-slider mt-3 w-full cursor-pointer md:h-1.5 md:accent-[#B49355]"
                  />

                  <p
                    className={`mt-3 rounded-sm border px-3.5 py-3 text-[15px] leading-relaxed ${
                      isSolved
                        ? 'border-[#67E8F9]/60 bg-[#141D22] italic text-[#F5E8C8]'
                        : 'border-[#B49355]/35 bg-[#120F0C] text-[#CBB58A]'
                    }`}
                    style={{ fontFamily: isSolved ? 'var(--font-body)' : 'var(--font-mono)' }}
                  >
                    “{decoded}”
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
