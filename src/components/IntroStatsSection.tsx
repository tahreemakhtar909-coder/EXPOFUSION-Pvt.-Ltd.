import React, { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/expoFusionData';
import { SectionHeading } from './SectionHeading';

function AnimatedCounter({
  value,
  suffix,
  decimals = 0,
  started,
}: {
  value: number;
  suffix: string;
  decimals?: number;
  started: boolean;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!started || prefersReduced) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span className="tabular-nums">
      {formatted}
      <span className="text-[#0268DA]">{suffix}</span>
    </span>
  );
}

export const IntroStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#F5EFE4] py-20 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1380px] items-start gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Statement */}
        <div className="lg:col-span-6">
          <SectionHeading
            kickerTop="Exhibition Architecture"
            kickerGold="Turnkey Production"
            title="Exhibition Stall Designers & Event Producers"
            theme="cream"
          />

          <p className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-[#2C476B]">
            Partner with an integrated exhibition and corporate event studio that pairs spatial
            creativity with 42,000 sq ft of in-house workshop fabrication. Every booth, conference
            stage, and commercial interior is engineered for punctual handover across India and
            global trade hubs.
          </p>
        </div>

        {/* Right Column: Hairline Architectural Metrics */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-12 border-t border-[#042A5A]/18 pt-10 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-2 lg:pl-14">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[clamp(2.25rem,3.8vw,3.4rem)] font-light leading-none tracking-[-0.03em] text-[#042A5A]">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  started={started}
                />
              </p>
              <p className="mt-3 text-[14px] leading-snug text-[#3B5578]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
