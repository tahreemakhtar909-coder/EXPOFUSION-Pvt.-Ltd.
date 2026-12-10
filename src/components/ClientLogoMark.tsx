import React from 'react';

interface ClientLogoMarkProps {
  name: string;
}

interface ClientLogoAsset {
  src: string;
  alt: string;
  sizeClass: string;
}

const WATERMARK_BASE =
  'w-auto object-contain opacity-88 transition-all duration-300 group-hover:scale-[1.06] group-hover:opacity-100';

const WATERMARK_LIGHT_TEXT =
  'w-auto object-contain opacity-92 drop-shadow-[0_1px_2px_rgba(4,42,90,0.85)] transition-all duration-300 group-hover:scale-[1.06] group-hover:opacity-100';

const CLIENT_LOGO_ASSETS: Record<string, ClientLogoAsset> = {
  'ROBUS INDIA': {
    src: '/assets/aistudio/clients-transparent/robus-india.png',
    alt: 'Robus India logo',
    sizeClass: `max-h-[78px] max-w-[150px] ${WATERMARK_BASE}`,
  },
  'SUPERTECH MACHINERY': {
    src: '/assets/aistudio/clients-transparent/supertec.png',
    alt: 'Supertec Machines Pvt. Ltd. logo',
    sizeClass: `max-h-[58px] max-w-[178px] ${WATERMARK_LIGHT_TEXT}`,
  },
  'MENZEL ENGINEERING': {
    src: '/assets/aistudio/clients-transparent/mei.png',
    alt: 'Menzel Engineering (MEI) logo',
    sizeClass: `max-h-[62px] max-w-[148px] ${WATERMARK_BASE}`,
  },
  PHARMAFFILIATE: {
    src: '/assets/aistudio/clients-transparent/pharmaffiliates.png',
    alt: 'Pharmaffiliates logo',
    sizeClass: `max-h-[52px] max-w-[178px] ${WATERMARK_BASE}`,
  },
  CIPLA: {
    src: '/assets/aistudio/clients-transparent/cipla.png',
    alt: 'Cipla logo',
    sizeClass: `max-h-[50px] max-w-[148px] ${WATERMARK_BASE}`,
  },
  LUPIN: {
    src: '/assets/aistudio/clients-transparent/lupin.png',
    alt: 'Lupin logo',
    sizeClass: `max-h-[78px] max-w-[136px] ${WATERMARK_BASE}`,
  },
  IPCA: {
    src: '/assets/aistudio/clients-transparent/ipca.png',
    alt: 'Ipca logo',
    sizeClass: `max-h-[56px] max-w-[162px] ${WATERMARK_BASE}`,
  },
  'KESAR DRUGS PVT LTD': {
    src: '/assets/aistudio/clients-transparent/kesar-drugs.png',
    alt: 'Kesar Drugs Pvt. Ltd. logo',
    sizeClass: `max-h-[58px] max-w-[168px] ${WATERMARK_BASE}`,
  },
  MILTON: {
    src: '/assets/aistudio/clients-transparent/milton.png',
    alt: 'Milton logo',
    sizeClass: `max-h-[50px] max-w-[152px] ${WATERMARK_BASE}`,
  },
  SUPREME: {
    src: '/assets/aistudio/clients-transparent/supreme.png',
    alt: 'Supreme logo',
    sizeClass: `max-h-[54px] max-w-[168px] ${WATERMARK_BASE}`,
  },
  'ULTRATECH CEMENT': {
    src: '/assets/aistudio/clients-transparent/ultratech.png',
    alt: 'UltraTech Cement logo',
    sizeClass: `max-h-[60px] max-w-[154px] ${WATERMARK_BASE}`,
  },
  'BKT TYRE': {
    src: '/assets/aistudio/clients-transparent/bkt.png',
    alt: 'BKT Tyre logo',
    sizeClass: `max-h-[62px] max-w-[164px] ${WATERMARK_BASE}`,
  },
  'JK TYRE': {
    src: '/assets/aistudio/clients-transparent/jk-tyre.png',
    alt: 'JK Tyre logo',
    sizeClass: `max-h-[68px] max-w-[166px] ${WATERMARK_BASE}`,
  },
  HAIER: {
    src: '/assets/aistudio/clients-transparent/haier.png',
    alt: 'Haier logo',
    sizeClass: `max-h-[48px] max-w-[146px] ${WATERMARK_BASE}`,
  },
  LLOYD: {
    src: '/assets/aistudio/clients-transparent/lloyd.png',
    alt: 'Lloyd logo',
    sizeClass: `max-h-[72px] max-w-[140px] ${WATERMARK_BASE}`,
  },
  EPSON: {
    src: '/assets/aistudio/clients-transparent/epson.png',
    alt: 'Epson logo',
    sizeClass: `max-h-[42px] max-w-[152px] ${WATERMARK_BASE}`,
  },
  'ZEE BHARAT': {
    src: '/assets/aistudio/clients-transparent/zee-bharat.png',
    alt: 'Zee Bharat Med logo',
    sizeClass: `max-h-[78px] max-w-[156px] ${WATERMARK_BASE}`,
  },
  'BINACO TEXTILE': {
    src: '/assets/aistudio/clients-transparent/bianco.png',
    alt: 'Bianco logo',
    sizeClass: `max-h-[52px] max-w-[160px] ${WATERMARK_BASE}`,
  },
  'OPERA CLOTHING': {
    src: '/assets/aistudio/clients-transparent/opera-clothing.png',
    alt: 'Opera Clothing (P) Ltd. logo',
    sizeClass: `max-h-[58px] max-w-[174px] ${WATERMARK_LIGHT_TEXT}`,
  },
  RAIVENS: {
    src: '/assets/aistudio/clients-transparent/raivens.png',
    alt: 'Raivens logo',
    sizeClass: `max-h-[62px] max-w-[168px] ${WATERMARK_BASE}`,
  },
};

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({ name }) => {
  const logo = CLIENT_LOGO_ASSETS[name];

  if (!logo) {
    return (
      <span className="font-display text-sm font-semibold tracking-wider text-[#042A5A]/80">
        {name}
      </span>
    );
  }

  return (
    <img
      src={logo.src}
      alt={logo.alt}
      loading="lazy"
      decoding="async"
      className={logo.sizeClass}
    />
  );
};
