import { SITE } from '../data/site';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-label="Education, leadership, achievements, workshops, and presentations"
      className="container-editorial border-t"
      style={{
        borderColor: 'var(--line)',
        paddingBlock: 'clamp(72px, 12vh, 136px)',
      }}
    >
      <div className="flex flex-col gap-3 pb-12 sm:pb-14">
        <span className="eyebrow">Background &amp; Credentials</span>
        <h2
          className="font-normal uppercase leading-[0.94] tracking-[-0.02em]"
          style={{ fontSize: 'var(--t-display)', color: 'var(--ink)' }}
        >
          Education, Leadership &amp; Milestones
        </h2>
      </div>

      {/* 01 Education */}
      <div
        className="grid grid-cols-1 gap-6 border-t py-10 lg:grid-cols-12 lg:gap-12"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="lg:col-span-4">
          <span
            className="text-xs font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--muted)' }}
          >
            01 • Education
          </span>
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SITE.education.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-2xl border p-6"
              style={{ borderColor: 'var(--line)' }}
            >
              <span
                className="text-[11px] font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--accent)' }}
              >
                {edu.period}
              </span>
              <h3
                className="mt-2 text-lg font-medium leading-snug"
                style={{ color: 'var(--ink)' }}
              >
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                {edu.institution}
              </p>
              <ul className="mt-4 flex flex-col gap-1.5 text-sm" style={{ color: 'var(--text)' }}>
                {edu.highlights.map((hl) => (
                  <li key={hl}>• {hl}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 02 Leadership & Campus Engagement */}
      <div
        className="grid grid-cols-1 gap-6 border-t py-10 lg:grid-cols-12 lg:gap-12"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="lg:col-span-4">
          <span
            className="text-xs font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--muted)' }}
          >
            02 • Leadership &amp; Campus Engagement
          </span>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-6">
          {SITE.leadership.map((item) => (
            <article
              key={`${item.role}-${item.organization}`}
              className="rounded-2xl border p-6 sm:p-7"
              style={{ borderColor: 'var(--line)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                    {item.role} — {item.organization}
                  </h3>
                  <p
                    className="mt-1 text-xs font-medium uppercase tracking-[0.12em]"
                    style={{ color: 'var(--muted)' }}
                  >
                    {item.period}
                  </p>
                </div>
                {item.badge && (
                  <span
                    className="rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em]"
                    style={{
                      borderColor: 'var(--line-strong)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--ink)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <p className="mt-4 text-[15px] leading-[1.6]" style={{ color: 'var(--text)' }}>
                {item.summary}
              </p>

              <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.points.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* 03 Awards & Achievements */}
      <div
        className="grid grid-cols-1 gap-6 border-t py-10 lg:grid-cols-12 lg:gap-12"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="lg:col-span-4">
          <span
            className="text-xs font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--muted)' }}
          >
            03 • Awards &amp; Achievements
          </span>
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 gap-5">
          {SITE.achievements.map((ach) => (
            <div
              key={ach.title}
              className="rounded-2xl border p-6"
              style={{
                borderColor: 'var(--line)',
                backgroundColor: 'var(--accent-soft)',
              }}
            >
              <span
                className="text-[11px] font-medium uppercase tracking-[0.12em]"
                style={{ color: 'var(--accent)' }}
              >
                {ach.subtitle}
              </span>
              <h3 className="mt-1.5 text-lg font-medium" style={{ color: 'var(--ink)' }}>
                {ach.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: 'var(--text)' }}>
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 04 Workshops, Ongoing Learning & Presentations */}
      <div
        className="grid grid-cols-1 gap-6 border-t py-10 lg:grid-cols-12 lg:gap-12"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="lg:col-span-4">
          <span
            className="text-xs font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--muted)' }}
          >
            04 • Workshops, Learning &amp; Presentations
          </span>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SITE.workshops.map((wk) => (
              <div
                key={wk.title}
                className="rounded-2xl border p-6"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-medium uppercase tracking-[0.12em]"
                    style={{ color: 'var(--muted)' }}
                  >
                    {wk.meta}
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em]"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    {wk.status}
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-medium" style={{ color: 'var(--ink)' }}>
                  {wk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                  {wk.details}
                </p>
              </div>
            ))}
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{ borderColor: 'var(--line)' }}
          >
            <h3
              className="text-xs font-medium uppercase tracking-[0.14em]"
              style={{ color: 'var(--muted)' }}
            >
              Presentations &amp; Communication
            </h3>
            <ul className="mt-3.5 flex flex-col gap-2 text-[15px]" style={{ color: 'var(--text)' }}>
              {SITE.presentations.map((line) => (
                <li key={line}>• {line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
