import { SITE } from '../data/site';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical skills and ongoing learning"
      className="container-editorial border-b"
      style={{
        borderColor: 'var(--line)',
        paddingBlock: 'clamp(68px, 11vh, 128px)',
      }}
    >
      <div className="flex flex-col gap-3 pb-10 sm:pb-12">
        <span className="eyebrow">Technical Skills</span>
        <h2
          className="font-normal uppercase leading-[0.94] tracking-[-0.02em]"
          style={{ fontSize: 'var(--t-display)', color: 'var(--ink)' }}
        >
          Stack &amp; Learning
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SITE.skillCategories.map((cat) => (
          <div
            key={cat.title}
            className="flex flex-col justify-between rounded-2xl border p-6 sm:p-7"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--bg)',
            }}
          >
            <div>
              <h3
                className="text-xs font-medium uppercase tracking-[0.14em]"
                style={{ color: 'var(--muted)' }}
              >
                {cat.title}
              </h3>

              <ul className="mt-5 flex flex-col divide-y" style={{ borderColor: 'var(--line)' }}>
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span
                      className="text-[15px] font-medium"
                      style={{ color: 'var(--ink)' }}
                    >
                      {item.name}
                    </span>
                    {item.level && (
                      <span
                        className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em]"
                        style={{
                          borderColor: 'var(--line)',
                          color: 'var(--muted)',
                        }}
                      >
                        {item.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
