import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/expoFusionData';
import { BrandLogo } from './BrandLogo';

const PAGE_SECTIONS = [
  { id: 'top', navLabel: 'Home', label: 'Home', href: '#top' },
  { id: 'intro', navLabel: 'Overview', label: 'Overview & Stats', href: '#intro' },
  { id: 'highlights', navLabel: 'Highlights', label: 'Featured Highlights', href: '#highlights' },
  { id: 'gallery', navLabel: 'Gallery', label: 'Video Walkthroughs', href: '#gallery' },
  { id: 'clients', navLabel: 'Clients', label: 'Trusted Brands', href: '#clients' },
  { id: 'about', navLabel: 'About', label: 'About EXPOFUSION', href: '#about' },
  { id: 'services', navLabel: 'Services', label: 'Services & Solutions', href: '#services' },
  { id: 'process', navLabel: 'Process', label: 'Process & Methodology', href: '#process' },
  { id: 'workshop', navLabel: 'Workshop', label: 'Fabrication Workshop', href: '#workshop' },
  { id: 'portfolio', navLabel: 'Portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'testimonials', navLabel: 'Reviews', label: 'Client Testimonials', href: '#testimonials' },
  { id: 'faq', navLabel: 'FAQs', label: 'FAQs', href: '#faq' },
  { id: 'contact', navLabel: 'Contact', label: 'Contact Us', href: '#contact' },
];

interface NavbarProps {
  onEnquireClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const [scrollTier, setScrollTier] = useState<0 | 1 | 2 | 3>(0);
  const [activeSectionId, setActiveSectionId] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      if (y <= 16) {
        setScrollTier(0);
      } else if (y <= 90) {
        setScrollTier(1);
      } else if (y <= 220) {
        setScrollTier(2);
      } else {
        setScrollTier(3);
      }

      const sectionProbeY = 120;
      let currentId = PAGE_SECTIONS[0].id;
      for (const sec of PAGE_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= sectionProbeY) {
          currentId = sec.id;
        }
      }
      setActiveSectionId(currentId);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const isFrosted = scrollTier > 0;

  const backdropSurfaceClass =
    scrollTier === 0
      ? 'bg-transparent border-b border-transparent'
      : scrollTier === 1
        ? 'bg-[#F5EFE4]/70 backdrop-blur-xs border-b border-[#042A5A]/12'
        : scrollTier === 2
          ? 'bg-[#F5EFE4]/84 backdrop-blur-sm border-b border-[#042A5A]/14'
          : 'bg-[#F5EFE4]/94 backdrop-blur-md border-b border-[#042A5A]/16';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 block transition-all duration-300 ease-out ${backdropSurfaceClass}`}
      />
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        {/* Zone 1: Official EXPOFUSION Logo */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0268DA]"
          aria-label="EXPOFUSION home"
        >
          <BrandLogo variant="compact" onCream={isFrosted} neonWordmark />
        </a>

        {/* Zone 2: Complete Ordered Page Navigation Links */}
        <nav
          className="hidden min-w-0 flex-1 items-center justify-start gap-3 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex xl:justify-center xl:gap-4 2xl:gap-5"
          aria-label="Primary Navigation"
        >
          {PAGE_SECTIONS.map((section) => {
            const isActive = activeSectionId === section.id;
            return (
              <a
                key={section.id}
                href={section.href}
                title={section.label}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1.5 text-[12px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0268DA] xl:text-[12.5px] ${
                  isFrosted
                    ? isActive
                      ? 'text-[#0268DA]'
                      : 'text-[#042A5A] hover:text-[#0268DA]'
                    : isActive
                      ? 'text-[#DFC9A4] drop-shadow-[0_1px_2px_rgba(2,23,52,0.75)]'
                      : 'text-[#FAF6EE] drop-shadow-[0_1px_2px_rgba(2,23,52,0.75)] hover:text-[#DFC9A4]'
                }`}
              >
                {section.navLabel}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  } ${isFrosted ? 'bg-[#0268DA]' : 'bg-[#DFC9A4]'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0268DA] xl:px-5 xl:text-[13px] ${
              isFrosted
                ? 'bg-[#042A5A] text-[#FAF6EE] hover:bg-[#0268DA]'
                : 'bg-[#F5EFE4] text-[#042A5A] hover:bg-[#0268DA] hover:text-[#FAF6EE]'
            }`}
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer ${
              isFrosted
                ? 'border-[#042A5A]/25 bg-[#042A5A]/8 text-[#042A5A] hover:border-[#042A5A] hover:bg-[#042A5A] hover:text-[#FAF6EE]'
                : 'border-[#F5EFE4]/45 bg-[#031C3E]/55 text-[#FAF6EE] hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Menu — All Page Sections in Exact Order */}
      {mobileOpen && (
        <div className="fixed top-[84px] right-4 z-50 w-[min(290px,calc(100vw-2rem))] max-h-[calc(100dvh-100px)] overflow-y-auto rounded-xl border border-[#F5EFE4]/20 bg-[#031C3E]/96 px-5 py-4 shadow-2xl backdrop-blur-md lg:hidden">
          <nav
            className="flex flex-col divide-y divide-[#F5EFE4]/12"
            aria-label="Page Sections Navigation"
          >
            {PAGE_SECTIONS.map((section, index) => {
              const isActive = activeSectionId === section.id;
              return (
                <a
                  key={section.id}
                  href={section.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between gap-3 py-2.5 font-display text-[14px] font-medium tracking-tight transition-colors ${
                    isActive ? 'text-[#DFC9A4]' : 'text-[#FAF6EE]/90 hover:text-[#DFC9A4]'
                  }`}
                >
                  <span className="truncate">{section.label}</span>
                  <span
                    className={`shrink-0 text-[11px] font-normal tabular-nums ${
                      isActive ? 'text-[#DFC9A4]' : 'text-[#DFC9A4]/60'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F5EFE4] px-4 py-2.5 text-[13px] font-medium text-[#042A5A] transition-colors hover:bg-[#0268DA] hover:text-[#FAF6EE] cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="mt-3.5 space-y-1.5 border-t border-[#F5EFE4]/12 pt-3 text-xs text-[#E6DBC8]">
            <a href={BRAND.phoneHref} className="block transition-colors hover:text-[#FAF6EE]">
              {BRAND.phone}
            </a>
            <a href={`mailto:${BRAND.email}`} className="block transition-colors hover:text-[#FAF6EE]">
              {BRAND.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
