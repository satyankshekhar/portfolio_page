import { useEffect } from 'react';

let activeLocks = 0;
let previousOverflow = '';

/**
 * Safely locks document body scrolling while any modal, drawer, or bottom sheet is open.
 * Reference-counted so nested/overlapping overlays never prematurely unlock scrolling.
 */
export function useBodyScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return;

    if (activeLocks === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [isLocked]);
}
