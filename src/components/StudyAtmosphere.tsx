import type { CSSProperties } from 'react';

interface DustMoteSpec {
  left: string;
  top: string;
  size: number;
  dx: string;
  dy: string;
  duration: string;
  delay: string;
  opacity: number;
}

const DUST_MOTES: DustMoteSpec[] = [
  { left: '8%', top: '24%', size: 3, dx: '34px', dy: '-96px', duration: '15s', delay: '0s', opacity: 0.65 },
  { left: '16%', top: '62%', size: 2.5, dx: '22px', dy: '-110px', duration: '18s', delay: '-3s', opacity: 0.45 },
  { left: '22%', top: '38%', size: 4, dx: '40px', dy: '-85px', duration: '16s', delay: '-7s', opacity: 0.55 },
  { left: '28%', top: '76%', size: 2, dx: '-18px', dy: '-120px', duration: '21s', delay: '-2s', opacity: 0.38 },
  { left: '12%', top: '48%', size: 3.5, dx: '28px', dy: '-75px', duration: '14s', delay: '-5s', opacity: 0.58 },
  { left: '34%', top: '18%', size: 2.5, dx: '30px', dy: '-90px', duration: '17s', delay: '-9s', opacity: 0.5 },
  { left: '42%', top: '72%', size: 3, dx: '18px', dy: '-105px', duration: '19s', delay: '-4s', opacity: 0.4 },
  { left: '48%', top: '30%', size: 2, dx: '-24px', dy: '-80px', duration: '16s', delay: '-11s', opacity: 0.46 },
  { left: '56%', top: '82%', size: 3.5, dx: '26px', dy: '-118px', duration: '20s', delay: '-6s', opacity: 0.36 },
  { left: '63%', top: '44%', size: 2.5, dx: '-22px', dy: '-94px', duration: '15s', delay: '-8s', opacity: 0.48 },
  { left: '70%', top: '20%', size: 3, dx: '16px', dy: '-78px', duration: '18s', delay: '-1s', opacity: 0.52 },
  { left: '77%', top: '66%', size: 2.5, dx: '-28px', dy: '-102px', duration: '22s', delay: '-12s', opacity: 0.35 },
  { left: '84%', top: '34%', size: 3.5, dx: '-16px', dy: '-88px', duration: '17s', delay: '-10s', opacity: 0.42 },
  { left: '90%', top: '58%', size: 2, dx: '-30px', dy: '-96px', duration: '19s', delay: '-14s', opacity: 0.34 },
  { left: '6%', top: '14%', size: 3.5, dx: '38px', dy: '-68px', duration: '13s', delay: '-2.5s', opacity: 0.68 },
  { left: '19%', top: '12%', size: 2.5, dx: '24px', dy: '-74px', duration: '15s', delay: '-6.5s', opacity: 0.6 },
];

/**
 * Full-viewport ambient study backdrop: warm radial flickering candle glow from
 * the upper-left corner and subtle drifting golden dust motes.
 */
export function StudyAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Upper-left warm flickering radial candle glow */}
      <div className="study-candle-glow absolute -top-[18%] -left-[12%] h-[90vh] w-[90vw] rounded-full" />

      {/* Subtle wooden desk plank shadow lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(255,220,160,0.45) 0px, transparent 1px, transparent 92px)',
        }}
      />

      {/* Floating golden dust motes */}
      {DUST_MOTES.map((mote, idx) => {
        const style = {
          left: mote.left,
          top: mote.top,
          width: `${mote.size}px`,
          height: `${mote.size}px`,
          '--mote-dx': mote.dx,
          '--mote-dy': mote.dy,
          '--mote-duration': mote.duration,
          '--mote-delay': mote.delay,
          '--mote-opacity': String(mote.opacity),
        } as CSSProperties;

        return <span key={idx} className="dust-mote" style={style} />;
      })}
    </div>
  );
}
