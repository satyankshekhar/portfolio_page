import type { PlayableChapterId } from '../types/codex';

interface CornerFlourishProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}

const ROTATION: Record<CornerFlourishProps['position'], string> = {
  tl: 'rotate(0)',
  tr: 'rotate(90)',
  br: 'rotate(180)',
  bl: 'rotate(270)',
};

export function CornerFlourish({ position, className = '' }: CornerFlourishProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={`pointer-events-none h-7 w-7 text-[var(--gold-accent)] opacity-70 ${className}`}
      fill="none"
    >
      <g
        transform={`${ROTATION[position]} translate(${
          position === 'tr' ? '0 -40' : position === 'br' ? '-40 -40' : position === 'bl' ? '-40 0' : '0 0'
        })`}
      >
        <path
          d="M2 34V6C2 3.79086 3.79086 2 6 2H34"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M6.5 24V10.5C6.5 8.29086 8.29086 6.5 10.5 6.5H24"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <circle cx="6.5" cy="6.5" r="1.6" fill="currentColor" />
      </g>
    </svg>
  );
}

interface WaxSealProps {
  monogram?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function WaxSeal({ monogram = 'SS', size = 'md', className = '' }: WaxSealProps) {
  const dims =
    size === 'sm'
      ? 'h-8 w-8 text-[10px]'
      : size === 'lg'
        ? 'h-16 w-16 text-lg'
        : 'h-11 w-11 text-xs';

  return (
    <div
      className={`wax-seal relative inline-flex shrink-0 select-none items-center justify-center rounded-full border border-[#a95a4a]/45 ${dims} ${className}`}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-1 rounded-full border border-[#f5d5c6]/25" />
      <span
        className="font-semibold tracking-[0.14em] text-[#f2dfc4]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {monogram}
      </span>
    </div>
  );
}

export function EngravedDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="engraved-rule flex-1" />
      <svg viewBox="0 0 24 12" className="h-3 w-6 shrink-0 text-[var(--gold-accent)] opacity-80" fill="none">
        <path d="M12 1L17 6L12 11L7 6L12 1Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="12" cy="6" r="1.4" fill="currentColor" />
        <path d="M1 6H5M19 6H23" stroke="currentColor" strokeWidth="0.9" />
      </svg>
      <div className="engraved-rule flex-1" />
    </div>
  );
}

export function ChapterRune({
  chapterId,
  className = 'h-3.5 w-3.5',
}: {
  chapterId: PlayableChapterId;
  className?: string;
}) {
  switch (chapterId) {
    case 'about':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 2.8L9.3 6.7L13.2 8L9.3 9.3L8 13.2L6.7 9.3L2.8 8L6.7 6.7L8 2.8Z" fill="currentColor" />
        </svg>
      );
    case 'skills':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <path d="M8 2L14 8L8 14L2 8L8 2Z" stroke="currentColor" strokeWidth="1.2" />
          <rect x="6" y="6" width="4" height="4" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'projects':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <circle cx="5.5" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8.5 8H14M12 8V10.5M14 8V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'research-coding':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <path d="M8 2L12.2 8.2L8 14L3.8 8.2L8 2Z" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="8" cy="7.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'notes':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="2.5" width="10" height="11" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M5.5 6H10.5M5.5 8.5H10.5M5.5 11H8.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'contact':
      return (
        <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2.5 4.5L8 9L13.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}
