import React from 'react';

interface SectionHeadingProps {
  kickerTop: string;
  kickerGold: string;
  title: string;
  theme?: 'cream' | 'dark' | 'light' | 'cobalt' | 'sky';
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kickerTop,
  kickerGold,
  title,
  theme = 'cream',
  align = 'left',
}) => {
  const isCream = theme === 'cream' || theme === 'light' || theme === 'sky';

  const formatLabel = (raw: string) =>
    raw
      .toLowerCase()
      .replace(/(^|\s)\S/g, (ch) => ch.toUpperCase())
      .replace(/\bExpofusion\b/g, 'EXPOFUSION')
      .replace(/\bFaqs\b/g, 'FAQs')
      .replace(/\bSq Ft\b/g, 'Sq Ft');

  const eyebrow = kickerTop
    ? `${formatLabel(kickerTop)}${kickerGold ? ` — ${formatLabel(kickerGold)}` : ''}`
    : formatLabel(kickerGold);

  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}>
      <p
        className={`text-[12.5px] font-medium tracking-[0.06em] ${
          isCream ? 'text-[#0268DA]' : 'text-[#DFC9A4]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-[clamp(1.85rem,3.1vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em] text-balance ${
          isCream ? 'text-[#042A5A]' : 'text-[#FAF6EE]'
        }`}
      >
        {title}
      </h2>
    </div>
  );
};
