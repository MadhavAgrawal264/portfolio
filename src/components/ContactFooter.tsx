import { useState } from 'react';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';
import { useLocalTime } from '../hooks/useLocalTime';
import { InkCanvas } from './InkCanvas';
import { MagneticButton } from './MagneticButton';
import { ResumeButton } from './ResumeButton';

export function ContactFooter() {
  const { motionEnabled, isTouch } = usePreferences();
  const localTime = useLocalTime(SITE.timezone);
  const [copied, setCopied] = useState(false);
  const [promptFaded, setPromptFaded] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contact.email);
    } catch {
      const input = document.createElement('textarea');
      input.value = SITE.contact.email;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and footer"
      className="relative min-h-[82vh] w-full overflow-hidden border-t flex flex-col justify-between"
      style={{
        borderColor: 'var(--line)',
        padding: 'clamp(44px, 7vh, 80px) var(--gut) clamp(28px, 4vh, 44px)',
      }}
    >
      {/* Interactive Ink Footer Background */}
      <InkCanvas
        variant="footer"
        onInteract={() => setPromptFaded(true)}
        className="absolute inset-0 z-0"
      />

      {/* Top Row: Eyebrow + Back to top */}
      <div className="relative z-10 mx-auto flex w-full max-w-[var(--max)] items-center justify-between gap-4">
        <span className="eyebrow">{SITE.contact.eyebrow}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[40px] items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-65"
          style={{ color: 'var(--ink)' }}
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>

      {/* Huge Staggered LET'S CONNECT! */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[var(--max)] py-10 pointer-events-none select-none">
        <h2
          className="flex flex-col font-normal uppercase leading-[0.86] tracking-[-0.025em]"
          style={{
            fontSize: 'clamp(52px, 11.4vw, 194px)',
            color: 'var(--ink)',
          }}
        >
          <span className="self-start">{SITE.contact.headingTop}</span>
          <span className="self-end text-right">{SITE.contact.headingBottom}</span>
        </h2>
      </div>

      {/* Right-aligned Contact Table */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--max)] pb-10">
        <div
          className="ml-auto w-full max-w-[660px] border-t"
          style={{ borderColor: 'var(--line)' }}
        >
          {/* Email row */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b py-4 sm:py-5"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
              <span
                className="w-24 text-[12px] font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--muted)' }}
              >
                Email
              </span>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="border-b text-[15px] sm:text-base transition-opacity hover:opacity-70"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              >
                {SITE.contact.email}
              </a>
            </div>

            <MagneticButton>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`pill-btn ${copied ? 'is-active' : ''}`}
              >
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </MagneticButton>
          </div>

          {/* Phone row */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b py-4 sm:py-5"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
              <span
                className="w-24 text-[12px] font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--muted)' }}
              >
                Phone
              </span>
              <a
                href={SITE.contact.phoneHref}
                className="text-[15px] sm:text-base transition-opacity hover:opacity-70"
                style={{ color: 'var(--ink)' }}
              >
                {SITE.contact.phoneDisplay}
              </a>
            </div>

            <MagneticButton>
              <a href={SITE.contact.phoneHref} className="pill-btn">
                <span>Call</span>
                <span aria-hidden="true">↗</span>
              </a>
            </MagneticButton>
          </div>

          {/* Verified GitHub row */}
          {SITE.contact.socials.map((soc) => (
            <div
              key={soc.label}
              className="flex flex-wrap items-center justify-between gap-4 border-b py-4 sm:py-5"
              style={{ borderColor: 'var(--line)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
                <span
                  className="w-24 text-[12px] font-medium uppercase tracking-[0.12em]"
                  style={{ color: 'var(--muted)' }}
                >
                  {soc.label}
                </span>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] sm:text-base transition-opacity hover:opacity-70"
                  style={{ color: 'var(--ink)' }}
                >
                  {soc.displayValue}
                </a>
              </div>

              <MagneticButton>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                >
                  <span>Open</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </MagneticButton>
            </div>
          ))}

          {/* Resume Download row */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b py-4 sm:py-5"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
              <span
                className="w-24 text-[12px] font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--muted)' }}
              >
                Resume
              </span>
              <span className="text-[15px] sm:text-base" style={{ color: 'var(--ink)' }}>
                {SITE.resumeFileName}
              </span>
            </div>

            <ResumeButton label="Download" />
          </div>
        </div>
      </div>

      {/* Bottom Bar: City & Local Time | Stir Prompt | Toast & Copyright */}
      <div className="relative z-10 mx-auto grid w-full max-w-[var(--max)] grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end pt-4 text-[12px] font-medium uppercase tracking-[0.12em]">
        <div className="flex flex-wrap items-center gap-3" style={{ color: 'var(--ink)' }}>
          <span>{SITE.location}</span>
          <span aria-hidden="true" style={{ color: 'var(--muted)' }}>
            •
          </span>
          <span style={{ color: 'var(--muted)' }}>{localTime} IST</span>
        </div>

        <p
          className={`text-left sm:text-center normal-case tracking-normal text-[13px] transition-opacity duration-700 ${
            promptFaded ? 'opacity-25' : 'opacity-75'
          }`}
          style={{ color: 'var(--muted)' }}
        >
          {isTouch ? SITE.contact.footerPromptTouch : SITE.contact.footerPromptDesktop}
        </p>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <span
            role="status"
            aria-live="polite"
            className={`normal-case tracking-normal text-[13px] transition-opacity duration-300 ${
              copied ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ color: 'var(--ink)' }}
          >
            Copied to your clipboard.
          </span>
          <span style={{ color: 'var(--ink)' }}>© {SITE.copyrightYear}</span>
        </div>
      </div>

      {/* Floating toast notification on copy */}
      {copied && (
        <div
          role="alert"
          className="fixed bottom-6 left-1/2 z-[150] -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] shadow-lg"
          style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
        >
          Email copied to clipboard
        </div>
      )}
    </footer>
  );
}
