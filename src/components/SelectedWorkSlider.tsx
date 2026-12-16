import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import { usePreferences } from '../context/PreferencesContext';
import { WaterRippleImage } from './WaterRippleImage';

gsap.registerPlugin(ScrollTrigger);

export function SelectedWorkSlider() {
  const { motionEnabled, isTouch } = usePreferences();
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const [captionFaded, setCaptionFaded] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const usePinned = motionEnabled && !isTouch;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !usePinned) {
      triggerRef.current?.kill();
      triggerRef.current = null;
      return;
    }

    const total = PROJECTS.length;
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const scaled = self.progress * (total - 0.0001);
        const idx = Math.min(total - 1, Math.max(0, Math.floor(scaled)));
        const localProg = scaled - idx;
        setActiveIndex(idx);
        setSlideProgress(Math.min(1, Math.max(0, localProg)));
      },
    });
    triggerRef.current = st;

    return () => {
      st.kill();
      triggerRef.current = null;
    };
  }, [usePinned]);

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
    if (usePinned && triggerRef.current) {
      const total = PROJECTS.length;
      const targetProgress = (idx + 0.15) / total;
      const scrollY =
        triggerRef.current.start +
        (triggerRef.current.end - triggerRef.current.start) * targetProgress;
      window.scrollTo({ top: scrollY, behavior: 'smooth' });
    }
  };

  const activeProject = PROJECTS[activeIndex];
  const projectPath = activeProject.isExternalRoute ?? `/work/${activeProject.slug}`;

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected work showcase"
      className={usePinned ? 'relative h-[320vh]' : 'relative py-[var(--sec)]'}
    >
      <div
        className={
          usePinned
            ? 'sticky top-0 flex h-[100svh] min-h-[600px] flex-col justify-between px-[var(--gut)] py-[clamp(24px,4vh,44px)]'
            : 'container-editorial flex flex-col justify-between gap-10'
        }
      >
        {/* Top Bar: Eyebrow + 01 / 05 Counter */}
        <div className="mx-auto flex w-full max-w-[var(--max)] items-center justify-between pt-8 sm:pt-10">
          <div className="flex items-center gap-6">
            <span className="eyebrow">Selected Work</span>
            <span
              className="text-[12px] font-medium tracking-[0.14em]"
              style={{ color: 'var(--ink)' }}
            >
              {activeProject.index} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* 2-Column Main Stage */}
        <div className="mx-auto grid w-full max-w-[var(--max)] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 my-auto py-4">
          {/* Left Column: Title, Role, Outcome, CTA */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <h2
              key={activeProject.slug}
              className="font-normal uppercase leading-[0.92] tracking-[-0.02em]"
              style={{
                fontSize: 'clamp(42px, 5vw, 92px)',
                color: 'var(--ink)',
              }}
            >
              {activeProject.title}
            </h2>

            <div
              className="flex flex-wrap items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.12em]"
              style={{ color: 'var(--muted)' }}
            >
              <span>{activeProject.role}</span>
              <span aria-hidden="true">•</span>
              <span>{activeProject.status}</span>
            </div>

            <p
              className="max-w-[44ch] text-[16px] sm:text-[17px] leading-[1.6]"
              style={{ color: 'var(--text)' }}
            >
              {activeProject.sliderSummaryParts.map((part, idx) =>
                part.bold ? (
                  <strong key={idx} className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {part.text}
                  </strong>
                ) : (
                  <span key={idx}>{part.text}</span>
                )
              )}
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-1">
              <Link to={projectPath} className="editorial-cta">
                <span>{activeProject.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              {activeProject.externalLink && (
                <a
                  href={activeProject.externalLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-cta"
                >
                  <span>{activeProject.externalLink.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: WebGL Water Ripple Image */}
          <div className="lg:col-span-7 flex flex-col gap-2.5">
            <WaterRippleImage
              src={activeProject.image}
              alt={activeProject.imageAlt}
              onStir={() => setCaptionFaded(true)}
              className="aspect-[16/10] w-full shadow-sm"
            />
            <div className="flex items-center justify-end">
              <span
                className={`text-[11px] font-medium uppercase tracking-[0.12em] transition-opacity duration-500 ${
                  captionFaded ? 'opacity-35' : 'opacity-80'
                }`}
                style={{ color: 'var(--muted)' }}
              >
                {motionEnabled
                  ? isTouch
                    ? 'Tap the picture to stir the water'
                    : 'Move over the picture to stir the water'
                  : activeProject.teamOrContext}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Tab Slider List */}
        <div
          role="tablist"
          aria-label="Featured projects"
          className="mx-auto grid w-full max-w-[var(--max)] grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            const fillRatio = usePinned
              ? idx < activeIndex
                ? 1
                : isActive
                  ? Math.max(0.15, slideProgress)
                  : 0
              : isActive
                ? 1
                : 0;

            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectProject(idx)}
                className="group flex flex-col items-start gap-2.5 text-left"
              >
                <span
                  aria-hidden="true"
                  className="relative block h-[2px] w-full overflow-hidden"
                  style={{ backgroundColor: 'var(--line)' }}
                >
                  <span
                    className="absolute inset-y-0 left-0 w-full origin-left transition-transform duration-300"
                    style={{
                      backgroundColor: 'var(--ink)',
                      transform: `scaleX(${fillRatio})`,
                    }}
                  />
                </span>
                <span
                  className="flex items-baseline gap-2 text-[12px] font-medium uppercase tracking-[0.1em] transition-opacity duration-200 group-hover:opacity-100"
                  style={{
                    color: isActive ? 'var(--ink)' : 'var(--muted)',
                    opacity: isActive ? 1 : 0.72,
                  }}
                >
                  <span>{project.index}</span>
                  <span className="truncate">
                    {project.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
