import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';
import { InkCanvas } from './InkCanvas';

interface HeroProps {
  onScrollDown: () => void;
}

export function Hero({ onScrollDown }: HeroProps) {
  const { motionEnabled, darkMode, toggleDarkMode, isTouch } = usePreferences();
  const [roleIdx, setRoleIdx] = useState(0);
  const [hintFaded, setHintFaded] = useState(false);

  useEffect(() => {
    if (!motionEnabled) {
      setRoleIdx(0);
      return;
    }
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % SITE.heroRoles.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [motionEnabled]);

  const currentLines = SITE.heroRoles[roleIdx];

  const handleThemeOrb = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleDarkMode({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[540px] h-[100svh] w-full flex-col justify-between overflow-hidden"
      style={{ padding: 'clamp(108px, 16vh, 150px) var(--gut) clamp(26px, 4vh, 42px)' }}
    >
      {/* Fullscreen interactive ink canvas */}
      <InkCanvas
        variant="hero"
        onInteract={() => setHintFaded(true)}
        className="absolute inset-0 z-0"
      />

      {/* Accessible primary H1 */}
      <h1 className="sr-only">
        {SITE.name}, {SITE.roleLine} in {SITE.location}.
      </h1>

      {/* Spacer for top header clearance */}
      <div aria-hidden="true" />

      {/* Center Staggered Display Headline */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--max)] select-none pointer-events-none">
        <div
          key={roleIdx}
          aria-hidden="true"
          className="flex flex-col font-normal uppercase tracking-[-0.025em] leading-[0.89]"
          style={{
            fontSize: 'clamp(42px, 9.6vw, 148px)',
            color: 'var(--ink)',
          }}
        >
          <span className="line-mask">
            <span
              className="line-mask-inner transition-all duration-700 ease-out"
              style={{
                animation: motionEnabled
                  ? 'heroLineIn 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both'
                  : 'none',
              }}
            >
              {currentLines[0]}
            </span>
          </span>
          <span className="line-mask self-end text-right sm:pr-[4%]">
            <span
              className="line-mask-inner transition-all duration-700 ease-out"
              style={{
                animation: motionEnabled
                  ? 'heroLineIn 0.85s 0.08s cubic-bezier(0.2, 0.7, 0.2, 1) both'
                  : 'none',
              }}
            >
              {currentLines[1]}
            </span>
          </span>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 mx-auto grid w-full max-w-[var(--max)] grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
        {/* Bottom-left: Role & Location */}
        <div className="flex flex-col gap-0.5 text-[12px] font-medium uppercase tracking-[0.12em] leading-[1.45]">
          <span style={{ color: 'var(--ink)' }}>{SITE.name}</span>
          <span style={{ color: 'var(--muted)' }}>{SITE.roleLine}</span>
          <span style={{ color: 'var(--ink)' }}>{SITE.location}</span>
        </div>

        {/* Bottom-center: Interactive canvas hint */}
        <p
          className={`text-left sm:text-center text-[13px] transition-opacity duration-700 ${
            hintFaded ? 'opacity-45' : 'opacity-95'
          }`}
          style={{ color: darkMode ? 'var(--text)' : 'var(--muted)' }}
        >
          {isTouch ? SITE.heroHintTouch : SITE.heroHintDesktop}
        </p>

        {/* Bottom-right: Signature Orb Dark Mode toggle + Scroll cue */}
        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
          <div className="flex items-center gap-2.5">
            {darkMode && (
              <button
                type="button"
                onClick={handleThemeOrb}
                className="rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                style={{
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink)',
                  backgroundColor: 'rgba(15, 15, 17, 0.72)',
                }}
              >
                Back to paper
              </button>
            )}
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              aria-label={darkMode ? 'Switch back to paper theme' : 'Switch to dark mode'}
              onClick={handleThemeOrb}
              className="relative inline-flex h-[34px] w-[66px] items-center rounded-full border p-1 transition-all duration-500"
              style={{
                borderColor: 'var(--line-strong)',
                backgroundColor: darkMode ? '#18181B' : 'rgba(233, 233, 230, 0.72)',
              }}
            >
              <span
                aria-hidden="true"
                className={`h-6 w-6 rounded-full transition-transform duration-500 ${
                  darkMode ? 'translate-x-[30px]' : 'translate-x-0'
                }`}
                style={{
                  background: darkMode
                    ? 'radial-gradient(circle at 35% 35%, #F6E6B4, #D4AF63)'
                    : 'radial-gradient(circle at 35% 35%, #2B2B28, #0D0D0D)',
                  boxShadow: darkMode ? '0 0 14px rgba(212, 175, 99, 0.55)' : 'none',
                }}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={onScrollDown}
            className="inline-flex min-h-[36px] items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-65"
            style={{ color: 'var(--ink)' }}
          >
            <span>Scroll</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes heroLineIn {
          from {
            opacity: 0;
            transform: translateY(104%);
          }
          to {
            opacity: 1;
            transform: translateY(0%);
          }
        }
      `}</style>
    </section>
  );
}
