import React from 'react';
import { RotateCcw } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

interface FooterSectionProps {
  onReplay: () => void;
}

/**
 * Calm closing signature — presents the family compliments once without
 * repeating the Dua/Ameen wording already printed on the original card.
 */
export const FooterSection: React.FC<FooterSectionProps> = ({ onReplay }) => (
  <footer className="relative mx-auto w-full max-w-xl px-4 pb-16 pt-8 text-center sm:px-6 sm:pb-20">
    <OrnamentalDivider className="mx-auto mb-8 max-w-[200px]" />

    <p className="text-[11px] font-medium tracking-[0.26em] text-[#F8F3E8]/60 uppercase">
      {WEDDING_DATA.compliments.heading}
    </p>
    <p className="mt-1.5 font-display text-sm font-medium tracking-[0.2em] text-[#E8CF8E] uppercase sm:text-base">
      {WEDDING_DATA.compliments.family}
    </p>

    <div className="mt-8 flex justify-center">
      <button
        type="button"
        onClick={onReplay}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/38 bg-[#06152E]/70 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#F8F3E8]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Replay Opening</span>
      </button>
    </div>
  </footer>
);
