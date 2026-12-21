import type { ProjectId, ProjectItem } from '../data/projects';

/** Simple custom antique line-art SVG emblems for each of the 5 real projects. */
export function ProjectEmblem({
  id,
  className = 'h-20 w-full',
}: {
  id: ProjectId;
  className?: string;
}) {
  switch (id) {
    case 'research-analyst':
      return (
        <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
          <circle cx="56" cy="48" r="26" stroke="var(--gold-accent)" strokeWidth="1.4" />
          <circle cx="56" cy="48" r="18" stroke="var(--ink-primary)" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="56" cy="48" r="5" fill="var(--wax-accent)" />
          <path d="M84 48 H108" stroke="var(--gold-accent)" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="108" y="20" width="36" height="56" rx="2" fill="var(--parchment-light)" fillOpacity="0.5" stroke="var(--ink-primary)" strokeWidth="1.2" />
          <path d="M115 34 H137 M115 44 H134 M115 54 H137 M115 64 H130" stroke="var(--ink-primary)" strokeWidth="1" opacity="0.72" />
        </svg>
      );

    case 'agentic-rag':
      return (
        <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
          <circle cx="52" cy="50" r="26" fill="var(--parchment-light)" fillOpacity="0.35" stroke="var(--gold-accent)" strokeWidth="1.8" />
          <circle cx="52" cy="50" r="20" stroke="var(--ink-primary)" strokeWidth="1" />
          <path d="M52 50 V36 M52 50 L62 56" stroke="var(--wax-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M78 50 H102" stroke="var(--gold-accent)" strokeWidth="1.3" />
          <rect x="102" y="26" width="40" height="46" rx="2" fill="var(--forest-soft)" stroke="var(--forest-accent)" strokeWidth="1.2" />
          <path d="M102 36 H142" stroke="var(--wax-accent)" strokeWidth="1.8" />
          <path d="M110 46 H118 M125 46 H134 M110 56 H118 M125 56 H134" stroke="var(--ink-primary)" strokeWidth="1.4" />
        </svg>
      );

    case 'weed-detection':
      return (
        <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="14" width="112" height="68" rx="2" fill="var(--parchment-light)" fillOpacity="0.28" stroke="var(--gold-accent)" strokeWidth="1.3" />
          <path d="M24 38 H136 M24 60 H136 M64 14 V82 M98 14 V82" stroke="var(--gold-hairline)" strokeWidth="0.7" strokeDasharray="3 3" />
          <path d="M54 68 C44 56, 44 40, 54 30 C64 40, 64 56, 54 68 Z" fill="var(--forest-accent)" fillOpacity="0.26" stroke="var(--forest-accent)" strokeWidth="1.2" />
          <path d="M104 68 C94 56, 94 38, 108 28 C118 40, 118 56, 104 68 Z" fill="var(--wax-accent)" fillOpacity="0.2" stroke="var(--wax-accent)" strokeWidth="1.2" />
          <rect x="88" y="24" width="34" height="48" stroke="var(--wax-accent)" strokeWidth="1.2" strokeDasharray="4 2" />
        </svg>
      );

    case 'parallel-loa':
      return (
        <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
          <path d="M16 32 H144 M16 48 H144 M16 64 H144" stroke="var(--forest-accent)" strokeWidth="0.9" strokeDasharray="4 3" opacity="0.65" />
          <circle cx="56" cy="48" r="24" fill="var(--gold-soft)" stroke="var(--gold-accent)" strokeWidth="1.8" />
          <path d="M56 24 V72 M32 48 H80" stroke="var(--ink-primary)" strokeWidth="1" opacity="0.65" />
          <circle cx="56" cy="48" r="5" fill="var(--wax-accent)" />
          <circle cx="104" cy="48" r="24" fill="var(--gold-soft)" stroke="var(--gold-accent)" strokeWidth="1.8" />
          <path d="M104 24 V72 M80 48 H128" stroke="var(--ink-primary)" strokeWidth="1" opacity="0.65" />
          <circle cx="104" cy="48" r="5" fill="var(--forest-accent)" />
        </svg>
      );

    case 'space-shuttle':
      return (
        <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
          <ellipse cx="80" cy="48" rx="62" ry="22" stroke="var(--gold-hairline)" strokeWidth="0.9" strokeDasharray="3 4" />
          <path d="M80 14 L91 38 L91 64 L80 70 L69 64 L69 38 Z" fill="var(--parchment-light)" fillOpacity="0.55" stroke="var(--ink-primary)" strokeWidth="1.3" />
          <path d="M69 44 L44 66 L69 62 Z M91 44 L116 66 L91 62 Z" fill="var(--gold-soft)" stroke="var(--gold-accent)" strokeWidth="1.2" />
          <path d="M74 68 L77 80 L80 72 L83 80 L86 68" stroke="var(--wax-accent)" strokeWidth="1.3" fill="var(--wax-accent)" fillOpacity="0.24" />
        </svg>
      );
  }
}

/** Crisp system-flow blueprint diagram rendered in IBM Plex Mono inside the modal. */
export function ProjectBlueprintView({ project }: { project: ProjectItem }) {
  return (
    <div
      className="flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border border-[#67E8F9]/55 bg-[#1B242B] p-4 text-[#E2C992]"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-[#67E8F9]">
        <span>Blueprint Flow</span>
        <span>{project.roman} / V</span>
      </div>

      <div
        data-no-chapter-swipe
        className="no-scrollbar my-4 flex flex-wrap items-center justify-center gap-1.5 overflow-x-auto sm:flex-nowrap"
      >
        {project.flowSteps.map((step, idx) => (
          <div key={step.label} className="flex items-center gap-1.5">
            <div className="min-w-[68px] rounded-[2px] border border-[#E2C992]/70 bg-[#12191F] px-2 py-2 text-center shadow-sm">
              <div className="text-[10px] font-semibold leading-tight text-[#E2C992]">
                {step.label}
              </div>
              {step.sub && (
                <div className="mt-0.5 text-[8.5px] leading-tight text-[#67E8F9]">
                  {step.sub}
                </div>
              )}
            </div>
            {idx < project.flowSteps.length - 1 && (
              <span aria-hidden="true" className="text-xs font-bold text-[#67E8F9]">
                →
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="border-t border-[#67E8F9]/25 pt-2 text-[10px] leading-snug text-[#B8D8E3]">
        {project.flowNote}
      </p>
    </div>
  );
}
