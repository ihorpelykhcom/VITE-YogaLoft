import { useEffect } from 'react';
import { animate, useReducedMotion } from 'motion/react';

const PRESS_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionPressFeedback() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let pressed: HTMLElement | null = null;
    const onPointerDown = (event: PointerEvent) => {
      pressed = (event.target as HTMLElement).closest<HTMLElement>(
        'button:not(:disabled), a[href], [role="button"]:not([aria-disabled="true"]), summary',
      );
      if (pressed)
        animate(pressed, { scale: 0.97 }, { duration: 0.14, ease: PRESS_EASE });
    };
    const onPointerEnd = () => {
      if (pressed)
        animate(pressed, { scale: 1 }, { duration: 0.18, ease: PRESS_EASE });
      pressed = null;
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointerup', onPointerEnd);
    window.addEventListener('pointercancel', onPointerEnd);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
    };
  }, [prefersReducedMotion]);

  return null;
}
