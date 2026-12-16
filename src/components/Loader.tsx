import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';

export function Loader() {
  const { motionEnabled } = usePreferences();
  const [visible, setVisible] = useState(() => motionEnabled);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!motionEnabled) {
      setVisible(false);
      return;
    }

    let cancelled = false;
    const minWait = new Promise((r) => window.setTimeout(r, 520));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.all([minWait, fontsReady]).then(() => {
      if (cancelled) return;
      setFading(true);
      window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, 480);
    });

    return () => {
      cancelled = true;
    };
  }, [motionEnabled]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[9995] flex flex-col items-center justify-center gap-5 transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      <span
        className="relative inline-flex h-4 w-4 items-center justify-center"
        aria-hidden="true"
      >
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: 'var(--ink)' }}
        />
      </span>
      <p
        className="text-xs font-medium uppercase tracking-[0.22em]"
        style={{ color: 'var(--muted)' }}
      >
        {SITE.loaderText}
      </p>
    </div>
  );
}
