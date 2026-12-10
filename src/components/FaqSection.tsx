import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BRAND, FAQS } from '../data/expoFusionData';
import { SectionHeading } from './SectionHeading';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-[#042A5A] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1040px] px-6 md:px-10">
        <SectionHeading
          kickerTop="FAQs"
          kickerGold="Common Questions"
          title="Exhibition Design, Fabrication & Logistics Answers"
          theme="dark"
        />

        <div className="mt-12 divide-y divide-[#F5EFE4]/18 border-y border-[#F5EFE4]/18">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors cursor-pointer"
                  >
                    <span className="font-display text-[16.5px] sm:text-[18px] font-medium text-[#FAF6EE] transition-colors group-hover:text-[#DFC9A4]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[#F5EFE4] text-[#042A5A]'
                          : 'bg-[#031C3E] text-[#DFC9A4] group-hover:bg-[#F5EFE4] group-hover:text-[#042A5A]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  className={
                    isOpen ? 'pb-6 pr-12 text-[15px] leading-[1.75] text-[#E6DBC8]' : 'hidden'
                  }
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-9 text-[14.5px] text-[#E6DBC8]">
          Have specific organiser rules or international rigging questions? Write directly to{' '}
          <a
            href={`mailto:${BRAND.email}`}
            className="font-medium text-[#DFC9A4] underline decoration-[#DFC9A4]/45 underline-offset-4 transition-colors hover:text-[#FAF6EE] hover:decoration-[#FAF6EE]"
          >
            {BRAND.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
};
