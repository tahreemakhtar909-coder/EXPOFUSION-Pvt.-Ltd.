import React from 'react';
import { TESTIMONIALS } from '../data/expoFusionData';
import { SectionHeading } from './SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-[#F5EFE4] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              kickerTop="Client Trust"
              kickerGold="Brand Partners"
              title="Brands That Book Us City After City"
              theme="cream"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#2C476B]">
              Eight of our ten largest clients return across multiple domestic and international
              exhibition calendars within twelve months.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-y-12 border-t border-[#042A5A]/18 pt-10 md:grid-cols-3 md:divide-x md:divide-[#042A5A]/18">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.name}
              className={`flex flex-col justify-between ${
                idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
              }`}
            >
              <blockquote className="text-[15.5px] leading-[1.8] text-[#042A5A]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-8 border-t border-[#042A5A]/14 pt-5">
                <p className="font-display text-[15.5px] font-medium text-[#042A5A]">
                  {item.name}
                </p>
                <p className="mt-1 text-[13.5px] text-[#2C476B]">
                  {item.role} · {item.company}
                </p>
                <p className="mt-1 text-[12.5px] font-medium text-[#0268DA]">{item.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
