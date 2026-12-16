import { useEffect, useRef } from 'react';
import { usePreferences } from '../context/PreferencesContext';

export function CustomCursor() {
  const { motionEnabled, isTouch } = usePreferences();
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!motionEnabled || isTouch) {
      root.classList.remove('ink-cur');
      return;
    }

    root.classList.add('ink-cur');
    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let active = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX - 7;
      targetY = e.clientY - 7;
      active = true;

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [data-cursor="expand"], input, textarea')
      );
      dotRef.current?.classList.toggle('is-hover', interactive);
    };

    const onLeave = () => {
      active = false;
      if (dotRef.current) {
        dotRef.current.style.opacity = '0';
      }
    };

    const tick = () => {
      if (active && dotRef.current) {
        curX += (targetX - curX) * 0.24;
        curY += (targetY - curY) * 0.24;
        dotRef.current.style.opacity = '1';
        dotRef.current.style.setProperty('--cx', `${curX.toFixed(1)}px`);
        dotRef.current.style.setProperty('--cy', `${curY.toFixed(1)}px`);
        dotRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(
          1
        )}px, 0)${dotRef.current.classList.contains('is-hover') ? ' scale(2.1)' : ''}`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove('ink-cur');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(raf);
    };
  }, [motionEnabled, isTouch]);

  if (!motionEnabled || isTouch) return null;

  return <div ref={dotRef} className="ink-cursor-dot opacity-0" aria-hidden="true" />;
}
