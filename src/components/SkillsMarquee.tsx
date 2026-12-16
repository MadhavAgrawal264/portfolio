import { SITE } from '../data/site';

export function SkillsMarquee() {
  const renderItems = (prefix: string) =>
    SITE.skills.map((skill, idx) => (
      <span key={`${prefix}-${skill}-${idx}`} className="inline-flex items-center">
        <span
          className="px-6 sm:px-9 font-normal uppercase tracking-[-0.015em] whitespace-nowrap"
          style={{ fontSize: 'var(--t-xl)', color: 'var(--ink)' }}
        >
          {skill}
        </span>
        <span
          aria-hidden="true"
          className="text-xl sm:text-2xl select-none"
          style={{ color: 'var(--muted)' }}
        >
          •
        </span>
      </span>
    ));

  return (
    <section
      aria-label="Capabilities and technical focus"
      className="marquee-band relative w-full overflow-hidden border-y"
      style={{
        borderColor: 'var(--line)',
        paddingBlock: 'clamp(18px, 2.6vw, 30px)',
      }}
    >
      <div className="marquee-track">
        <div className="flex items-center">{renderItems('a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderItems('b')}
        </div>
      </div>
    </section>
  );
}
