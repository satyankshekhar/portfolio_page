import { motion } from 'framer-motion';
import type { ThemeMode } from '../types/codex';

interface CandleToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function CandleToggle({ theme, onToggle }: CandleToggleProps) {
  const isMidnight = theme === 'midnight';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      data-cursor="candle"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={
        isMidnight
          ? 'Switch to Candlelight Parchment theme'
          : 'Switch to Midnight Library theme'
      }
      title={
        isMidnight
          ? 'Return to Candlelight Parchment'
          : 'Enter the Midnight Library'
      }
      className="group relative inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--ribbon-border)] bg-[#1d1712]/78 px-2.5 text-[var(--ribbon-text)] transition-colors duration-300 hover:border-[var(--gold-accent)] hover:bg-[#2a2118]/90 md:h-9 md:min-w-0 cursor-pointer"
    >
      {/* Ambient candle halo */}
      <span
        aria-hidden="true"
        className={`animate-candle-halo pointer-events-none absolute -top-2 left-1 h-8 w-8 rounded-full blur-md transition-opacity duration-500 ${
          isMidnight ? 'bg-[#f3b552] opacity-75' : 'bg-[#e8b45a] opacity-35'
        }`}
      />

      <svg
        viewBox="0 0 24 28"
        className="relative z-10 h-6 w-5 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer warm flame */}
        <g className="animate-candle-flame">
          <path
            d="M12 2.2C14.1 5.4 15.8 7.5 15.8 9.8C15.8 11.9 14.1 13.5 12 13.5C9.9 13.5 8.2 11.9 8.2 9.8C8.2 7.5 9.9 5.4 12 2.2Z"
            fill={isMidnight ? '#F6BE59' : '#DF9A3F'}
            opacity={isMidnight ? '1' : '0.92'}
          />
          {/* Inner bright flame core */}
          <path
            d="M12 6.2C13 7.8 13.6 8.9 13.6 10.1C13.6 11.1 12.9 11.9 12 11.9C11.1 11.9 10.4 11.1 10.4 10.1C10.4 8.9 11 7.8 12 6.2Z"
            fill="#FFF2C6"
          />
        </g>

        {/* Wick */}
        <path d="M12 12.8V14.4" stroke="#2D1E12" strokeWidth="1.2" strokeLinecap="round" />

        {/* Wax taper pillar */}
        <rect
          x="8.7"
          y="14.2"
          width="6.6"
          height="9.2"
          rx="1.2"
          fill={isMidnight ? '#DEC9A3' : '#EFE0C2'}
          stroke="#9E7E49"
          strokeWidth="0.9"
        />
        {/* Wax drip */}
        <path
          d="M10.4 14.4V17.4C10.4 17.9 10 18.2 9.7 18.2"
          stroke="#C8B085"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Brass saucer holder */}
        <path
          d="M5.2 23.4H18.8C18.3 25.1 16.6 25.8 12 25.8C7.4 25.8 5.7 25.1 5.2 23.4Z"
          fill="#B49355"
          stroke="#795E31"
          strokeWidth="0.8"
        />
        <path
          d="M18.6 22.8C20.2 22.4 21 21.5 21 20.6C21 19.7 20.2 19.1 19.2 19.2"
          stroke="#B49355"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>

      <span
        className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--gold-bright)] sm:inline"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {isMidnight ? 'Midnight' : 'Candlelight'}
      </span>
    </motion.button>
  );
}
