import React from 'react';
import { RotateCcw } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

interface FooterSectionProps {
  onReplay: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onReplay }) => (
  <footer className="relative mx-auto w-full max-w-2xl px-4 pb-16 pt-8 text-center sm:px-6 sm:pb-20">
    <OrnamentalDivider className="mx-auto mb-8 max-w-[240px]" />

    <p className="font-serif text-base italic leading-relaxed text-[#EFE6D5]/80 sm:text-lg">
      {WEDDING_DATA.dua}
    </p>
    <p className="mt-2 font-serif text-base italic text-[#E8CF8E] sm:text-lg">
      {WEDDING_DATA.ameen}
    </p>

    <div className="mt-8">
      <p className="text-[11px] font-medium tracking-[0.26em] text-[#EFE6D5]/60 uppercase">
        {WEDDING_DATA.compliments.heading}
      </p>
      <p className="mt-1 font-display text-sm font-medium tracking-[0.2em] text-[#E8CF8E] uppercase sm:text-base">
        {WEDDING_DATA.compliments.family}
      </p>
    </div>

    <div className="mt-8 flex justify-center">
      <button
        type="button"
        onClick={onReplay}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/40 bg-[#02193F]/65 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#FAF6EE]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Replay Envelope</span>
      </button>
    </div>
  </footer>
);
