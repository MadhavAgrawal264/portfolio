import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PROJECTS,
  getProjectCategories,
  type ProjectCategory,
} from '../data/projects';
import { MagneticButton } from './MagneticButton';

export function WorkIndex() {
  const categories = useMemo(() => getProjectCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <section
      id="work-index"
      aria-label="Work index"
      className="container-editorial border-t"
      style={{
        borderColor: 'var(--line)',
        paddingBlock: 'clamp(72px, 12vh, 136px)',
      }}
    >
      {/* Header + Filter Chips */}
      <div className="flex flex-col gap-6 pb-10 sm:pb-12">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Work Index</span>
          <h2
            className="font-normal uppercase leading-[0.94] tracking-[-0.02em]"
            style={{ fontSize: 'var(--t-display)', color: 'var(--ink)' }}
          >
            All Projects
          </h2>
        </div>

        {/* Dynamic Filter Chips: All + 3 category tags with live counts */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`pill-btn ${selectedCategory === 'All' ? 'is-active' : ''}`}
          >
            <span>All</span>
            <span className="opacity-70">{PROJECTS.length}</span>
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.name)}
                className={`pill-btn ${active ? 'is-active' : ''}`}
              >
                <span>{cat.name}</span>
                <span className="opacity-70">{cat.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Rows */}
      <ul className="border-t" style={{ borderColor: 'var(--line)' }}>
        {filteredProjects.map((project) => {
          const target = project.isExternalRoute ?? `/work/${project.slug}`;
          return (
            <li
              key={project.slug}
              className="group border-b py-6 sm:py-8 transition-colors duration-300"
              style={{ borderColor: 'var(--line)' }}
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-6">
                {/* Index + Title + Role + Tag */}
                <div className="md:col-span-5 flex items-start gap-4 sm:gap-6">
                  <span
                    className="pt-1 text-xs font-medium tracking-[0.14em]"
                    style={{ color: 'var(--muted)' }}
                  >
                    {project.index}
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3
                        className="text-2xl sm:text-[28px] font-normal uppercase leading-tight tracking-[-0.015em]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <div
                      className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.1em]"
                      style={{ color: 'var(--muted)' }}
                    >
                      <span>{project.role}</span>
                      <span aria-hidden="true">•</span>
                      <span
                        className="rounded-full border px-2.5 py-0.5 text-[11px]"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        {project.primaryTag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* One-line Outcome (key span bold) */}
                <div className="md:col-span-4">
                  <p className="text-[15px] leading-[1.55]" style={{ color: 'var(--text)' }}>
                    {project.outcomeParts.map((part, idx) =>
                      part.bold ? (
                        <strong
                          key={idx}
                          className="font-semibold"
                          style={{ color: 'var(--ink)' }}
                        >
                          {part.text}
                        </strong>
                      ) : (
                        <span key={idx}>{part.text}</span>
                      )
                    )}
                  </p>
                </div>

                {/* Thumbnail + Live Link / View Case Study CTA */}
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
                  <Link
                    to={target}
                    aria-label={`${project.title} preview`}
                    className="block h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </Link>

                  <div className="flex items-center gap-2 shrink-0">
                    {project.externalLink && (
                      <a
                        href={project.externalLink.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} — ${project.externalLink.label}`}
                        title={project.externalLink.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                        style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                      >
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <MagneticButton>
                      <Link to={target} className="pill-btn shrink-0">
                        <span>{project.ctaLabel}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
