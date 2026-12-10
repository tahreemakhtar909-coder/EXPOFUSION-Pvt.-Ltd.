import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_BRANDS } from '../data/expoFusionData';
import { ClientLogoMark } from './ClientLogoMark';
import { SectionHeading } from './SectionHeading';

export const ClientsSection: React.FC = () => {
  return (
    <section id="clients" className="scroll-mt-20 bg-[#F5EFE4] py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1380px] px-4 md:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kickerTop="Clientele"
            kickerGold="Long-Term Partnerships"
            title="Trusted by Industry-Leading Brands"
            theme="cream"
          />

          <a
            href="#portfolio"
            className="group inline-flex items-center gap-1.5 self-start text-[14px] font-medium text-[#042A5A] transition-colors hover:text-[#0268DA] sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>View client builds</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#0268DA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Borderless Full-Color Transparent Watermark Logo Wall */}
        <div className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10 lg:gap-y-10">
          {CLIENT_BRANDS.map((client) => (
            <div
              key={client.name}
              title={client.name}
              className="group flex h-[80px] items-center justify-center sm:h-[92px]"
            >
              <ClientLogoMark name={client.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
