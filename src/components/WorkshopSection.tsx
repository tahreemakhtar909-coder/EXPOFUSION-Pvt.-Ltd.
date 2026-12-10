import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  WORKSHOP_CATEGORIES,
  WORKSHOP_PHOTOS,
  WorkshopCategory,
} from '../data/expoFusionData';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';

export const WorkshopSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | WorkshopCategory>('All');
  const [showAllInDefault, setShowAllInDefault] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') {
      return showAllInDefault
        ? WORKSHOP_PHOTOS
        : WORKSHOP_PHOTOS.filter((photo) => photo.featured);
    }
    return WORKSHOP_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, showAllInDefault]);

  const lightboxCollection = useMemo(() => {
    if (activeCategory === 'All') {
      return WORKSHOP_PHOTOS;
    }
    return WORKSHOP_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto =
    lightboxIndex !== null && lightboxCollection[lightboxIndex]
      ? lightboxCollection[lightboxIndex]
      : null;

  const openLightbox = useCallback(
    (photoId: string) => {
      const idx = lightboxCollection.findIndex((p) => p.id === photoId);
      if (idx >= 0) {
        setLightboxIndex(idx);
      }
    },
    [lightboxCollection]
  );

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + lightboxCollection.length) % lightboxCollection.length;
      });
    },
    [lightboxCollection.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const isEditorialBento = activeCategory === 'All' && !showAllInDefault;

  return (
    <section id="workshop" className="scroll-mt-20 bg-[#F5EFE4] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        {/* Top Editorial Header Split */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              kickerTop="In-House Workshop"
              kickerGold="42,000 Sq Ft Floor"
              title="Inside Our Fabrication Facility"
              theme="cream"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#2C476B]">
              Every stall starts as real timber, welded steel, and full-scale dry mock-ups on our
              own workshop floor — inspected frame-by-frame before a single panel leaves for the
              exhibition hall.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#3B5578]">
              <span>Pre-Dispatch Mock-Ups</span>
              <span aria-hidden="true" className="text-[#042A5A]/30">
                ·
              </span>
              <span>Custom Joinery</span>
              <span aria-hidden="true" className="text-[#042A5A]/30">
                ·
              </span>
              <span>Steel Welding</span>
              <span aria-hidden="true" className="text-[#042A5A]/30">
                ·
              </span>
              <span>Modular Inventory</span>
            </div>
          </div>
        </div>

        {/* Minimal Editorial Underline Filter Bar */}
        <div className="mt-12 flex flex-col gap-4 border-b border-[#042A5A]/18 sm:flex-row sm:items-end sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter workshop photography by fabrication stage"
            className="flex flex-wrap items-center gap-x-7 gap-y-2"
          >
            {WORKSHOP_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? WORKSHOP_PHOTOS.length
                  : WORKSHOP_PHOTOS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-3.5 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0268DA] ${
                    active ? 'text-[#042A5A]' : 'text-[#3B5578] hover:text-[#042A5A]'
                  }`}
                >
                  {category === 'All' ? 'All Views' : category}{' '}
                  <span
                    className={`ml-1 text-[12px] tabular-nums ${
                      active ? 'text-[#0268DA]' : 'text-[#3B5578]/75'
                    }`}
                  >
                    {count}
                  </span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[#042A5A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="pb-3.5 text-[13px] text-[#3B5578] tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredPhotos.length} of {WORKSHOP_PHOTOS.length} shop-floor captures
          </p>
        </div>

        {/* Workshop Photography Grid */}
        {isEditorialBento ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {filteredPhotos.map((photo, idx) => {
              const isLead = idx === 0;
              const isTallAccent = idx === 1;
              const isTabletWide = idx === 5;
              const spanClass = isLead
                ? 'md:col-span-2 lg:col-span-8 aspect-[16/10]'
                : isTallAccent
                ? 'lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-full'
                : isTabletWide
                ? 'md:col-span-2 lg:col-span-4 aspect-[16/10] lg:aspect-[4/3]'
                : 'lg:col-span-4 aspect-[4/3]';

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openLightbox(photo.id)}
                  className={`group relative overflow-hidden bg-[#021734] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0268DA] ${spanClass}`}
                >
                  <MediaImage
                    src={photo.src}
                    alt={`${photo.title} — ${photo.category} at EXPOFUSION fabrication workshop`}
                    fallbackTitle={photo.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021734]/90 via-[#021734]/20 to-transparent" />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EFE4]/40 bg-[#021734]/80 text-[#FAF6EE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[12px] font-medium text-[#DFC9A4]">{photo.category}</p>
                    <h3
                      className={`mt-1 font-display font-medium leading-snug text-[#FAF6EE] ${
                        isLead ? 'text-xl sm:text-2xl' : 'text-[16px]'
                      }`}
                    >
                      {photo.title}
                    </h3>
                    {isLead && (
                      <p className="mt-2 hidden max-w-2xl text-[13.5px] leading-relaxed text-[#E6DBC8] sm:block">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(photo.id)}
                className="group relative aspect-[4/3] overflow-hidden bg-[#021734] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0268DA]"
              >
                <MediaImage
                  src={photo.src}
                  alt={`${photo.title} — ${photo.category} at EXPOFUSION fabrication workshop`}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021734]/90 via-[#021734]/20 to-transparent" />

                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F5EFE4]/40 bg-[#021734]/80 text-[#FAF6EE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[11.5px] font-medium text-[#DFC9A4]">{photo.category}</p>
                  <h3 className="mt-0.5 font-display text-[14.5px] font-medium leading-snug text-[#FAF6EE]">
                    {photo.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Expand / Collapse Control for All Views */}
        {activeCategory === 'All' && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInDefault((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full border border-[#042A5A]/30 bg-transparent px-7 py-3 text-[13.5px] font-medium text-[#042A5A] transition-colors duration-200 hover:border-[#042A5A] hover:bg-[#042A5A] hover:text-[#FAF6EE] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0268DA]"
            >
              {showAllInDefault
                ? 'Show Featured Workshop Views'
                : `View All ${WORKSHOP_PHOTOS.length} Workshop Photos`}
            </button>
          </div>
        )}
      </div>

      {/* Full-Resolution Workshop Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workshop-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#021229]/92 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[#F5EFE4]/20 bg-[#042A5A] text-[#FAF6EE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F5EFE4]/18 px-5 py-3.5">
              <div className="flex items-center gap-3 text-[13px] text-[#E6DBC8]">
                <span className="font-medium text-[#DFC9A4]">{activePhoto.category}</span>
                <span aria-hidden="true" className="text-[#F5EFE4]/35">
                  ·
                </span>
                <span className="tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(lightboxCollection.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close workshop photo viewer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EFE4]/35 text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center bg-[#021229] p-2 sm:p-4">
              <MediaImage
                src={activePhoto.src}
                alt={`${activePhoto.title} — ${activePhoto.category} at EXPOFUSION fabrication workshop`}
                fallbackTitle={activePhoto.title}
                className="max-h-[64vh] w-full object-contain"
              />

              {lightboxCollection.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous workshop photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5EFE4]/35 bg-[#042A5A]/85 text-[#FAF6EE] backdrop-blur-xs transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next workshop photo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5EFE4]/35 bg-[#042A5A]/85 text-[#FAF6EE] backdrop-blur-xs transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="border-t border-[#F5EFE4]/18 px-6 py-5">
              <h3
                id="workshop-lightbox-title"
                className="font-display text-lg sm:text-xl font-medium text-[#FAF6EE]"
              >
                {activePhoto.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#E6DBC8]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
