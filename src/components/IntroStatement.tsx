import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE } from '../data/site';
import { usePreferences } from '../context/PreferencesContext';

gsap.registerPlugin(ScrollTrigger);

export function IntroStatement() {
  const { motionEnabled } = usePreferences();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const words = SITE.introStatement.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!motionEnabled) {
      wordsRef.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(1)';
      return;
    }

    const ctx = gsap.context(() => {
      const els = wordsRef.current.filter(Boolean) as HTMLSpanElement[];
      gsap.set(els, { opacity: 0.14 });
      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
        },
      });

      tl.to(els, {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        duration: 1,
      });

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          {
            scaleX: 1,
            ease: 'none',
            duration: els.length * 0.08 + 1,
          },
          0
        );
      }
    }, section);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Introduction"
      className={motionEnabled ? 'relative h-[185vh]' : 'relative py-[var(--sec)]'}
    >
      <div
        className={
          motionEnabled
            ? 'sticky top-0 flex h-[100svh] items-center justify-center px-[var(--gut)]'
            : 'container-editorial'
        }
      >
        <div className="mx-auto flex w-full max-w-[1020px] flex-col items-center gap-8 text-center">
          <p
            className="font-normal uppercase leading-[1.22] tracking-[0.01em]"
            style={{
              fontSize: 'var(--t-statement)',
              color: 'var(--ink)',
            }}
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                className="inline-block mr-[0.28em] transition-opacity duration-200"
                style={{ opacity: motionEnabled ? 0.14 : 1 }}
              >
                {word}
              </span>
            ))}
          </p>

          {/* Thin horizontal progress rule */}
          <div
            aria-hidden="true"
            className="h-[1px] w-40 overflow-hidden"
            style={{ backgroundColor: 'var(--line)' }}
          >
            <div
              ref={progressRef}
              className="h-full w-full"
              style={{
                backgroundColor: 'var(--ink)',
                transform: motionEnabled ? 'scaleX(0)' : 'scaleX(1)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
