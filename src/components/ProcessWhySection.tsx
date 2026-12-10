import React from 'react';
import { DIFFERENTIATORS, EXECUTION_CITIES, PROCESS_STEPS } from '../data/expoFusionData';
import { SectionHeading } from './SectionHeading';

export const ProcessWhySection: React.FC = () => {
  return (
    <section id="process" className="scroll-mt-20 bg-[#042A5A] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        {/* Part 1: Why Choose EXPOFUSION */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              kickerTop="Methodology"
              kickerGold="Every Touchpoint"
              title="Delivering Excellence at Every Step"
              theme="dark"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#E6DBC8]">
              In-house production, vetted global fabrication partners, and a dedicated project
              manager — engineered to deliver punctual handovers and zero site friction.
            </p>
          </div>
        </div>

        {/* Hairline Architectural Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[#F5EFE4]/18 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item) => (
            <div key={item.num} className="flex flex-col">
              <span className="font-display text-[12.5px] font-medium text-[#DFC9A4] tabular-nums">
                {item.num}
              </span>
              <h3 className="mt-4 font-display text-[18px] font-medium leading-snug text-[#FAF6EE]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#E6DBC8]">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Part 2: 5-Stage End-to-End Execution Process */}
        <div className="mt-24 border-t border-[#F5EFE4]/18 pt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#DFC9A4]">
                Execution Workflow
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium tracking-[-0.025em] text-[#FAF6EE]">
                How We Take Your Brief to Show Floor
              </h3>
            </div>
            <p className="text-[14px] text-[#E6DBC8]/85">
              Single point of contact from feasibility to dismantling
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-y-10 border-t border-[#F5EFE4]/18 pt-8 md:grid-cols-5 md:gap-x-7">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="flex flex-col">
                <p className="font-display text-[28px] font-light leading-none text-[#DFC9A4] tabular-nums">
                  {step.num}
                </p>
                <h4 className="mt-5 font-display text-[16px] font-medium text-[#FAF6EE]">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#E6DBC8]">{step.text}</p>
              </div>
            ))}
          </div>

          {/* Verified Execution Hubs Strip */}
          <div className="mt-14 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-[#F5EFE4]/18 pt-6 text-[13px] text-[#E6DBC8]">
            <span className="font-medium text-[#FAF6EE]">Active Execution Hubs:</span>
            {EXECUTION_CITIES.map((city, idx) => (
              <React.Fragment key={city}>
                <span>{city}</span>
                {idx < EXECUTION_CITIES.length - 1 && (
                  <span aria-hidden="true" className="text-[#DFC9A4]/45">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
