import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';
import { ResumeButton } from './ResumeButton';

interface HeaderProps {
  onNavigateSection?: (id: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const { motionEnabled, toggleMotion, darkMode, toggleDarkMode } = usePreferences();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setScrolledPastHero(window.scrollY > 140);
        return;
      }
      setScrolledPastHero(window.scrollY > Math.max(360, window.innerHeight * 0.68));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleSectionLink = (id: string) => {
    setMenuOpen(false);
    if (isHome) {
      if (onNavigateSection) {
        onNavigateSection(id);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' });
      }
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
    }
  };

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleDarkMode({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const navItems = [
    { num: '01', label: 'Work', type: 'section' as const, target: 'work' },
    { num: '02', label: 'Skills', type: 'section' as const, target: 'skills' },
    { num: '03', label: 'About', type: 'section' as const, target: 'about' },
    { num: '04', label: 'Credentials', type: 'section' as const, target: 'credentials' },
    { num: '05', label: 'Playground', type: 'route' as const, target: '/playground' },
    { num: '06', label: 'Contact', type: 'section' as const, target: 'contact' },
  ];
  const desktopNavItems = navItems.filter((item) => item.label !== 'Credentials');

  return (
    <>
      <header
        className="absolute top-0 left-0 right-0 z-50 pointer-events-none"
        style={{ padding: 'clamp(18px, 3vw, 40px) var(--gut)' }}
      >
        <div className="mx-auto flex max-w-[var(--max)] items-start justify-between gap-4">
          {/* Stacked Wordmark */}
          <Link
            to="/"
            onClick={handleBrandClick}
            className="pointer-events-auto header-blend inline-flex flex-col text-[15px] font-medium uppercase leading-[1.08] tracking-[0.04em] transition-opacity duration-300 hover:opacity-70"
            aria-label={`${SITE.name} — Back to top`}
          >
            <span>{SITE.wordmarkTop}</span>
            <span>{SITE.wordmarkBottom}</span>
          </Link>

          {/* Desktop inline nav (visible at top of page) */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-7"
          >
            <div className="header-blend flex items-center gap-5 lg:gap-7">
              {desktopNavItems.map((item) =>
                item.type === 'route' ? (
                  <Link
                    key={item.label}
                    to={item.target}
                    className="inline-flex min-h-[44px] items-center text-[13px] font-normal uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-65"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSectionLink(item.target)}
                    className="inline-flex min-h-[44px] items-center text-[13px] font-normal uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-65"
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>

            {/* Motion toggle: Sparkle on / Back to paper */}
            <button
              type="button"
              role="switch"
              aria-checked={motionEnabled}
              aria-label={`Motion toggle (${motionEnabled ? 'Sparkle on' : 'Back to paper'})`}
              onClick={toggleMotion}
              className="header-blend inline-flex min-h-[44px] items-center gap-2.5 text-[12px] uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-75"
              title={motionEnabled ? 'Motion: Sparkle on' : 'Motion: Back to paper'}
            >
              <span>{motionEnabled ? 'Sparkle on' : 'Back to paper'}</span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-[18px] w-[34px] items-center rounded-full border border-current p-[2px]"
              >
                <span
                  className={`h-3 w-3 rounded-full bg-current transition-transform duration-300 ease-out ${
                    motionEnabled ? 'translate-x-[14px]' : 'translate-x-0 opacity-60'
                  }`}
                />
              </span>
            </button>

            {/* Dark mode toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              aria-label={darkMode ? 'Switch to light paper mode' : 'Switch to dark mode'}
              onClick={handleThemeClick}
              className="header-blend inline-flex min-h-[44px] items-center gap-2 text-[12px] uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-75"
              title={darkMode ? 'Dark mode on' : 'Paper mode on'}
            >
              <span className="sr-only">Dark mode</span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-[22px] w-[42px] items-center rounded-full border border-current p-[2px]"
              >
                <span
                  className={`h-4 w-4 rounded-full bg-current transition-transform duration-300 ease-out ${
                    darkMode ? 'translate-x-[18px]' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          </nav>

          {/* Mobile hamburger button inside top bar */}
          <div className="pointer-events-auto flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-dialog"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] items-center justify-center p-2"
              style={{ color: 'var(--ink)' }}
            >
              <span className="flex flex-col gap-[6px]" aria-hidden="true">
                <span className="block h-[1.5px] w-6 bg-current" />
                <span className="block h-[1.5px] w-6 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fixed floating Menu pill after scrolling past hero */}
      <div
        className={`fixed right-[var(--gut)] top-[clamp(18px,3vw,36px)] z-50 transition-all duration-300 ${
          scrolledPastHero
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="fullscreen-nav-dialog"
          aria-label="Open navigation menu"
          className="inline-flex min-h-[44px] items-center gap-3 rounded-full border px-5 py-2 text-[12px] font-medium uppercase tracking-[0.14em] shadow-sm backdrop-blur-md transition-transform duration-300 hover:scale-[1.03]"
          style={{
            backgroundColor: darkMode
              ? 'rgba(26, 26, 29, 0.88)'
              : 'rgba(233, 233, 230, 0.9)',
            borderColor: 'var(--line-strong)',
            color: 'var(--ink)',
          }}
        >
          <span>Menu</span>
          <span className="flex flex-col gap-[5px]" aria-hidden="true">
            <span className="block h-[1.5px] w-5 bg-current" />
            <span className="block h-[1.5px] w-5 bg-current" />
          </span>
        </button>
      </div>

      {/* Full-screen Menu Overlay (Mobile + Folded Desktop) */}
      {menuOpen && (
        <div
          id="fullscreen-nav-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto px-[var(--gut)] py-7 sm:py-10"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
        >
          {/* Top row */}
          <div className="mx-auto flex w-full max-w-[var(--max)] items-start justify-between">
            <Link
              to="/"
              onClick={handleBrandClick}
              className="inline-flex flex-col text-[15px] font-medium uppercase leading-[1.08] tracking-[0.04em]"
            >
              <span>{SITE.wordmarkTop}</span>
              <span>{SITE.wordmarkBottom}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              style={{ borderColor: 'var(--line-strong)' }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2 2L16 16M16 2L2 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Numbered Navigation Items */}
          <nav aria-label="Full screen navigation" className="mx-auto my-auto w-full max-w-[var(--max)] py-8">
            <ul className="border-t" style={{ borderColor: 'var(--line)' }}>
              {navItems.map((item) => (
                <li
                  key={item.label}
                  className="border-b"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {item.type === 'route' ? (
                    <Link
                      to={item.target}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-6 py-4 sm:py-5 transition-opacity hover:opacity-65"
                    >
                      <span
                        className="text-xs font-medium tracking-[0.14em]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {item.num}
                      </span>
                      <span className="text-[clamp(28px,6vw,54px)] font-normal uppercase leading-none tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSectionLink(item.target)}
                      className="group flex w-full items-baseline gap-6 py-4 sm:py-5 text-left transition-opacity hover:opacity-65"
                    >
                      <span
                        className="text-xs font-medium tracking-[0.14em]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {item.num}
                      </span>
                      <span className="text-[clamp(28px,6vw,54px)] font-normal uppercase leading-none tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom Controls + Social Pills */}
          <div className="mx-auto flex w-full max-w-[var(--max)] flex-col gap-6 pt-4">
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                role="switch"
                aria-checked={motionEnabled}
                onClick={toggleMotion}
                className="inline-flex min-h-[44px] items-center gap-3 text-sm"
              >
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-[22px] w-[40px] items-center rounded-full border p-[2px]"
                  style={{ borderColor: 'var(--line-strong)' }}
                >
                  <span
                    className={`h-4 w-4 rounded-full transition-transform duration-300 ${
                      motionEnabled ? 'translate-x-[16px]' : 'translate-x-0 opacity-50'
                    }`}
                    style={{ backgroundColor: 'var(--ink)' }}
                  />
                </span>
                <span>{motionEnabled ? 'Sparkle on' : 'Back to paper'}</span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={darkMode}
                onClick={handleThemeClick}
                className="inline-flex min-h-[44px] items-center gap-3 text-sm"
              >
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-[22px] w-[40px] items-center rounded-full border p-[2px]"
                  style={{ borderColor: 'var(--line-strong)' }}
                >
                  <span
                    className={`h-4 w-4 rounded-full transition-transform duration-300 ${
                      darkMode ? 'translate-x-[16px]' : 'translate-x-0 opacity-50'
                    }`}
                    style={{ backgroundColor: 'var(--ink)' }}
                  />
                </span>
                <span>Dark mode</span>
              </button>
            </div>

            <div className="flex flex-wrap items-start gap-3">
              <ResumeButton />
              <a
                href={`mailto:${SITE.contact.email}`}
                className="pill-btn"
              >
                Email ↗
              </a>
              <a href={SITE.contact.phoneHref} className="pill-btn">
                Call ↗
              </a>
              {SITE.contact.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                >
                  {soc.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
