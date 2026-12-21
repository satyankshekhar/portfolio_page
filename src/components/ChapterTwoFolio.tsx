import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ALL_SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillCategoryId,
} from '../data/disciplines';
import type { ChapterId } from '../types/codex';
import { BrassGearEmblem } from './BrassGearEmblem';
import { CornerFlourish, EngravedDivider } from './FolioDecor';

interface ChapterTwoFolioProps {
  prevTarget: { id: ChapterId; label: string } | null;
  nextTarget: { id: ChapterId; label: string } | null;
  onNavigate: (chapterId: ChapterId) => void;
}

/** Chapter II — Skills ("Tools of the Craft"). Desktop unchanged; mobile uses collapsible accordions. */
export function ChapterTwoFolio({
  prevTarget,
  nextTarget,
  onNavigate,
}: ChapterTwoFolioProps) {
  const prefersReduced = useReducedMotion();
  const [selectedSkillId, setSelectedSkillId] = useState<string>('cuda');
  const [openAccordion, setOpenAccordion] = useState<SkillCategoryId | null>('languages');
  const [mobileSelectedByCat, setMobileSelectedByCat] = useState<Record<SkillCategoryId, string>>({
    languages: 'cpp',
    'ai-ml': 'pytorch',
    'backend-db': 'fastapi',
    'systems-tools': 'cuda',
  });
  const [hoveredCategory, setHoveredCategory] = useState<SkillCategoryId | null>(null);
  const [spinCounts, setSpinCounts] = useState<Record<SkillCategoryId, number>>({
    languages: 0,
    'ai-ml': 0,
    'backend-db': 0,
    'systems-tools': 0,
  });

  const leftCategories = SKILL_CATEGORIES.filter((c) => c.side === 'left');
  const rightCategories = SKILL_CATEGORIES.filter((c) => c.side === 'right');
  const activeSkill =
    ALL_SKILLS.find((skill) => skill.id === selectedSkillId) ?? ALL_SKILLS[0];

  const spinGear = (id: SkillCategoryId) => {
    setSpinCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const renderDesktopSection = (category: SkillCategory) => {
    const isHovered = hoveredCategory === category.id;
    return (
      <div
        key={category.id}
        onMouseEnter={() => setHoveredCategory(category.id)}
        onMouseLeave={() => setHoveredCategory(null)}
        className="rounded-[3px] border border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/25 p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--gold-hairline)]/65 pb-3">
          <div>
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--forest-accent)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Section {category.roman}
            </span>
            <h2
              className="mt-0.5 text-[19px] font-semibold tracking-[0.04em] text-[var(--ink-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {category.title}
            </h2>
          </div>

          <BrassGearEmblem
            isSpinning={isHovered}
            rotationCount={spinCounts[category.id]}
            label={category.title}
            onActivate={() => spinGear(category.id)}
          />
        </div>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {category.skills.map((skill) => {
            const isSelected = skill.id === selectedSkillId;
            return (
              <motion.button
                key={skill.id}
                type="button"
                onClick={() => {
                  setSelectedSkillId(skill.id);
                  spinGear(category.id);
                }}
                onMouseEnter={() => setSelectedSkillId(skill.id)}
                onFocus={() => setSelectedSkillId(skill.id)}
                whileHover={prefersReduced ? undefined : { y: -1 }}
                aria-pressed={isSelected}
                className={`rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)] text-[#f6e8cf]'
                    : 'border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/60 text-[var(--ink-primary)] hover:border-[var(--wax-accent)] hover:bg-[var(--gold-soft)]'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {skill.name}
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="folio-book-frame mx-auto w-full max-w-[1140px]">
      <article className="parchment-surface relative overflow-hidden rounded-[3px] border border-[var(--gold-accent)]/70">
        <CornerFlourish position="tl" className="hidden sm:block absolute top-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="tr" className="hidden sm:block absolute top-3.5 right-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="bl" className="hidden sm:block absolute bottom-3.5 left-3.5 z-10 h-6 w-6" />
        <CornerFlourish position="br" className="hidden sm:block absolute bottom-3.5 right-3.5 z-10 h-6 w-6" />

        {/* Header */}
        <header className="relative z-10 border-b border-[var(--gold-hairline)]/65 px-5 pt-5 pb-4 md:px-9 md:pt-8 lg:px-11">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Chapter II — Skills
              </p>
              <h1
                className="mt-1 text-2xl font-semibold tracking-[0.06em] text-[var(--ink-primary)] sm:text-[30px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Tools of the Craft
              </h1>
            </div>
            <p className="text-[14.5px] italic text-[var(--ink-muted)] md:text-[15px]">
              <span className="md:hidden">Tap any section or skill to inspect.</span>
              <span className="hidden md:inline">Hover or click any skill to see how I've used it.</span>
            </p>
          </div>
        </header>

        {/* ================= MOBILE (<768px): 4 Collapsible Accordion Cards ================= */}
        <div className="relative z-10 space-y-3 p-4 md:hidden">
          {SKILL_CATEGORIES.map((category) => {
            const isOpen = openAccordion === category.id;
            const catSelectedId = mobileSelectedByCat[category.id];
            const catSelected =
              category.skills.find((s) => s.id === catSelectedId) ?? category.skills[0];

            return (
              <div
                key={`mobile-${category.id}`}
                className="overflow-hidden rounded-[4px] border border-[var(--gold-accent)]/80 bg-[var(--parchment-light)]/25"
              >
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenAccordion(isOpen ? null : category.id);
                      spinGear(category.id);
                    }}
                    aria-expanded={isOpen}
                    className="flex min-h-[44px] flex-1 items-center gap-3 text-left cursor-pointer"
                  >
                    <BrassGearEmblem
                      isSpinning={isOpen}
                      rotationCount={spinCounts[category.id]}
                      label={category.title}
                      onActivate={() => {
                        setOpenAccordion(isOpen ? null : category.id);
                        spinGear(category.id);
                      }}
                    />
                    <div className="min-w-0">
                      <span
                        className="block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[var(--forest-accent)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Section {category.roman} · {category.skills.length} skills
                      </span>
                      <h2
                        className="truncate text-[17px] font-semibold tracking-[0.04em] text-[var(--ink-primary)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {category.title}
                      </h2>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenAccordion(isOpen ? null : category.id);
                      spinGear(category.id);
                    }}
                    aria-label={isOpen ? `Collapse ${category.title}` : `Expand ${category.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--wax-accent)]' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden border-t border-[var(--gold-hairline)]/60"
                    >
                      <div className="flex flex-wrap gap-2 p-3.5">
                        {category.skills.map((skill) => {
                          const isSelected = skill.id === catSelected.id;
                          return (
                            <button
                              key={`m-${skill.id}`}
                              type="button"
                              onClick={() => {
                                setMobileSelectedByCat((prev) => ({
                                  ...prev,
                                  [category.id]: skill.id,
                                }));
                                setSelectedSkillId(skill.id);
                                spinGear(category.id);
                              }}
                              aria-pressed={isSelected}
                              className={`min-h-[44px] rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#C9A968] bg-[#B49355]/30 text-[var(--ink-primary)] shadow-[0_0_0_1px_var(--gold-accent)]'
                                  : 'border-[var(--gold-accent)]/70 bg-[var(--parchment-light)]/55 text-[var(--ink-primary)]'
                              }`}
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {skill.name}
                            </button>
                          );
                        })}
                      </div>

                      {/* Pinned Selected Skill strip at bottom of accordion card */}
                      <motion.div
                        key={catSelected.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16 }}
                        className="border-t border-[var(--gold-accent)]/55 bg-[var(--gold-soft)]/60 px-3.5 py-3"
                      >
                        <p
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wax-accent)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Selected Skill · {catSelected.name}
                        </p>
                        <p className="mt-1 text-[15px] leading-snug text-[var(--ink-primary)]">
                          {catSelected.note}
                        </p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ================= DESKTOP (`md:` and above): 100% UNCHANGED ================= */}
        <div className="hidden md:grid relative z-10 grid-cols-1 lg:grid-cols-[1fr_28px_1fr]">
          <section
            aria-label="Languages and AI skills"
            className="flex flex-col gap-5 p-6 sm:p-8 lg:p-9 lg:pr-6"
          >
            {leftCategories.map(renderDesktopSection)}
          </section>

          <div className="hidden lg:block folio-spine-gutter relative" aria-hidden="true">
            <div className="absolute inset-y-10 left-1/2 flex -translate-x-1/2 flex-col justify-between">
              {[0, 1, 2].map((stitch) => (
                <span
                  key={stitch}
                  className="h-3 w-[1.5px] rounded-full bg-[var(--ink-muted)]/35"
                />
              ))}
            </div>
          </div>

          <section
            aria-label="Backend, databases, systems and tools"
            className="flex flex-col gap-5 p-6 sm:p-8 lg:p-9 lg:pl-6"
          >
            {rightCategories.map(renderDesktopSection)}
          </section>
        </div>

        {/* Desktop Short 1-Line Usage Note Bar */}
        <div className="hidden md:block relative z-10 px-6 pb-8 sm:px-8 lg:px-11 lg:pb-10">
          <EngravedDivider className="mb-4" />
          <motion.div
            key={activeSkill.id}
            initial={prefersReduced ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            aria-live="polite"
            className="flex flex-col justify-between gap-2 rounded-sm border border-[var(--gold-accent)]/80 bg-[var(--gold-soft)]/55 px-4 py-3.5 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span
                  className="text-[13px] font-semibold text-[var(--wax-accent)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {activeSkill.name}
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {activeSkill.category}
                </span>
              </div>
              <p className="mt-1 text-[16px] leading-snug text-[var(--ink-primary)]">
                {activeSkill.note}
              </p>
            </div>
          </motion.div>

          <div className="mt-4 flex items-center justify-between px-4 text-[11px] text-[var(--ink-muted)] sm:px-0">
            <span style={{ fontFamily: 'var(--font-mono)' }}>p. 3</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>p. 4</span>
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
    </div>
  );
}
