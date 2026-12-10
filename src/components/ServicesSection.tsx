import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/expoFusionData';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';

interface ServicesSectionProps {
  onSelectService: (serviceOption: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#F5EFE4] py-24 text-[#042A5A] lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              kickerTop="Capabilities"
              kickerGold="360° Execution"
              title="Comprehensive Exhibition & Brand Solutions"
              theme="cream"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#2C476B]">
              From initial 3D spatial concept and in-house workshop fabrication to live event
              production, booth staffing, and commercial interiors — managed by one accountable
              studio.
            </p>
          </div>
        </div>

        {/* Clean Image-Led Editorial Grid on Warm Cream Canvas */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border-t border-[#042A5A]/18 pt-7"
            >
              <div>
                <div className="mb-4 flex items-center justify-between text-[12.5px] text-[#3B5578]">
                  <span className="font-display font-medium text-[#0268DA] tabular-nums">
                    {service.num}
                  </span>
                  <span>{service.shortTitle}</span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE4D3]">
                  <MediaImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.shortTitle}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <h3 className="mt-6 font-display text-[20px] font-medium leading-snug text-[#042A5A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#2C476B]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-[#042A5A]/14 pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#1E3B61]"
                    >
                      <span aria-hidden="true" className="text-[#0268DA]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.selectOption)}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#042A5A] transition-colors hover:text-[#0268DA] cursor-pointer"
                >
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#0268DA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
