import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { BRAND, WALKTHROUGHS, WalkthroughItem } from '../data/expoFusionData';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';

export const GallerySection: React.FC = () => {
  const [activeReel, setActiveReel] = useState<WalkthroughItem | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveReel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReel]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-[#F5EFE4]/15 bg-[#021734] py-24 text-[#FAF6EE] lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kickerTop="Spatial Storytelling"
            kickerGold="Video Walkthroughs"
            title="Immersive Exhibition Walkthroughs"
            theme="dark"
          />

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 self-start rounded-full border border-[#F5EFE4]/35 px-5 py-2.5 text-[13.5px] font-medium text-[#FAF6EE] transition-colors duration-200 hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>Follow {BRAND.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Clean 3-Column Logo Navy Walkthrough Reel Grid */}
        <div className="mt-14 flex flex-wrap justify-center gap-8">
          {WALKTHROUGHS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveReel(item)}
              className="group flex w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFC9A4] md:w-[calc(50%-16px)] lg:w-[calc(33.333333%-22px)]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#042A5A]">
                {item.video ? (
                  <video
                    src={`${item.video}#t=1.2`}
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <MediaImage
                    src={item.image}
                    alt={`${item.title} — ${item.event} exhibition walkthrough in ${item.location} by EXPOFUSION`}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#021734]/80 via-[#021734]/15 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F5EFE4]/45 bg-[#031C3E]/70 text-[#FAF6EE] backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[#F5EFE4] group-hover:bg-[#F5EFE4] group-hover:text-[#042A5A]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between border-b border-[#F5EFE4]/18 py-5 transition-colors duration-200 group-hover:border-[#DFC9A4]">
                <div>
                  <p className="text-[12.5px] text-[#DFC9A4]">
                    {item.event} · {item.location}
                  </p>
                  <h3 className="mt-1.5 font-display text-[17.5px] font-medium leading-snug text-[#FAF6EE]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-[13px] text-[#E6DBC8]/80">{item.specs}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Walkthrough Playback Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#021229]/90 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#F5EFE4]/20 bg-[#031C3E] text-[#FAF6EE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close walkthrough modal"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EFE4]/35 bg-[#031C3E]/85 text-[#FAF6EE] backdrop-blur-xs transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex w-full items-center justify-center bg-[#021229]">
              {activeReel.video ? (
                <video
                  key={activeReel.id}
                  src={activeReel.video}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  ref={(el) => {
                    if (el) {
                      el.defaultMuted = true;
                      el.muted = true;
                      el.volume = 0;
                    }
                  }}
                  onVolumeChange={(e) => {
                    if (!e.currentTarget.muted || e.currentTarget.volume > 0) {
                      e.currentTarget.muted = true;
                      e.currentTarget.volume = 0;
                    }
                  }}
                  className="max-h-[62vh] w-full bg-[#021229] object-contain"
                />
              ) : (
                <MediaImage
                  src={activeReel.image}
                  alt={`${activeReel.title} — ${activeReel.event} exhibition walkthrough in ${activeReel.location} by EXPOFUSION`}
                  className="aspect-video w-full object-cover"
                />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[13px] font-medium text-[#DFC9A4]">
                {activeReel.event} · {activeReel.location}
              </p>
              <h3
                id="walkthrough-modal-title"
                className="mt-2 font-display text-2xl font-medium text-[#FAF6EE]"
              >
                {activeReel.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#E6DBC8]">
                {activeReel.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#F5EFE4]/15 pt-5 text-[13px] text-[#E6DBC8]/85">
                <span className="font-medium text-[#FAF6EE]">Scope:</span>
                {activeReel.deliverables.map((d, idx) => (
                  <React.Fragment key={d}>
                    <span>{d}</span>
                    {idx < activeReel.deliverables.length - 1 && (
                      <span aria-hidden="true" className="text-[#F5EFE4]/30">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
