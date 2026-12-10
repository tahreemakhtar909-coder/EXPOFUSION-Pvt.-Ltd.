import React from 'react';

interface BrandLogoProps {
  variant?: 'compact' | 'full';
  onCream?: boolean;
  neonWordmark?: boolean;
}

const LOGO_FULL_TRANSPARENT_SRC = '/assets/aistudio/expofusion-full-transparent.png';
const LOGO_MARK_TRANSPARENT_SRC = '/assets/aistudio/expofusion-mark-transparent.png';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'compact',
  onCream = false,
  neonWordmark = false,
}) => {
  if (variant === 'full') {
    return (
      <div className="inline-flex items-center rounded-sm bg-[#F5EFE4] px-4 py-3 shadow-sm">
        <img
          src={LOGO_FULL_TRANSPARENT_SRC}
          alt="EXPOFUSION — Exhibition | Events | Branding | Conferences"
          className="pointer-events-none h-[108px] w-auto select-none object-contain"
        />
      </div>
    );
  }

  const wordmarkEffectClass = neonWordmark
    ? onCream
      ? '[text-shadow:0_0_8px_rgba(250,246,238,0.95),0_0_16px_rgba(223,201,164,0.55)]'
      : '[paint-order:stroke_fill] [-webkit-text-stroke:0.75px_rgba(250,246,238,0.9)] [text-shadow:0_0_2px_#FAF6EE,0_0_6px_#FAF6EE,0_0_14px_#F5EFE4,0_0_24px_rgba(245,239,228,0.85),0_0_38px_rgba(223,201,164,0.65)]'
    : onCream
      ? ''
      : 'drop-shadow-[0_0_1.5px_rgba(250,246,238,0.95)] drop-shadow-[0_0_10px_rgba(245,239,228,0.5)]';

  return (
    <div className="flex items-center gap-3.5 bg-transparent">
      <img
        src={LOGO_MARK_TRANSPARENT_SRC}
        alt="EXPOFUSION logo"
        className={`pointer-events-none h-[46px] w-auto shrink-0 select-none transition-all duration-300 sm:h-[52px] ${
          onCream
            ? ''
            : 'drop-shadow-[0_0_1.5px_rgba(250,246,238,0.95)] drop-shadow-[0_0_8px_rgba(245,239,228,0.45)]'
        }`}
      />
      <span
        className={`font-display text-[19px] font-bold uppercase tracking-[0.18em] text-[#042A5A] whitespace-nowrap transition-all duration-300 sm:text-[20px] ${wordmarkEffectClass}`}
      >
        EXPO<span className="text-[#0268DA]">FUSION</span>
      </span>
    </div>
  );
};
