import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cursorPointerState } from './ScribeCursor';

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

interface CanvasMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  phase: number;
}

const STATIC_DUST_MOTES: DustMoteSpec[] = [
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
];

const CANVAS_MOTE_COUNT = 42;

/**
 * Full-viewport ambient study backdrop:
 * - Warm radial flickering candle glow from the upper-left corner.
 * - Desktop (`pointer: fine` & no reduced motion): lightweight interactive `<canvas>`
 *   of 42 golden dust motes that gently swirl away from the cursor's wake and brighten
 *   as they pass through the candlelight radius.
 * - Mobile / reduced motion: clean lightweight CSS dust motes (static when reduced motion).
 */
export function StudyAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useCanvas, setUseCanvas] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerMq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setUseCanvas(pointerMq.matches && !motionMq.matches);
    sync();
    pointerMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      pointerMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!useCanvas) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const motes: CanvasMote[] = Array.from({ length: CANVAS_MOTE_COUNT }, (_, i) => {
      const baseVx = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.28 - 0.14;
      const baseVy = -0.14 - Math.abs(Math.sin(i * 7.13)) * 0.26;
      const baseAlpha = 0.22 + (i % 5) * 0.08;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: 1.05 + (i % 4) * 0.62,
        baseAlpha,
        alpha: baseAlpha,
        phase: Math.random() * Math.PI * 2,
      };
    });

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      const cx = cursorPointerState.x;
      const cy = cursorPointerState.y;
      const cvx = cursorPointerState.vx;
      const cvy = cursorPointerState.vy;
      const pointerActive = cursorPointerState.active;
      const isMidnight = document.documentElement.getAttribute('data-theme') === 'midnight';

      const wakeRadius = 155;
      const lightRadius = 280;

      for (const m of motes) {
        // Gentle sinusoidal sway on top of ambient upward drift
        m.vx += (m.baseVx + Math.sin(time + m.phase) * 0.08 - m.vx) * 0.02;
        m.vy += (m.baseVy + Math.cos(time * 0.8 + m.phase) * 0.04 - m.vy) * 0.02;

        let targetAlpha = m.baseAlpha;

        if (pointerActive) {
          const dx = m.x - cx;
          const dy = m.y - cy;
          const dist = Math.hypot(dx, dy);

          // Soft swirl & drift away from cursor wake
          if (dist > 0.5 && dist < wakeRadius) {
            const strength = (1 - dist / wakeRadius);
            const nx = dx / dist;
            const ny = dy / dist;
            // Radial gentle repulsion + subtle tangential swirl + cursor velocity push
            m.vx += nx * strength * 0.16 - ny * strength * 0.06 + cvx * strength * 0.018;
            m.vy += ny * strength * 0.16 + nx * strength * 0.06 + cvy * strength * 0.018;
          }

          // Brighten softly inside cursor candlelight beam
          if (dist < lightRadius) {
            const glow = 1 - dist / lightRadius;
            targetAlpha = Math.min(0.95, m.baseAlpha + glow * (isMidnight ? 0.58 : 0.42));
          }
        }

        m.alpha += (targetAlpha - m.alpha) * 0.08;
        m.x += m.vx;
        m.y += m.vy;

        // Wrap cleanly around viewport edges
        if (m.y < -12) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 10;
        if (m.x > width + 12) m.x = -10;

        // Draw soft warm gold mote with subtle glow halo
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 3.4);
        grad.addColorStop(0, `rgba(255, 232, 174, ${m.alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(214, 168, 86, ${(m.alpha * 0.5).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(214, 168, 86, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [useCanvas]);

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

      {useCanvas ? (
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />
      ) : (
        STATIC_DUST_MOTES.map((mote, idx) => {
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
        })
      )}
    </div>
  );
}
