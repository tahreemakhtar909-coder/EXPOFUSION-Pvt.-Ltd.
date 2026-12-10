import React from 'react';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, OFFICES, SERVICES } from '../data/expoFusionData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#F5EFE4]/15 bg-[#021734] text-[#FAF6EE]">
      {/* Pre-Footer Editorial Invitation */}
      <div className="border-b border-[#F5EFE4]/15">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center md:px-10">
          <div>
            <p className="text-[13px] font-medium text-[#DFC9A4]">
              Ready when your show calendar is
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#FAF6EE]">
              Build Your Next Exhibition Space With EXPOFUSION
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5EFE4] px-6 py-3 text-[13.5px] font-medium text-[#042A5A] transition-colors hover:bg-[#0268DA] hover:text-[#FAF6EE] whitespace-nowrap shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5EFE4]/35 px-6 py-3 text-[13.5px] font-medium text-[#E6DBC8] transition-colors hover:border-[#F5EFE4] hover:bg-[#042A5A] hover:text-[#FAF6EE] whitespace-nowrap shrink-0"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>

      {/* Multi-Column Studio Footer */}
      <div className="mx-auto w-full max-w-[1380px] px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Official Logo & Primary Contact */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-block" aria-label="EXPOFUSION home">
              <BrandLogo variant="full" />
            </a>

            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#E6DBC8]">
              EXPOFUSION delivers custom exhibition stall design, 42,000 sq ft in-house workshop
              fabrication, corporate event production, event manpower, and commercial interiors
              across India and global markets.
            </p>

            <div className="mt-6 space-y-2.5 text-[14px]">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-[#E6DBC8] transition-colors hover:text-[#FAF6EE]"
              >
                <Mail className="h-4 w-4 text-[#DFC9A4]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#E6DBC8]">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC9A4]" aria-hidden="true" />
                <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                  {BRAND.phones.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="transition-colors hover:text-[#FAF6EE] whitespace-nowrap"
                    >
                      {item.display}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#E6DBC8] transition-colors hover:text-[#FAF6EE]"
              >
                <Instagram className="h-4 w-4 text-[#DFC9A4]" aria-hidden="true" />
                <span>Instagram · {BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-medium text-[#DFC9A4]">Our Services</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#E6DBC8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-[#FAF6EE]">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-medium text-[#DFC9A4]">Company</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#E6DBC8]">
              <li>
                <a href="#about" className="transition-colors hover:text-[#FAF6EE]">
                  About EXPOFUSION
                </a>
              </li>
              <li>
                <a href="#clients" className="transition-colors hover:text-[#FAF6EE]">
                  Clients
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-[#FAF6EE]">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-[#FAF6EE]">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#workshop" className="transition-colors hover:text-[#FAF6EE]">
                  Fabrication Workshop
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FAF6EE]">
                  Walkthrough Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#FAF6EE]">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FAF6EE]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Studios & Workshops */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-medium text-[#DFC9A4]">Studios &amp; Workshops</h3>
            <ul className="mt-5 space-y-3.5">
              {OFFICES.map((office) => (
                <li key={office.city}>
                  <p className="flex items-center gap-2 text-[14px] font-medium text-[#FAF6EE]">
                    <MapPin className="h-3.5 w-3.5 text-[#DFC9A4]" aria-hidden="true" />
                    <span>{office.city}</span>
                    <span className="text-[12px] font-normal text-[#E6DBC8]/75">
                      · {office.label}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#F5EFE4]/15 pt-8 text-[13px] text-[#E6DBC8]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name} ({BRAND.legalName}). All rights reserved.
          </p>
          <p>
            Enquiries:{' '}
            <a href={`mailto:${BRAND.email}`} className="text-[#FAF6EE] hover:text-[#DFC9A4]">
              {BRAND.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
