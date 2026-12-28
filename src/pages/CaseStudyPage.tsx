import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { Header } from '../components/Header';
import { ContactFooter } from '../components/ContactFooter';
import { WaterRippleImage } from '../components/WaterRippleImage';
import { MagneticButton } from '../components/MagneticButton';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  if (project.isExternalRoute) {
    return <Navigate to={project.isExternalRoute} replace />;
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const nextPath = nextProject.isExternalRoute ?? `/work/${nextProject.slug}`;

  return (
    <div
      style={
        {
          '--cs': project.accentColor,
          '--cs-soft': project.accentSoft,
        } as React.CSSProperties
      }
    >
      <Header />

      <main id="main-content" className="pt-28 sm:pt-36">
        {/* Top Back Pill + Title + Lead */}
        <section className="container-editorial pb-12 sm:pb-16">
          <div className="mb-8 sm:mb-10">
            <MagneticButton>
              <Link to="/#work-index" className="pill-btn">
                <span aria-hidden="true">←</span>
                <span>All Projects</span>
              </Link>
            </MagneticButton>
          </div>

          <div className="flex flex-col gap-6">
            <span className="eyebrow">
              Case Study {project.index} • {project.status}
            </span>

            <h1
              className="font-normal uppercase leading-[0.98] tracking-[-0.015em]"
              style={{ fontSize: 'var(--t-hero)', color: 'var(--ink)' }}
            >
              {project.title}
            </h1>

            <p
              className="max-w-[54ch] text-lg sm:text-[22px] leading-[1.48]"
              style={{ color: 'var(--text)' }}
            >
              {project.caseStudy.lead}
            </p>
          </div>

          {/* 4-column Metadata Grid */}
          <dl
            className="mt-10 grid grid-cols-2 gap-6 border-y py-6 sm:grid-cols-4"
            style={{ borderColor: 'var(--line)' }}
          >
            <div>
              <dt
                className="text-[11px] font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {project.role}
              </dd>
            </div>
            <div>
              <dt
                className="text-[11px] font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                Context
              </dt>
              <dd className="mt-1.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {project.teamOrContext}
              </dd>
            </div>
            <div>
              <dt
                className="text-[11px] font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                Year
              </dt>
              <dd className="mt-1.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {project.year}
              </dd>
            </div>
            <div>
              <dt
                className="text-[11px] font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                Focus
              </dt>
              <dd className="mt-1.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {project.caseStudy.stack.join(' · ')}
              </dd>
            </div>
          </dl>

          {project.caseStudy.privacyOrStatusNote && (
            <p
              className="mt-5 rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed"
              style={{
                borderColor: 'var(--line)',
                backgroundColor: 'var(--cs-soft)',
                color: 'var(--text)',
              }}
            >
              {project.caseStudy.privacyOrStatusNote}
            </p>
          )}

          {project.externalLink && (
            <div className="mt-6">
              <MagneticButton>
                <a
                  href={project.externalLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                >
                  <span>{project.externalLink.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </MagneticButton>
            </div>
          )}

          {/* Hero Showcase Visual */}
          <div className="mt-10">
            <WaterRippleImage
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/9] w-full shadow-sm"
            />
          </div>

          {/* Multi-Concept Showcase Gallery (e.g., 3 Techfest Websites) */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-12">
              <div className="mb-6 flex items-center justify-between">
                <span className="eyebrow">All Concepts Built ({project.gallery.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {project.gallery.map((item) => (
                  <article
                    key={item.title}
                    className="flex flex-col gap-3 rounded-2xl border p-4"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <WaterRippleImage
                      src={item.image}
                      alt={item.alt}
                      className="aspect-[16/9] w-full"
                    />
                    <h3
                      className="text-sm font-medium uppercase tracking-[0.06em]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                      {item.subtitle}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Editorial 2-Column Narrative Sections */}
        <section className="container-editorial">
          {project.caseStudy.sections.map((sec) => (
            <article
              key={sec.id}
              className="grid grid-cols-1 gap-6 border-t py-[clamp(48px,8vh,88px)] lg:grid-cols-12 lg:gap-12"
              style={{ borderColor: 'var(--line)' }}
            >
              <div className="lg:col-span-4">
                <span
                  className="text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{ color: 'var(--cs)' }}
                >
                  {sec.label}
                </span>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-5">
                <h2
                  className="text-2xl sm:text-[32px] font-normal leading-[1.2] tracking-[-0.015em]"
                  style={{ color: 'var(--ink)' }}
                >
                  {sec.heading}
                </h2>

                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="max-w-[64ch] text-[16px] sm:text-[17px] leading-[1.68]"
                    style={{ color: 'var(--text)' }}
                  >
                    {p}
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul
                    className="flex max-w-[62ch] flex-col gap-2.5 text-[15px] sm:text-[16px] leading-[1.6]"
                    style={{ color: 'var(--ink)' }}
                  >
                    {sec.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--cs)' }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.calloutTitle && sec.calloutBody && (
                  <aside
                    className="mt-2 rounded-xl border-l-2 p-5 sm:p-6"
                    style={{
                      borderColor: 'var(--cs)',
                      backgroundColor: 'var(--cs-soft)',
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.14em]"
                      style={{ color: 'var(--cs)' }}
                    >
                      {sec.calloutTitle}
                    </p>
                    <p
                      className="mt-2 text-base leading-[1.6]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {sec.calloutBody}
                    </p>
                  </aside>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* Bottom Switcher */}
        <section
          aria-label="Project navigation"
          className="container-editorial border-t py-14 sm:py-20"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <MagneticButton>
              <Link to="/#work-index" className="pill-btn">
                <span aria-hidden="true">←</span>
                <span>All Projects</span>
              </Link>
            </MagneticButton>

            <Link
              to={nextPath}
              className="group flex flex-col items-start sm:items-end gap-1.5"
            >
              <span
                className="text-[11px] font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                Next Project
              </span>
              <span
                className="inline-flex items-center gap-3 text-2xl sm:text-4xl font-normal uppercase tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: 'var(--ink)' }}
              >
                <span>{nextProject.title}</span>
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </section>

        <ContactFooter />
      </main>
    </div>
  );
}
