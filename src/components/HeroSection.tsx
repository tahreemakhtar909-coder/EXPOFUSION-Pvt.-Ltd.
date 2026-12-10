import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_SLIDES } from '../data/expoFusionData';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  onDiscussClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDiscussClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#031C3E]"
    >
      {/* Full-Bleed Exhibition Photography */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <MediaImage
                src={slide.src}
                alt={slide.alt}
                priority={idx === 0 || idx === (activeIndex + 1) % HERO_SLIDES.length}
                className={`h-full w-full object-cover object-center ${
                  isActive ? 'animate-slow-zoom' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Brand Navy Vignette Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#031C3E]/95 via-[#031C3E]/50 to-[#031C3E]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031C3E]/82 via-[#042A5A]/30 to-transparent" />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pt-32 pb-12 sm:pb-16 md:px-10">
        <div className="max-w-4xl">
          <h1>
            <span className="block text-[13px] font-medium tracking-[0.04em] text-[#DFC9A4]">
              EXPOFUSION · Exhibition Design · Corporate Events · Spatial Fabrication
            </span>
            <span className="mt-5 block text-balance font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#FAF6EE]">
              {BRAND.tagline}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.65] text-[#E6DBC8]">
            {BRAND.subTagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 rounded-full border border-transparent bg-[#F5EFE4] px-7 py-3.5 text-[14px] font-medium text-[#042A5A] transition-colors duration-200 hover:bg-[#0268DA] hover:text-[#FAF6EE] whitespace-nowrap shrink-0"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDiscussClick}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F5EFE4]/45 bg-[#042A5A]/55 px-7 py-3.5 text-[14px] font-medium text-[#FAF6EE] backdrop-blur-xs transition-colors duration-200 hover:border-[#F5EFE4] hover:bg-[#042A5A]/85 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </div>

        {/* Clean Architectural Bottom Metadata & Slide Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#F5EFE4]/18 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 text-[13px] text-[#E6DBC8]">
            <span className="font-display font-medium text-[#FAF6EE] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="text-[#DFC9A4]/80">
                /{String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </span>
            <span aria-hidden="true" className="h-3.5 w-px bg-[#F5EFE4]/25" />
            <span>{HERO_SLIDES[activeIndex].caption}</span>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Hero showcase slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                aria-current={idx === activeIndex}
                className={`h-[2px] transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-12 bg-[#DFC9A4]'
                    : 'w-6 bg-[#F5EFE4]/30 hover:bg-[#F5EFE4]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
