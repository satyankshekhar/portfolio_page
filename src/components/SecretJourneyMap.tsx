import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MapPin {
  id: 'patna' | 'bakhtiyarpur' | 'surat';
  label: string;
  years: string;
  note: string;
  x: number;
  y: number;
  labelY: number;
}

const MAP_PINS: MapPin[] = [
  {
    id: 'patna',
    label: 'Patna',
    years: '2019–2021',
    note: 'Where it started — school years and early curiosity about computers and problem solving.',
    x: 82,
    y: 88,
    labelY: -16,
  },
  {
    id: 'bakhtiyarpur',
    label: 'Bakhtiyarpur',
    years: '2021–2025',
    note: 'B.Tech CSE at Bakhtiyarpur College of Engineering — built core skills in software, DSA, and CUDA.',
    x: 215,
    y: 66,
    labelY: -16,
  },
  {
    id: 'surat',
    label: 'SVNIT Surat',
    years: '2025–2027',
    note: 'M.Tech CSE at SVNIT Surat — exploring AI agents, computer vision, and model quantization.',
    x: 348,
    y: 98,
    labelY: -16,
  },
];

/** Simple vintage-style dotted map connecting Patna -> Bakhtiyarpur -> SVNIT Surat. */
export function SecretJourneyMap() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<MapPin['id']>('surat');
  const active = MAP_PINS.find((pin) => pin.id === selectedId) ?? MAP_PINS[2];

  return (
    <div className="rounded-sm border border-[var(--gold-accent)]/70 bg-[var(--gold-soft)]/35 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 pb-2">
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-primary)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Journey Map
        </span>
        <span
          className="text-[9.5px] text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Click a pin
        </span>
      </div>

      <div className="overflow-hidden rounded-[2px] border border-[var(--gold-hairline)]/80 bg-[var(--parchment-mid)]/40">
        <svg
          viewBox="0 0 430 140"
          className="block h-auto w-full"
          role="img"
          aria-label="Dotted map connecting Patna, Bakhtiyarpur, and SVNIT Surat"
        >
          {/* Faint map grid lines */}
          <g stroke="var(--gold-hairline)" strokeWidth="0.6" opacity="0.38">
            <line x1="0" y1="45" x2="430" y2="45" strokeDasharray="2 6" />
            <line x1="0" y1="95" x2="430" y2="95" strokeDasharray="2 6" />
            <line x1="110" y1="0" x2="110" y2="140" strokeDasharray="2 6" />
            <line x1="215" y1="0" x2="215" y2="140" strokeDasharray="2 6" />
            <line x1="320" y1="0" x2="320" y2="140" strokeDasharray="2 6" />
          </g>

          {/* Small compass mark */}
          <g transform="translate(28, 114)" opacity="0.55">
            <circle cx="0" cy="0" r="10" stroke="var(--gold-accent)" strokeWidth="0.8" fill="none" />
            <path d="M0 -12 L2 -2 L12 0 L2 2 L0 12 L-2 2 L-12 0 L-2 -2 Z" fill="var(--gold-accent)" opacity="0.5" />
            <text x="0" y="-14" textAnchor="middle" fontSize="6" fill="var(--ink-primary)" style={{ fontFamily: 'var(--font-display)' }}>
              N
            </text>
          </g>

          {/* Vintage dotted route: Patna -> Bakhtiyarpur -> SVNIT Surat */}
          <path
            d="M82 88 Q148 56 215 66"
            fill="none"
            stroke="var(--wax-accent)"
            strokeWidth="1.8"
            strokeDasharray="4 4.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M215 66 Q282 72 348 98"
            fill="none"
            stroke="var(--wax-accent)"
            strokeWidth="1.8"
            strokeDasharray="4 4.5"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Pins */}
          {MAP_PINS.map((pin) => {
            const isSelected = pin.id === selectedId;
            return (
              <g
                key={pin.id}
                transform={`translate(${pin.x}, ${pin.y})`}
                onClick={() => setSelectedId(pin.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(pin.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${pin.label} (${pin.years})`}
                aria-pressed={isSelected}
                data-cursor="inspect"
                className="cursor-pointer outline-none"
              >
                {isSelected && (
                  <motion.circle
                    cx="0"
                    cy="0"
                    r="13"
                    fill="var(--gold-accent)"
                    fillOpacity="0.24"
                    stroke="var(--gold-accent)"
                    strokeWidth="1"
                    animate={
                      prefersReduced
                        ? undefined
                        : { r: [10, 15, 10], opacity: [0.65, 0.25, 0.65] }
                    }
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
                <circle cx="0" cy="0" r="28" fill="transparent" />
                <path
                  d="M0 -8 L6.5 0 L0 8 L-6.5 0 Z"
                  fill={isSelected ? 'var(--wax-accent)' : 'var(--parchment-light)'}
                  stroke={isSelected ? 'var(--gold-bright)' : 'var(--wax-accent)'}
                  strokeWidth="1.5"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="2.2"
                  fill={isSelected ? '#fae6c0' : 'var(--ink-primary)'}
                />
                <text
                  x="0"
                  y={pin.labelY}
                  textAnchor="middle"
                  fontSize={isSelected ? '10.5' : '9.5'}
                  fontWeight={isSelected ? '700' : '600'}
                  fill="var(--ink-primary)"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {pin.label}
                </text>
                <text
                  x="0"
                  y="21"
                  textAnchor="middle"
                  fontSize="7"
                  fill="var(--ink-muted)"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {pin.years}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile easy-tap pin buttons (≥44px tap targets) */}
      <div className="mt-2.5 grid grid-cols-3 gap-1.5 md:hidden">
        {MAP_PINS.map((pin) => {
          const isSelected = pin.id === selectedId;
          return (
            <button
              key={`pill-${pin.id}`}
              type="button"
              onClick={() => setSelectedId(pin.id)}
              aria-pressed={isSelected}
              data-cursor="inspect"
              className={`min-h-[44px] rounded-sm border px-2 py-1.5 text-[10.5px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[var(--wax-accent)] bg-[var(--wax-accent)] text-[#f6e8cf]'
                  : 'border-[var(--gold-hairline)] bg-[var(--parchment-light)]/45 text-[var(--ink-primary)]'
              }`}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {pin.label}
            </button>
          );
        })}
      </div>

      {/* 1-line note for selected pin */}
      <motion.div
        key={active.id}
        initial={prefersReduced ? false : { opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-2.5 rounded-sm border border-[var(--gold-hairline)]/70 bg-[var(--parchment-light)]/35 px-3.5 py-2.5"
      >
        <p className="text-[14.5px] leading-snug text-[var(--ink-primary)]">
          <strong style={{ fontFamily: 'var(--font-display)' }} className="text-[12.5px] tracking-[0.04em]">
            {active.label} ({active.years}):
          </strong>{' '}
          {active.note}
        </p>
      </motion.div>
    </div>
  );
}
