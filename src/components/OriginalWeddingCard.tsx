import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

interface OriginalWeddingCardProps {
  reducedMotion: boolean;
}

/**
 * Displays the original, unaltered Card.jpeg at its exact 1051:1600 aspect ratio
 * inside an ornate layered royal midnight blue & champagne-gold presentation frame,
 * with a gentle 3D unfold entrance and an optional fullscreen zoom modal.
 */
export const OriginalWeddingCard: React.FC<OriginalWeddingCardProps> = ({
  reducedMotion,
}) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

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
      className="relative flex w-full flex-col items-center px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14"
      aria-labelledby="card-section-heading"
    >
      {/* Subtle section header */}
      <motion.div
        className="mb-7 flex w-full max-w-lg flex-col items-center text-center sm:mb-9"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-serif text-base italic tracking-[0.04em] text-[#E8CF8E] sm:text-lg">
          {WEDDING_DATA.invocation.line1} {WEDDING_DATA.invocation.line2}
        </p>
        <h1
          id="card-section-heading"
          className="mt-2 font-display text-xl font-medium tracking-[0.18em] sm:text-2xl md:text-3xl"
        >
          <span className="gold-text">{WEDDING_DATA.couple.bride}</span>
          <span className="mx-3 font-serif text-lg italic tracking-normal text-[#E2C67E]/85 sm:text-2xl">
            &amp;
          </span>
          <span className="gold-text">{WEDDING_DATA.couple.groom}</span>
        </h1>
        <OrnamentalDivider className="mt-4 max-w-[260px]" />
      </motion.div>

      {/* 3D Unfolding Card Presentation */}
      <div className="envelope-stage w-full max-w-[540px]">
        <motion.div
          className="preserve-3d relative mx-auto w-full"
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 40, rotateX: 16, scale: 0.93 }
          }
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          transition={{
            duration: reducedMotion ? 0.1 : 1.05,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Ambient golden halo behind the framed invitation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[20px] blur-2xl sm:-inset-6"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(208,176,101,0.22) 0%, rgba(3,44,110,0.18) 55%, transparent 78%)',
            }}
          />

          {/* Outer gilded frame */}
          <div
            className="relative rounded-[14px] p-[2px] shadow-[0_32px_80px_rgba(0,8,24,0.78)] sm:p-[3px]"
            style={{
              background:
                'linear-gradient(145deg, #F6EBD0 0%, #D0B065 26%, #8E6E28 52%, #E8CF8E 78%, #7C5F21 100%)',
            }}
          >
            {/* Inner royal midnight blue mat */}
            <div className="rounded-[12px] bg-[#02193F] p-2 sm:p-3">
              {/* Clickable full-resolution original card */}
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label="View full-size wedding invitation card"
                className="foil-sheen foil-sheen-active group relative block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-[#D0B065]/40 bg-[#032C6E] focus-visible:ring-2 focus-visible:ring-[#F6EBD0]"
                style={{
                  aspectRatio: `${WEDDING_DATA.assets.originalCardWidth} / ${WEDDING_DATA.assets.originalCardHeight}`,
                }}
              >
                <img
                  src={WEDDING_DATA.assets.originalCard}
                  alt="Original Nikah invitation card for Saniya and Saddam Hussain, Saturday 16th January 2027, 6th Sha'ban 1448 Hijri, at Sunni Jama Masjid Uran and Bharti Banquet Hall, Uran, Raigad."
                  width={WEDDING_DATA.assets.originalCardWidth}
                  height={WEDDING_DATA.assets.originalCardHeight}
                  className="block h-full w-full object-contain"
                  loading="eager"
                  decoding="async"
                />

                {/* Subtle bottom hover hint */}
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#F6EBD0]/40 bg-[#02193F]/80 px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-[#FAF6EE] opacity-90 backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5 text-[#E8CF8E]" />
                  <span>Tap to enlarge</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Caption action for touch accessibility */}
      <button
        type="button"
        onClick={() => setIsZoomOpen(true)}
        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#02193F]/65 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#E8CF8E] uppercase backdrop-blur-sm transition-colors hover:border-[#EDD89E]/70 hover:text-[#FAF6EE]"
      >
        <ZoomIn className="h-3.5 w-3.5" />
        <span>Inspect Full Card</span>
      </button>

      {/* Fullscreen Zoom Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            key="card-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size original wedding invitation card"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#010D22]/94 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            onClick={() => setIsZoomOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close full-size card view"
              className="fixed right-4 top-4 z-[101] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D0B065]/50 bg-[#02193F]/90 text-[#FAF6EE] shadow-lg transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              className="relative max-h-[92svh] w-full max-w-[720px] overflow-auto rounded-[10px] border border-[#D0B065]/60 bg-[#032C6E] p-1 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
              initial={reducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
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
