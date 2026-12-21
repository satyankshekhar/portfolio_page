import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

/** Shared mutable pointer telemetry read directly by canvas dust physics (zero React re-renders). */
export const cursorPointerState = {
  x: -999,
  y: -999,
  vx: 0,
  vy: 0,
  active: false,
};

type CursorState =
  | 'default'
  | 'seal'
  | 'turn-next'
  | 'turn-prev'
  | 'inspect'
  | 'gear'
  | 'cipher'
  | 'candle'
  | 'write'
  | 'link';

const DEFAULT_LABELS: Partial<Record<CursorState, string>> = {
  seal: 'BREAK',
  'turn-next': 'TURN',
  'turn-prev': 'TURN',
  inspect: 'INSPECT',
  cipher: 'DECODE',
};

const VALID_STATES = new Set<CursorState>([
  'default',
  'seal',
  'turn-next',
  'turn-prev',
  'inspect',
  'gear',
  'cipher',
  'candle',
  'write',
  'link',
]);

function resolveCursorTarget(node: EventTarget | null): { state: CursorState; label: string } {
  if (!(node instanceof Element)) {
    return { state: 'default', label: '' };
  }

  const explicit = node.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const raw = explicit.getAttribute('data-cursor') as CursorState | null;
    const state: CursorState = raw && VALID_STATES.has(raw) ? raw : 'default';
    const customLabel = explicit.getAttribute('data-cursor-label');
    const label = customLabel ?? DEFAULT_LABELS[state] ?? '';
    return { state, label };
  }

  if (
    node.closest(
      'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]'
    )
  ) {
    return { state: 'write', label: '' };
  }

  if (node.closest('a[href], button:not(:disabled), [role="button"]')) {
    return { state: 'link', label: '' };
  }

  return { state: 'default', label: '' };
}

/**
 * Desktop-only mysterious context-aware cursor ("The Scribe's Compass & Candle Halo").
 * - Never renders on touch devices or when `prefers-reduced-motion: reduce` is enabled.
 * - Uses requestAnimationFrame + direct DOM translate3d updates (zero React re-renders on mousemove).
 */
export function ScribeCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const docEl = document.documentElement;
    const root = rootRef.current;
    const inner = innerRef.current;
    const outer = outerRef.current;
    const labelEl = labelRef.current;
    const rippleEl = rippleRef.current;

    if (!root || !inner || !outer || !labelEl || !rippleEl) return;

    let enabled = false;
    let cursorActivated = false;
    let rafId = 0;
    let isVisible = false;
    let currentState: CursorState = 'default';
    let currentLabel = '';
    let targetX = 0;
    let targetY = 0;
    let outerX = 0;
    let outerY = 0;
    let prevOuterX = 0;
    let prevOuterY = 0;
    let hasMovedOnce = false;
    let cachedWell: HTMLElement | null = null;
    let wellLookupTick = 0;

    const writeAtmosphereCoords = (cx: number, cy: number) => {
      if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;
      docEl.style.setProperty('--cursor-x', `${cx.toFixed(1)}px`);
      docEl.style.setProperty('--cursor-y', `${cy.toFixed(1)}px`);

      // Update shared pointer telemetry for interactive canvas dust motes
      cursorPointerState.vx = cx - prevOuterX;
      cursorPointerState.vy = cy - prevOuterY;
      prevOuterX = cx;
      prevOuterY = cy;
      cursorPointerState.x = cx;
      cursorPointerState.y = cy;
      cursorPointerState.active = isVisible;

      // Update local page-well coords for masked hidden parchment watermarks
      if (!cachedWell || !cachedWell.isConnected || wellLookupTick++ % 30 === 0) {
        cachedWell = document.querySelector<HTMLElement>('.hardcover-page-well');
      }
      if (cachedWell) {
        const rect = cachedWell.getBoundingClientRect();
        cachedWell.style.setProperty('--well-cursor-x', `${(cx - rect.left).toFixed(1)}px`);
        cachedWell.style.setProperty('--well-cursor-y', `${(cy - rect.top).toFixed(1)}px`);
      }
    };

    const applyState = (state: CursorState, label: string) => {
      if (state !== currentState) {
        currentState = state;
        root.setAttribute('data-state', state);
      }
      if (label !== currentLabel) {
        currentLabel = label;
        labelEl.textContent = label;
        labelEl.setAttribute('data-has-label', label ? 'true' : 'false');
      }
    };

    const setVisible = (next: boolean) => {
      if (next === isVisible) return;
      isVisible = next;
      cursorPointerState.active = next;
      root.setAttribute('data-visible', next ? 'true' : 'false');
    };

    const tick = () => {
      const lerp = 0.17;
      outerX += (targetX - outerX) * lerp;
      outerY += (targetY - outerY) * lerp;

      outer.style.transform = `translate3d(${outerX.toFixed(2)}px, ${outerY.toFixed(2)}px, 0)`;
      writeAtmosphereCoords(outerX, outerY);

      const dist = Math.hypot(targetX - outerX, targetY - outerY);
      if (dist > 0.18) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        outerX = targetX;
        outerY = targetY;
        outer.style.transform = `translate3d(${outerX.toFixed(2)}px, ${outerY.toFixed(2)}px, 0)`;
        writeAtmosphereCoords(outerX, outerY);
        cursorPointerState.vx = 0;
        cursorPointerState.vy = 0;
        rafId = 0;
      }
    };

    const ensureRaf = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const deactivateCustomCursor = () => {
      cursorActivated = false;
      hasMovedOnce = false;
      docEl.classList.remove('custom-cursor-active');
      root.setAttribute('data-enabled', 'false');
      setVisible(false);
      cursorPointerState.x = -999;
      cursorPointerState.y = -999;
      cursorPointerState.vx = 0;
      cursorPointerState.vy = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!enabled) return;
      if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;

      targetX = event.clientX;
      targetY = event.clientY;
      inner.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!hasMovedOnce) {
        hasMovedOnce = true;
        outerX = targetX;
        outerY = targetY;
        prevOuterX = targetX;
        prevOuterY = targetY;
        outer.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
        writeAtmosphereCoords(outerX, outerY);
      } else {
        ensureRaf();
      }

      // Only hide the native OS cursor AFTER the custom cursor is positioned and confirmed active
      if (!cursorActivated) {
        cursorActivated = true;
        root.setAttribute('data-enabled', 'true');
        setVisible(true);
        docEl.classList.add('custom-cursor-active');
      } else {
        setVisible(true);
      }

      const next = resolveCursorTarget(event.target);
      applyState(next.state, next.label);
    };

    const onTouchStart = () => {
      if (cursorActivated) {
        deactivateCustomCursor();
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (!enabled || !cursorActivated || event.button !== 0) return;
      if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;
      root.setAttribute('data-pressed', 'true');
      rippleEl.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      rippleEl.classList.remove('is-pulsing');
      // Force reflow so rapid clicks replay the ink-ripple cleanly
      void rippleEl.offsetWidth;
      rippleEl.classList.add('is-pulsing');
    };

    const onMouseUp = () => {
      root.setAttribute('data-pressed', 'false');
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const onBlur = () => {
      setVisible(false);
      root.setAttribute('data-pressed', 'false');
    };

    const onScroll = () => {
      if (!enabled || !cursorActivated || !isVisible) return;
      // Keep masked parchment watermarks aligned during scrolling
      writeAtmosphereCoords(outerX, outerY);
      const el = document.elementFromPoint(targetX, targetY);
      const next = resolveCursorTarget(el);
      applyState(next.state, next.label);
    };

    const syncCapability = () => {
      const shouldEnable = pointerMq.matches && !motionMq.matches;
      if (shouldEnable === enabled) return;
      enabled = shouldEnable;

      if (enabled) {
        // Do NOT add `custom-cursor-active` yet — wait for first real mousemove event
        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('mousedown', onMouseDown, { passive: true });
        window.addEventListener('mouseup', onMouseUp, { passive: true });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        document.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('blur', onBlur);
        window.addEventListener('scroll', onScroll, { passive: true });
      } else {
        deactivateCustomCursor();
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchstart', onTouchStart);
        document.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('blur', onBlur);
        window.removeEventListener('scroll', onScroll);
      }
    };

    syncCapability();
    pointerMq.addEventListener('change', syncCapability);
    motionMq.addEventListener('change', syncCapability);

    return () => {
      pointerMq.removeEventListener('change', syncCapability);
      motionMq.removeEventListener('change', syncCapability);
      deactivateCustomCursor();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* "Candle-in-Hand" illumination overlay following --cursor-x / --cursor-y */}
      <div aria-hidden="true" className="candle-in-hand-overlay no-print" />

      <div
        ref={rootRef}
        aria-hidden="true"
        data-enabled="false"
        data-visible="false"
        data-state="default"
        data-pressed="false"
        className="scribe-cursor no-print"
      >
      {/* Subtle click ink-ripple burst */}
      <span ref={rippleRef} className="scribe-cursor-ripple" />

      {/* Trailing outer mysterious aura & morphing reticle */}
      <div ref={outerRef} className="scribe-cursor-outer">
        <span className="scribe-cursor-glow" />
        <span className="scribe-cursor-ring" />
        <span className="scribe-cursor-pulse-ring" />

        {/* Base compass ticks */}
        <svg viewBox="0 0 48 48" className="scribe-cursor-svg scribe-svg-compass" fill="none">
          <path d="M24 3v5M24 40v5M3 24h5M40 24h5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M9.2 9.2l2.6 2.6M36.2 36.2l2.6 2.6M38.8 9.2l-2.6 2.6M11.8 36.2l-2.6 2.6" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
        </svg>

        {/* Clockwork gear teeth (data-cursor="gear") */}
        <svg viewBox="0 0 56 56" className="scribe-cursor-svg scribe-svg-gear" fill="none">
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <line x1="28" y1="2" x2="28" y2="8" />
            <line x1="28" y1="48" x2="28" y2="54" />
            <line x1="2" y1="28" x2="8" y2="28" />
            <line x1="48" y1="28" x2="54" y2="28" />
            <line x1="9.6" y1="9.6" x2="13.8" y2="13.8" />
            <line x1="42.2" y1="42.2" x2="46.4" y2="46.4" />
            <line x1="46.4" y1="9.6" x2="42.2" y2="13.8" />
            <line x1="13.8" y1="42.2" x2="9.6" y2="46.4" />
          </g>
          <circle cx="28" cy="28" r="18.5" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.85" />
        </svg>

        {/* Magnifying-glass lens reticle (data-cursor="inspect") */}
        <svg viewBox="0 0 60 60" className="scribe-cursor-svg scribe-svg-inspect" fill="none">
          <circle cx="27" cy="27" r="16.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="27" cy="27" r="12.5" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.75" />
          <path d="M27 16v3.5M27 34.5V38M16 27h3.5M34.5 27H38" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <path d="M39 39l11.5 11.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>

        {/* Curved turn arrows (data-cursor="turn-next" / "turn-prev") */}
        <svg viewBox="0 0 52 52" className="scribe-cursor-svg scribe-svg-turn-next" fill="none">
          <path d="M16 28c2-9 11-12 20-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M32 16l5 6-7.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 52 52" className="scribe-cursor-svg scribe-svg-turn-prev" fill="none">
          <path d="M36 28c-2-9-11-12-20-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 16l-5 6 7.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Keyhole / rune ring (data-cursor="cipher") */}
        <svg viewBox="0 0 56 56" className="scribe-cursor-svg scribe-svg-cipher" fill="none">
          <circle cx="28" cy="28" r="20" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 4" opacity="0.85" />
          <circle cx="28" cy="24" r="4.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M25.5 28L23.5 36h9l-2-8" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>

        {/* Tiny antique-mono contextual badge */}
        <span ref={labelRef} data-has-label="false" className="scribe-cursor-label" />
      </div>

      {/* Exact-position inner point (diamond / ink-nib tip OR upright I-beam on write) */}
      <div ref={innerRef} className="scribe-cursor-inner">
        <span className="scribe-cursor-diamond" />
        <span className="scribe-cursor-ibeam" />
      </div>
      </div>
    </>,
    document.body
  );
}
