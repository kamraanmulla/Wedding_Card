import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen, FastForward } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GeometricBackground } from './GeometricBackground';
import { OrnamentalDivider } from './OrnamentalDivider';
import { EnvelopePhase, InvitationEnvelope } from './InvitationEnvelope';

interface IntroSceneProps {
  phase: EnvelopePhase;
  flapBehind: boolean;
  onOpen: () => void;
  onSkip: () => void;
  reducedMotion: boolean;
}

/**
 * Full-viewport cinematic opening screen presenting the royal midnight blue
 * and champagne-gold 3D envelope before revealing the original invitation.
 */
export const IntroScene: React.FC<IntroSceneProps> = ({
  phase,
  flapBehind,
  onOpen,
  onSkip,
  reducedMotion,
}) => {
  const isOpening = phase !== 'idle';

  return (
    <motion.section
      key="intro-scene"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-hidden px-5 py-8 sm:px-8 sm:py-11"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.12 : 0.36 } }}
      transition={{ duration: reducedMotion ? 0.15 : 0.6 }}
      aria-label="Wedding invitation opening screen"
    >
      <GeometricBackground variant="stage" />

      {/* Top Invocation */}
      <motion.header
        className="relative z-10 flex w-full max-w-xl flex-col items-center pt-2 text-center sm:pt-3"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
        animate={{
          opacity: isOpening ? 0 : 1,
          y: isOpening ? -18 : 0,
          scale: isOpening ? 0.96 : 1,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-serif text-base italic tracking-[0.04em] text-[#E8CF8E] sm:text-lg">
          {WEDDING_DATA.invocation.line1}
        </p>
        <p className="font-serif text-sm italic tracking-[0.04em] text-[#FAF6EE]/80 sm:text-base">
          {WEDDING_DATA.invocation.line2}
        </p>

        <OrnamentalDivider className="mt-4 max-w-[240px]" />

        <h1 className="mt-4 font-display text-xl font-medium tracking-[0.2em] text-[#FAF6EE] sm:text-2xl md:text-[28px]">
          <span className="gold-text">{WEDDING_DATA.couple.bride}</span>
          <span className="mx-3 font-serif text-lg italic tracking-normal text-[#E2C67E]/85 sm:text-xl">
            &amp;
          </span>
          <span className="gold-text">{WEDDING_DATA.couple.groom}</span>
        </h1>
        <p className="mt-1.5 text-[11px] font-medium tracking-[0.28em] text-[#EFE6D5]/70 uppercase">
          {WEDDING_DATA.nikah.gregorianDate}
        </p>
      </motion.header>

      {/* Center 3D Envelope */}
      <div className="relative z-10 my-2 flex w-full max-w-[440px] flex-1 flex-col items-center justify-center sm:my-4">
        <InvitationEnvelope
          phase={phase}
          flapBehind={flapBehind}
          onOpen={onOpen}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Bottom Action Area */}
      <motion.div
        className="relative z-10 flex w-full max-w-sm flex-col items-center gap-3 pb-2 text-center"
        animate={{ opacity: isOpening ? 0.85 : 1 }}
      >
        {!isOpening ? (
          <>
            <motion.button
              type="button"
              onClick={onOpen}
              className="foil-sheen foil-sheen-hover group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#F6EBD0]/65 px-8 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-[#02193F] uppercase shadow-[0_14px_34px_rgba(0,10,28,0.55),0_0_24px_rgba(208,176,101,0.22)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:px-9 sm:py-4 sm:text-[13px]"
              style={{
                background:
                  'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 36%, #D0B065 65%, #F2E1B3 100%)',
              }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            >
              <MailOpen className="h-4 w-4 text-[#032C6E] transition-transform duration-300 group-hover:scale-110" />
              <span>Open Invitation</span>
            </motion.button>
            <p className="text-[11px] tracking-[0.16em] text-[#EFE6D5]/60 uppercase">
              Tap the seal or button to open
            </p>
          </>
        ) : (
          <p className="font-serif text-base italic tracking-[0.06em] text-[#E8CF8E]">
            Opening your invitation…
          </p>
        )}

        <button
          type="button"
          onClick={onSkip}
          className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#EFE6D5]/55 uppercase transition-colors hover:text-[#EDD89E]"
        >
          <FastForward className="h-3.5 w-3.5" />
          <span>Skip Animation</span>
        </button>
      </motion.div>
    </motion.section>
  );
};
