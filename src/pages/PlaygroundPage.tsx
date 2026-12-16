import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PLAYGROUND_SKETCHES,
  type PlaygroundSketch,
  type PlaygroundTag,
} from '../data/playground';
import { Header } from '../components/Header';
import { ContactFooter } from '../components/ContactFooter';
import { SketchCanvas } from '../components/PlaygroundSketches';
import { MagneticButton } from '../components/MagneticButton';

export function PlaygroundPage() {
  const [filter, setFilter] = useState<'All' | PlaygroundTag>('All');
  const [expanded, setExpanded] = useState<PlaygroundSketch | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const tags = useMemo(() => {
    const counts = new Map<PlaygroundTag, number>();
    for (const s of PLAYGROUND_SKETCHES) {
      for (const t of s.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, []);

  const visibleSketches = useMemo(() => {
    if (filter === 'All') return PLAYGROUND_SKETCHES;
    return PLAYGROUND_SKETCHES.filter((s) => s.tags.includes(filter));
  }, [filter]);

  return (
    <div>
      <Header />

      <main id="main-content" className="pt-28 sm:pt-36">
        <section className="container-editorial pb-12">
          <div className="mb-8">
            <MagneticButton>
              <Link to="/" className="pill-btn">
                <span aria-hidden="true">←</span>
                <span>Back Home</span>
              </Link>
            </MagneticButton>
          </div>

          <span className="eyebrow">Playground</span>
          <h1
            className="mt-4 font-normal uppercase leading-[0.88] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(50px, 9vw, 134px)', color: 'var(--ink)' }}
          >
            PLAY
            <br />
            GROUND.
          </h1>

          <p
            className="mt-6 max-w-[48ch] text-base sm:text-lg leading-[1.6]"
            style={{ color: 'var(--text)' }}
          >
            Small creative-code experiments built with Canvas 2D and procedural math, running live
            in your browser. Hover, sweep, or click any sketch to interact.
          </p>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter playground sketches"
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              type="button"
              aria-pressed={filter === 'All'}
              onClick={() => setFilter('All')}
              className={`pill-btn ${filter === 'All' ? 'is-active' : ''}`}
            >
              <span>All</span>
              <span className="opacity-70">{PLAYGROUND_SKETCHES.length}</span>
            </button>
            {tags.map((tag) => (
              <button
                key={tag.name}
                type="button"
                aria-pressed={filter === tag.name}
                onClick={() => setFilter(tag.name)}
                className={`pill-btn ${filter === tag.name ? 'is-active' : ''}`}
              >
                <span>{tag.name}</span>
                <span className="opacity-70">{tag.count}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Live Sketches Grid */}
        <section
          aria-label="Live creative-code sketches"
          className="container-editorial pb-24"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleSketches.map((sketch) => (
              <article
                key={sketch.id}
                className={`flex flex-col gap-3.5 ${
                  sketch.featured && filter === 'All' ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={`overflow-hidden rounded-2xl border ${
                    sketch.featured && filter === 'All' ? 'aspect-[16/8]' : 'aspect-[4/3]'
                  }`}
                  style={{ borderColor: 'var(--line)' }}
                >
                  <SketchCanvas id={sketch.id} className="h-full w-full" />
                </div>

                <div className="flex items-start justify-between gap-4 pt-1">
                  <div className="flex flex-col gap-1">
                    <h2
                      className="text-lg sm:text-xl font-medium uppercase tracking-[-0.01em]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {sketch.title}
                    </h2>
                    <p className="text-sm" style={{ color: 'var(--text)' }}>
                      {sketch.subtitle}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span
                        className="text-[11px] uppercase tracking-[0.1em]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {sketch.hint}
                      </span>
                      {sketch.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em]"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--muted)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpanded(sketch)}
                    aria-label={`Open ${sketch.title} fullscreen`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                  >
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactFooter />
      </main>

      {/* Fullscreen Sketch Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.title}
          className="fixed inset-0 z-[120] flex flex-col justify-between p-5 sm:p-10"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <h2
                className="text-xl font-medium uppercase tracking-[0.04em]"
                style={{ color: 'var(--ink)' }}
              >
                {expanded.title}
              </h2>
              <p className="text-xs uppercase tracking-[0.12em]" style={{ color: 'var(--muted)' }}>
                {expanded.hint}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(null)}
              className="pill-btn"
            >
              Close ✕
            </button>
          </div>
          <div
            className="flex-1 overflow-hidden rounded-2xl border"
            style={{ borderColor: 'var(--line)' }}
          >
            <SketchCanvas id={expanded.id} className="h-full w-full" />
          </div>
        </div>
      )}
    </div>
  );
}
