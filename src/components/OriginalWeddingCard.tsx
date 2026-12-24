import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
} from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CardHandoffRect,
  MOTION_EASE,
  TIMELINE_DURATION,
} from '../animation/timelineConfig';
import { OrnamentalDivider } from './OrnamentalDivider';

interface OriginalWeddingCardProps {
  isPresenting: boolean;
  handoffRect: CardHandoffRect | null;
  animateHeroHandoff: boolean;
  onHandoffComplete: () => void;
  reducedMotion: boolean;
}

/**
 * Scene 4 hero presentation of the original, unaltered Card.jpeg at its exact
 * 1051:1600 aspect ratio inside an ornate royal midnight blue & champagne-gold frame.
 *
 * When arriving from the envelope sequence, performs a seamless FLIP handoff
 * from the emerging card's exact viewport rect directly into its resting frame
 * with zero unmount flicker, zero duplicate card images, and ONE subtle gold sheen.
 */
export const OriginalWeddingCard: React.FC<OriginalWeddingCardProps> = ({
  isPresenting,
  handoffRect,
  animateHeroHandoff,
  onHandoffComplete,
  reducedMotion,
}) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [sheenActive, setSheenActive] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageSlotRef = useRef<HTMLButtonElement>(null);
  const hasStartedHandoffRef = useRef(false);

  const handoffX = useMotionValue(0);
  const handoffY = useMotionValue(0);
  const handoffScale = useMotionValue(1);
  const frameBorderOpacity = useMotionValue(animateHeroHandoff ? 0 : 1);

  useLayoutEffect(() => {
    if (!isPresenting || hasStartedHandoffRef.current) return;
    hasStartedHandoffRef.current = true;

    if (!animateHeroHandoff || !handoffRect || reducedMotion) {
      handoffX.set(0);
      handoffY.set(0);
      handoffScale.set(1);
      frameBorderOpacity.set(1);
      setSheenActive(!reducedMotion);
      onHandoffComplete();
      return;
    }

    const targetEl = imageSlotRef.current ?? frameRef.current;
    if (!targetEl) {
      onHandoffComplete();
      return;
    }

    const toRect = targetEl.getBoundingClientRect();
    const fromCenterX = handoffRect.left + handoffRect.width / 2;
    const fromCenterY = handoffRect.top + handoffRect.height / 2;
    const toCenterX = toRect.left + toRect.width / 2;
    const toCenterY = toRect.top + toRect.height / 2;
    const initialScale =
      toRect.width > 0 ? handoffRect.width / toRect.width : 1;

    // Position the hero card identically over the emerging envelope card BEFORE paint
    handoffX.set(fromCenterX - toCenterX);
    handoffY.set(fromCenterY - toCenterY);
    handoffScale.set(initialScale);
    frameBorderOpacity.set(0.2);

    const xAnim = animate(handoffX, 0, {
      duration: TIMELINE_DURATION.invitationReveal,
      ease: MOTION_EASE.royal,
    });
    const yAnim = animate(handoffY, 0, {
      duration: TIMELINE_DURATION.invitationReveal,
      ease: MOTION_EASE.royal,
    });
    const sAnim = animate(handoffScale, 1, {
      duration: TIMELINE_DURATION.invitationReveal,
      ease: MOTION_EASE.royal,
    });
    const bAnim = animate(frameBorderOpacity, 1, {
      duration: TIMELINE_DURATION.invitationReveal * 0.85,
      ease: MOTION_EASE.royal,
    });

    void Promise.all([xAnim.finished, yAnim.finished, sAnim.finished]).then(() => {
      setSheenActive(true);
      onHandoffComplete();
    });

    return () => {
      xAnim.stop();
      yAnim.stop();
      sAnim.stop();
      bAnim.stop();
    };
  }, [
    isPresenting,
    animateHeroHandoff,
    handoffRect,
    reducedMotion,
    handoffX,
    handoffY,
    handoffScale,
    frameBorderOpacity,
    onHandoffComplete,
  ]);

  // Trigger a single quiet sheen if revealed directly via Skip Intro (not reduced motion)
  useEffect(() => {
    if (!isPresenting && !hasStartedHandoffRef.current && !reducedMotion) {
      setSheenActive(true);
    }
  }, [isPresenting, reducedMotion]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isZoomOpen]);

  return (
    <section
      id="invitation-card"
      className="relative flex w-full flex-col items-center px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12"
      aria-labelledby="card-section-heading"
    >
      {/* Restored Previous Royal-Blue Hero Header */}
      <motion.div
        className="mb-7 flex w-full max-w-lg flex-col items-center text-center sm:mb-9"
        initial={false}
        animate={{
          opacity: isPresenting ? 0 : 1,
          y: isPresenting ? 12 : 0,
        }}
        transition={{ duration: reducedMotion ? 0.1 : 0.65, ease: MOTION_EASE.royal }}
      >
        <p className="font-serif text-base italic tracking-[0.04em] text-[#E8CF8E] sm:text-lg">
          {WEDDING_DATA.invocation.line1} {WEDDING_DATA.invocation.line2}
        </p>
        <h1
          id="card-section-heading"
          className="mt-2 font-display text-2xl leading-[1.28] font-medium tracking-[0.18em] sm:text-3xl md:text-[34px]"
        >
          <span className="block">
            <span className="gold-text">SANIYA</span>
            <span className="mx-2.5 font-serif text-xl italic tracking-normal text-[#E2C67E]/88 sm:mx-3 sm:text-2xl">
              &amp;
            </span>
            <span className="gold-text">SADDAM</span>
          </span>
          <span className="mt-1 block">
            <span className="gold-text">HUSSAIN</span>
          </span>
        </h1>
        <OrnamentalDivider className="mt-4 max-w-[260px]" />
      </motion.div>

      {/* Hero Original Wedding Card */}
      <div className="w-full max-w-[520px]">
        <motion.div
          ref={frameRef}
          className="relative mx-auto w-full will-change-transform"
          style={{
            x: handoffX,
            y: handoffY,
            scale: handoffScale,
          }}
        >
          {/* Ambient golden halo behind the framed invitation */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[20px] blur-2xl sm:-inset-6"
            style={{
              opacity: frameBorderOpacity,
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(208,176,101,0.22) 0%, rgba(3,44,110,0.18) 56%, transparent 78%)',
            }}
          />

          {/* Outer gilded champagne-gold frame */}
          <div className="relative rounded-[14px] p-[2px] shadow-[0_30px_78px_rgba(1,7,22,0.8)] sm:p-[3px]">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[14px]"
              style={{
                opacity: frameBorderOpacity,
                background:
                  'linear-gradient(145deg, #F6EBD0 0%, #D0B065 26%, #8E6E28 52%, #E8CF8E 78%, #7C5F21 100%)',
              }}
            />

            {/* Inner royal midnight-blue presentation mat */}
            <div className="relative rounded-[12px] bg-[#06152E] p-2 sm:p-2.5">
              {/* Clickable unaltered full-resolution original card */}
              <button
                ref={imageSlotRef}
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label="Open full-size view of the wedding invitation card"
                className={`foil-sheen group relative block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-[#D0B065]/42 bg-[#032C6E] focus-visible:ring-2 focus-visible:ring-[#F6EBD0] ${
                  sheenActive ? 'foil-sheen-active' : ''
                }`}
                style={{
                  aspectRatio: `${WEDDING_DATA.assets.originalCardWidth} / ${WEDDING_DATA.assets.originalCardHeight}`,
                }}
              >
                <img
                  src={WEDDING_DATA.assets.originalCard}
                  alt="Original Nikah invitation card for Saniya and Saddam Hussain, Saturday 16th January 2027, 7th Sha'ban 1448 Hijri, at Sunni Jama Masjid Uran and Bharti Banquet Hall, Uran, Raigad."
                  width={WEDDING_DATA.assets.originalCardWidth}
                  height={WEDDING_DATA.assets.originalCardHeight}
                  className="block h-full w-full object-contain"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Single quiet enlarge action below the card — zero badges obstructing artwork */}
      <motion.button
        type="button"
        onClick={() => setIsZoomOpen(true)}
        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/36 bg-[#06152E]/70 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#E8CF8E] uppercase backdrop-blur-sm transition-colors hover:border-[#EDD89E]/75 hover:text-[#F8F3E8]"
        initial={false}
        animate={{
          opacity: isPresenting ? 0 : 1,
          y: isPresenting ? 8 : 0,
        }}
        transition={{ duration: reducedMotion ? 0.1 : 0.6, ease: MOTION_EASE.royal }}
      >
        <ZoomIn className="h-3.5 w-3.5" />
        <span>View Full Size</span>
      </motion.button>

      {/* Fullscreen Zoom Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            key="card-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size original wedding invitation card"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040D1F]/95 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.24 }}
            onClick={() => setIsZoomOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close full-size card view"
              className="fixed right-4 top-4 z-[101] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D0B065]/50 bg-[#06152E]/92 text-[#F8F3E8] shadow-lg transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              className="relative max-h-[92svh] w-full max-w-[720px] overflow-auto rounded-[10px] border border-[#D0B065]/60 bg-[#032C6E] p-1 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
              initial={reducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: MOTION_EASE.royal }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={WEDDING_DATA.assets.originalCard}
                alt="Original Nikah invitation card full resolution view"
                width={WEDDING_DATA.assets.originalCardWidth}
                height={WEDDING_DATA.assets.originalCardHeight}
                className="mx-auto block h-auto max-h-[89svh] w-auto max-w-full rounded-[6px] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
