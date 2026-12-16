import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface PreferencesContextValue {
  motionEnabled: boolean;
  prefersReducedMotion: boolean;
  toggleMotion: () => void;
  darkMode: boolean;
  toggleDarkMode: (origin?: { x: number; y: number }) => void;
  isTouch: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const STORAGE_MOTION = 'ma_motion_enabled';
const STORAGE_THEME = 'ma_theme_dark';

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const saved = window.localStorage.getItem(STORAGE_MOTION);
    return saved === null ? true : saved === 'true';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_THEME) === 'true';
  });

  const [isTouch, setIsTouch] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  });

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onReduceChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setMotionEnabled(false);
    };
    mqReduce.addEventListener('change', onReduceChange);

    const mqTouch = window.matchMedia('(hover: none) and (pointer: coarse)');
    const onTouchChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mqTouch.addEventListener('change', onTouchChange);

    return () => {
      mqReduce.removeEventListener('change', onReduceChange);
      mqTouch.removeEventListener('change', onTouchChange);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!motionEnabled || prefersReducedMotion) {
      root.classList.add('no-motion');
    } else {
      root.classList.remove('no-motion');
    }
    window.localStorage.setItem(STORAGE_MOTION, String(motionEnabled));
  }, [motionEnabled, prefersReducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', darkMode ? '#0F0F11' : '#E9E9E6');
    }
    window.localStorage.setItem(STORAGE_THEME, String(darkMode));
  }, [darkMode]);

  const toggleMotion = useCallback(() => {
    setMotionEnabled((prev) => !prev);
  }, []);

  const toggleDarkMode = useCallback(
    (origin?: { x: number; y: number }) => {
      const nextDark = !darkMode;
      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (
        !motionEnabled ||
        prefersReducedMotion ||
        typeof docWithVT.startViewTransition !== 'function'
      ) {
        setDarkMode(nextDark);
        return;
      }

      const x = origin?.x ?? window.innerWidth - 48;
      const y = origin?.y ?? window.innerHeight - 48;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = docWithVT.startViewTransition(() => {
        setDarkMode(nextDark);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 560,
              easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Safe ignore if transition aborted
        });
    },
    [darkMode, motionEnabled, prefersReducedMotion]
  );

  return (
    <PreferencesContext.Provider
      value={{
        motionEnabled: motionEnabled && !prefersReducedMotion,
        prefersReducedMotion,
        toggleMotion,
        darkMode,
        toggleDarkMode,
        isTouch,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
