import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 bg-[#042A5A] py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1380px] items-start gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading + Subtle Read More */}
        <div className="lg:col-span-5">
          <SectionHeading
            kickerTop="About EXPOFUSION"
            kickerGold="In-House Accountability"
            title="Built From Architectural Sketch to Venue Handover"
            theme="dark"
          />

          <div className="mt-7">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border-b border-[#DFC9A4]/60 pb-1 text-[14px] font-medium text-[#DFC9A4] transition-colors hover:border-[#FAF6EE] hover:text-[#FAF6EE] cursor-pointer"
            >
              <span>{expanded ? 'Read less' : 'Read our full story'}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Editorial Story */}
        <div className="space-y-5 text-[15.5px] leading-[1.8] text-[#E6DBC8] lg:col-span-7">
          <p className="text-[17px] leading-[1.7] text-[#FAF6EE]">
            EXPOFUSION is a full-service exhibition fabrication, corporate event production, and
            commercial interior execution studio built around complete in-house accountability.
          </p>
          <p>
            With registered studios in Mumbai and Bengaluru, a 42,000 sq ft fabrication workshop
            in Delhi NCR (Noida), and an international desk in Dubai, our crews have delivered
            over 480 turnkey builds across 50+ Indian cities and global markets.
          </p>
          <p>
            Unlike fragmented agencies that subcontract carpentry, print, and AV across multiple
            vendors, our workshops run CNC routing, structural metalwork, timber joinery, spray
            finishing, and large-format printing under one roof — eliminating middleman mark-ups
            and last-minute site surprises.
          </p>

          {expanded && (
            <div className="space-y-5 border-t border-[#F5EFE4]/18 pt-5">
              <p>
                Every engagement starts by studying the organiser technical manual within 48 hours
                — mapping height allowances, rigging loads, electrical single-line diagrams, fire
                classifications, and customs schedules before concept rendering begins.
              </p>
              <p>
                Clients receive photo-real 3D walkthroughs, tactile material boards, and a fixed
                line-item bill of quantities within three working days, backed by staged workshop
                quality sign-offs and a dedicated project manager on WhatsApp throughout build
                and dismantling.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
