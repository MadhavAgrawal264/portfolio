import { useState } from 'react';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';
import { DarkroomPortrait } from './DarkroomPortrait';
import { MagneticButton } from './MagneticButton';
import { ResumeButton } from './ResumeButton';

export function AboutSection() {
  const { isTouch, motionEnabled } = usePreferences();
  const [depth, setDepth] = useState({ x: 0, y: 0 });

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setDepth({ x: nx, y: ny });
  };

  const resetDepth = () => setDepth({ x: 0, y: 0 });

  return (
    <section
      id="about"
      aria-label="About Madhav Agrawal"
      className="container-editorial"
      style={{ paddingBlock: 'var(--sec)' }}
    >
      {/* Eyebrow */}
      <div className="mb-12 sm:mb-16">
        <span className="eyebrow">{SITE.about.eyebrow}</span>
      </div>

      {/* Portrait + Overlapping Multi-Plane Mix-Blend Difference Typography */}
      <div
        onPointerMove={handleStageMove}
        onPointerLeave={resetDepth}
        className="relative mx-auto flex flex-col items-center"
      >
        <div className="relative flex w-full items-center justify-center py-4 sm:py-8">
          {/* Centered Blended Portrait (mid-depth plane) */}
          <div className="relative w-[clamp(260px,36vw,460px)] aspect-[76/92]">
            <DarkroomPortrait
              src={SITE.about.portraitSrc}
              alt={SITE.about.portraitAlt}
              parallaxOffset={{
                x: depth.x * -14,
                y: depth.y * -10,
              }}
              className="h-full w-full"
            />
          </div>

          {/* Overlapping Huge Display Title (foreground plane with difference blend) */}
          <h2
            aria-label="Hi, I'm Madhav."
            className="pointer-events-none absolute inset-0 flex flex-col justify-between select-none font-normal uppercase leading-[0.86] tracking-[-0.02em] transition-transform duration-300 ease-out"
            style={{
              fontSize: 'clamp(52px, 11.5vw, 196px)',
              color: '#ffffff',
              mixBlendMode: 'difference',
              transform: motionEnabled
                ? `translate3d(${(depth.x * 16).toFixed(1)}px, ${(depth.y * 12).toFixed(1)}px, 0)`
                : undefined,
            }}
          >
            <span className="self-start">{SITE.about.headlineTop}</span>
            <span className="self-end text-right">{SITE.about.headlineBottom}</span>
          </h2>
        </div>

        <p
          className="mt-5 text-center text-[12px] font-medium uppercase tracking-[0.12em]"
          style={{ color: 'var(--muted)' }}
        >
          {isTouch ? SITE.about.portraitCaptionTouch : SITE.about.portraitCaptionDesktop}
        </p>
      </div>

      {/* 2-Column Bio + Internship Objective + Languages + Contact/Resume Actions */}
      <div className="mt-16 sm:mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 flex flex-col gap-5">
          {SITE.about.bioParagraphs.slice(0, 2).map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'max-w-[40ch] font-normal leading-[1.5]'
                  : 'max-w-[46ch] text-[16px] leading-[1.62]'
              }
              style={{
                fontSize: idx === 0 ? 'var(--t-lead)' : undefined,
                color: idx === 0 ? 'var(--ink)' : 'var(--text)',
              }}
            >
              {para}
            </p>
          ))}

          {/* Internship Objective */}
          <div
            className="mt-2 rounded-2xl border-l-2 p-5"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--accent-soft)',
            }}
          >
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent)' }}
            >
              Internship Objective
            </span>
            <p className="mt-1.5 text-[15px] leading-[1.55]" style={{ color: 'var(--ink)' }}>
              {SITE.about.internshipObjective}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            {SITE.about.bioParagraphs.slice(2).map((para, idx) => (
              <p
                key={idx}
                className="max-w-[46ch] text-[16px] leading-[1.62]"
                style={{ color: 'var(--text)' }}
              >
                {para}
              </p>
            ))}

            {/* Languages */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span
                className="text-xs font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--muted)' }}
              >
                Languages:
              </span>
              {SITE.about.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-full border px-3 py-1 text-xs"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  {lang.name} — {lang.level}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-3">
            <ResumeButton />
            <MagneticButton>
              <a href={`mailto:${SITE.contact.email}`} className="pill-btn">
                <span>Email</span>
                <span aria-hidden="true">↗</span>
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href={SITE.contact.phoneHref} className="pill-btn">
                <span>Call</span>
                <span aria-hidden="true">↗</span>
              </a>
            </MagneticButton>
            {SITE.contact.socials.map((soc) => (
              <MagneticButton key={soc.label}>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                >
                  <span>{soc.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </MagneticButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
