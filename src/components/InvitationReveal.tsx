import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CardHandoffRect, MOTION_EASE } from '../animation/timelineConfig';
import { OriginalWeddingCard } from './OriginalWeddingCard';
import { WeddingDetails } from './WeddingDetails';
import { QRCodeSection } from './QRCodeSection';
import { FooterSection } from './FooterSection';

interface InvitationRevealProps {
  isPresenting: boolean;
  handoffRect: CardHandoffRect | null;
  animateHeroHandoff: boolean;
  onHandoffComplete: () => void;
  onReplay: () => void;
  reducedMotion: boolean;
}

/**
 * Restored original top navigation bar and royal-blue hero presentation
 * followed by the schedule/countdown, untouched Location QR code, and footer.
 */
export const InvitationReveal: React.FC<InvitationRevealProps> = ({
  isPresenting,
  handoffRect,
  animateHeroHandoff,
  onHandoffComplete,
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
    <div className="relative min-h-[100svh] w-full overflow-x-hidden">
      {/* Restored Previous Sticky Navigation Bar */}
      <motion.header
        className="sticky top-0 z-40 w-full border-b border-[#D0B065]/22 bg-[#02193F]/82 backdrop-blur-md"
        initial={false}
        animate={{
          opacity: isPresenting ? 0 : 1,
          y: isPresenting ? -14 : 0,
        }}
        transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: MOTION_EASE.royal }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6">
          <a
            href="#invitation-card"
            className="flex min-w-0 items-center gap-2 text-[#F8F3E8] transition-opacity hover:opacity-90 sm:gap-2.5"
            aria-label="Back to top of invitation"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D0B065]/60 bg-[#032C6E] font-script text-sm leading-none text-[#E8CF8E]">
              {WEDDING_DATA.monogram.left}&amp;{WEDDING_DATA.monogram.right}
            </span>
            <span className="truncate font-display text-[10px] tracking-[0.14em] text-[#E8CF8E] uppercase sm:text-xs sm:tracking-[0.2em]">
              Saniya &amp; Saddam Hussain
            </span>
          </a>

          <nav
            aria-label="Invitation sections"
            className="flex shrink-0 items-center gap-2.5 sm:gap-5"
          >
            <a
              href="#wedding-details"
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F3E8]/82 uppercase transition-colors hover:text-[#EDD89E]"
            >
              Details
            </a>
            <a
              href="#location-qr"
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F3E8]/82 uppercase transition-colors hover:text-[#EDD89E]"
            >
              Location
            </a>
            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay envelope opening"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#032C6E]/60 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:text-[#F8F3E8]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          </nav>
        </div>

        {/* Hairline champagne-gold scroll progress rule */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="h-[2px] origin-left bg-gradient-to-r from-[#8E6E28] via-[#F2E1B3] to-[#D0B065]"
            style={{ scaleX }}
          />
        )}
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        <OriginalWeddingCard
          isPresenting={isPresenting}
          handoffRect={handoffRect}
          animateHeroHandoff={animateHeroHandoff}
          onHandoffComplete={onHandoffComplete}
          reducedMotion={reducedMotion}
        />

        <motion.div
          className="flex w-full flex-col items-center"
          initial={false}
          animate={{ opacity: isPresenting ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.65, ease: MOTION_EASE.royal }}
        >
          <WeddingDetails reducedMotion={reducedMotion} />
          <QRCodeSection reducedMotion={reducedMotion} />
          <FooterSection onReplay={onReplay} />
        </motion.div>
      </div>
    </div>
  );
};
