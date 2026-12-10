import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { SITE_CONFIG } from '../data/site';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { LeafDoodle, LotusDoodle } from '../components/ParkMark';

function AnimatedFactCounter({
  target,
  decimals = 0,
}: {
  target: number;
  decimals?: number;
}) {
  const { prefersReducedMotion } = useMotionPreferences();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setVal(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setVal(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
    </span>
  );
}

export function ParkIntroSection() {
  return (
    <Section
      id="park"
      surface="sage"
      eyebrow={SITE_CONFIG.parkIntro.eyebrow}
      title={SITE_CONFIG.parkIntro.title}
      subtitle={SITE_CONFIG.parkIntro.lead}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-5">
          {SITE_CONFIG.parkIntro.paragraphs.map((p, idx) => (
            <p key={idx} className="text-[17px] leading-relaxed text-[#4A3F35]">
              {p}
            </p>
          ))}

          {/* Verified factual counters only */}
          <div className="pt-4 grid grid-cols-2 gap-4 border-t border-[#12372A]/12">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-medium text-[#12372A]">
                <AnimatedFactCounter target={SITE_CONFIG.rating.score} decimals={1} />
              </p>
              <p className="text-sm text-[#4A3F35]/80 mt-1">
                {SITE_CONFIG.rating.scoreLabel}
              </p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-medium text-[#12372A]">
                <AnimatedFactCounter target={SITE_CONFIG.rating.reviewCount} />
              </p>
              <p className="text-sm text-[#4A3F35]/80 mt-1">
                {SITE_CONFIG.rating.countLabel} on Google
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SITE_CONFIG.parkIntro.themes.map((theme, idx) => (
            <Card key={theme.title} variant="cream" className="p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#6B8F5E] mb-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase tabular-nums">
                  0{idx + 1}
                </span>
                {idx % 2 === 0 ? (
                  <LeafDoodle className="w-6 h-6" />
                ) : (
                  <LotusDoodle className="w-6 h-6" />
                )}
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-[#12372A] leading-snug">
                  {theme.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4A3F35]/90">
                  {theme.detail}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
