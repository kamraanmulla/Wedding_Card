import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GeometricBackground } from './GeometricBackground';
import { OriginalWeddingCard } from './OriginalWeddingCard';
import { WeddingDetails } from './WeddingDetails';
import { QRCodeSection } from './QRCodeSection';
import { FooterSection } from './FooterSection';

interface InvitationRevealProps {
  onReplay: () => void;
  reducedMotion: boolean;
}

/**
 * Full revealed invitation experience combining the original unaltered Card.jpeg,
 * companion schedule & calendar section, untouched Location QR section, and footer.
 */
export const InvitationReveal: React.FC<InvitationRevealProps> = ({
  onReplay,
  reducedMotion,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      key="invitation-reveal"
      className="relative min-h-[100svh] w-full overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.15 : 0.45 } }}
      transition={{ duration: reducedMotion ? 0.15 : 0.65 }}
    >
      <GeometricBackground variant="page" />

      {/* Refined Sticky Header Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-[#D0B065]/22 bg-[#02193F]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#invitation-card"
            className="flex items-center gap-2.5 text-[#FAF6EE] transition-opacity hover:opacity-90"
            aria-label="Back to top of invitation"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0B065]/60 bg-[#032C6E] font-script text-sm leading-none text-[#E8CF8E]">
              {WEDDING_DATA.monogram.left}&amp;{WEDDING_DATA.monogram.right}
            </span>
            <span className="hidden font-display text-xs tracking-[0.2em] text-[#E8CF8E] uppercase sm:inline">
              Saniya &amp; Saddam Hussain
            </span>
          </a>

          <nav
            aria-label="Invitation sections"
            className="flex items-center gap-3 sm:gap-5"
          >
            <a
              href="#wedding-details"
              className="text-[11px] font-medium tracking-[0.16em] text-[#EFE6D5]/80 uppercase transition-colors hover:text-[#EDD89E]"
            >
              Details
            </a>
            <a
              href="#location-qr"
              className="text-[11px] font-medium tracking-[0.16em] text-[#EFE6D5]/80 uppercase transition-colors hover:text-[#EDD89E]"
            >
              Location
            </a>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#032C6E]/60 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:text-[#FAF6EE]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          </nav>
        </div>

        {/* Hairline gold scroll indicator */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="h-[2px] origin-left bg-gradient-to-r from-[#8E6E28] via-[#F2E1B3] to-[#D0B065]"
            style={{ scaleX }}
          />
        )}
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        <OriginalWeddingCard reducedMotion={reducedMotion} />
        <WeddingDetails reducedMotion={reducedMotion} />
        <QRCodeSection reducedMotion={reducedMotion} />
        <FooterSection onReplay={onReplay} />
      </div>
    </motion.div>
  );
};
