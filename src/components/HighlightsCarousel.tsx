import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HIGHLIGHTS } from '../data/expoFusionData';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';

interface HighlightsCarouselProps {
  onOpenProject: (projectId: string) => void;
}

const SLIDE_OFFSET_CLASSES: Record<number, string> = {
  0: 'translate-x-0',
  1: '-translate-x-full md:-translate-x-[50%]',
  2: '-translate-x-[200%] md:-translate-x-[100%]',
  3: '-translate-x-[300%] md:-translate-x-[150%]',
  4: '-translate-x-[400%] md:-translate-x-[200%]',
  5: '-translate-x-[500%] md:-translate-x-[250%]',
  6: '-translate-x-[600%] md:-translate-x-[300%]',
};

export const HighlightsCarousel: React.FC<HighlightsCarouselProps> = ({ onOpenProject }) => {
  const total = HIGHLIGHTS.length;
  const extendedSlides = [...HIGHLIGHTS, ...HIGHLIGHTS.slice(0, 2)];

  const [trackIndex, setTrackIndex] = useState(0);
  const [isInstant, setIsInstant] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

  const nextSlide = useCallback(() => {
    setIsInstant(false);
    setTrackIndex((prev) => (prev >= total ? total : prev + 1));
  }, [total]);

  const prevSlide = useCallback(() => {
    if (trackIndex <= 0) {
      setIsInstant(true);
      setTrackIndex(total);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsInstant(false);
          setTrackIndex(total - 1);
        });
      });
      return;
    }
    setIsInstant(false);
    setTrackIndex((prev) => prev - 1);
  }, [trackIndex, total]);

  const jumpToSlide = (idx: number) => {
    setIsInstant(false);
    setTrackIndex(idx);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const snapToStart = useCallback(() => {
    setIsInstant(true);
    setTrackIndex(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsInstant(false);
      });
    });
  }, []);

  useEffect(() => {
    if (trackIndex < total) return;
    const fallbackTimer = window.setTimeout(snapToStart, 750);
    return () => window.clearTimeout(fallbackTimer);
  }, [trackIndex, total, snapToStart]);

  const handleTransitionEnd = () => {
    if (trackIndex >= total) {
      snapToStart();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    didSwipeRef.current = false;
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current || didSwipeRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      pointerStartRef.current = null;
      if (dx < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const handlePointerEnd = () => {
    pointerStartRef.current = null;
    setIsPaused(false);
  };

  const activeDotIndex = trackIndex % total;

  return (
    <section id="highlights" className="scroll-mt-20 bg-[#042A5A] py-24 lg:py-28">
      <div
        className="mx-auto w-full max-w-[1380px] px-6 md:px-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kickerTop="Featured Builds"
            kickerGold="Selected Highlights"
            title="Creative Exhibition Stall Highlights"
            theme="dark"
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous exhibition highlight"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-[#031C3E]/60 text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next exhibition highlight"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-[#031C3E]/60 text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Enlarged Horizontal Auto-Sliding & Swipeable 2-Column Carousel Track */}
        <div
          className="-mx-4 mt-12 overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex ${
              isInstant ? 'transition-none' : 'transition-transform duration-700 ease-in-out'
            } ${SLIDE_OFFSET_CLASSES[trackIndex] ?? 'translate-x-0'}`}
          >
            {extendedSlides.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-full shrink-0 px-4 md:w-1/2">
                <button
                  type="button"
                  onClick={() => {
                    if (didSwipeRef.current) {
                      didSwipeRef.current = false;
                      return;
                    }
                    onOpenProject(item.projectId);
                  }}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC9A4]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#031C3E]">
                    <MediaImage
                      src={item.image}
                      alt={`${item.client} custom exhibition stall at ${item.show}, ${item.location} built by EXPOFUSION`}
                      fallbackTitle={item.show}
                      className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-1 border-b border-[#F5EFE4]/20 py-5 transition-colors duration-200 group-hover:border-[#DFC9A4] sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-[18px] font-medium text-[#FAF6EE]">
                      {item.show}{' '}
                      <span className="font-normal text-[#DFC9A4]">· {item.location}</span>
                    </h3>
                    <p className="text-[13.5px] text-[#E6DBC8] tabular-nums">
                      {item.client} · {item.size}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {HIGHLIGHTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToSlide(idx)}
              aria-label={`Show ${item.show} highlight`}
              aria-current={idx === activeDotIndex}
              className={`h-[2px] transition-all duration-200 cursor-pointer ${
                idx === activeDotIndex
                  ? 'w-10 bg-[#DFC9A4]'
                  : 'w-4 bg-[#F5EFE4]/25 hover:bg-[#F5EFE4]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
