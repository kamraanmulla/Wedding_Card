import React from 'react';
import { motion, MotionValue } from 'framer-motion';
import { MailOpen, FastForward } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  InvitationPhase,
  MOTION_EASE,
  isSequenceActive,
} from '../animation/timelineConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import { InvitationEnvelope } from './InvitationEnvelope';

interface IntroSceneProps {
  phase: InvitationPhase;
  flapAngle: MotionValue<number>;
  flapBehind: boolean;
  cardEmergeProgress: MotionValue<number>;
  sealReleaseProgress: MotionValue<number>;
  cameraProgress: MotionValue<number>;
  onOpen: () => void;
  onSkip: () => void;
  registerEmergingCard: (el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
}

/**
 * Opening stage overlay spanning INTRO through INVITATION_REVEAL.
 * Intentionally restrained typography so every phrase appears only once.
 */
export const IntroScene: React.FC<IntroSceneProps> = ({
  phase,
  flapAngle,
  flapBehind,
  cardEmergeProgress,
  sealReleaseProgress,
  cameraProgress,
  onOpen,
  onSkip,
  registerEmergingCard,
  reducedMotion,
}) => {
  const isOpening = isSequenceActive(phase);
  const isReveal = phase === 'INVITATION_REVEAL';

  return (
    <section
      className={`fixed inset-0 z-30 flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-5 py-7 sm:px-8 sm:py-10 ${
        isReveal ? 'pointer-events-none' : ''
      }`}
      aria-label="Wedding invitation opening sequence"
    >
      {/* Top Invocation — clears smoothly as ENVELOPE_PRESENTATION begins */}
      <motion.header
        className="relative z-10 flex w-full max-w-md flex-col items-center pt-1 text-center sm:pt-3"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{
          opacity: isOpening ? 0 : 1,
          y: isOpening ? -20 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0.1 : isOpening ? 0.44 : 0.78,
          ease: MOTION_EASE.royal,
        }}
      >
        <p className="font-serif text-lg italic tracking-[0.04em] text-[#E8CF8E] sm:text-xl">
          {WEDDING_DATA.invocation.line1}
        </p>
        <p className="mt-0.5 font-serif text-sm italic tracking-[0.05em] text-[#F8F3E8]/82 sm:text-base">
          {WEDDING_DATA.invocation.line2}
        </p>
        <OrnamentalDivider className="mt-4 max-w-[200px]" />
      </motion.header>

      {/* Center Physical 3D Envelope */}
      <div className="relative z-10 my-2 flex w-full max-w-[440px] flex-1 flex-col items-center justify-center">
        <InvitationEnvelope
          phase={phase}
          flapAngle={flapAngle}
          flapBehind={flapBehind}
          cardEmergeProgress={cardEmergeProgress}
          sealReleaseProgress={sealReleaseProgress}
          cameraProgress={cameraProgress}
          onOpen={onOpen}
          registerEmergingCard={registerEmergingCard}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Bottom Interaction Controls */}
      <motion.div
        className="relative z-10 flex w-full max-w-sm flex-col items-center gap-3 pb-1 text-center sm:pb-2"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{
          opacity: isReveal ? 0 : 1,
          y: isReveal ? 16 : 0,
        }}
        transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: MOTION_EASE.royal }}
      >
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="foil-sheen foil-sheen-hover group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#F6EBD0]/65 px-8 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-[#06152E] uppercase shadow-[0_14px_34px_rgba(1,8,22,0.56),0_0_24px_rgba(208,176,101,0.18)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-0 sm:px-9 sm:py-3.5 sm:text-[13px]"
          style={{
            background:
              'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 36%, #D0B065 66%, #F2E1B3 100%)',
          }}
          animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
          transition={{ duration: 0.28, ease: MOTION_EASE.royal }}
          whileTap={reducedMotion || isOpening ? undefined : { scale: 0.97 }}
        >
          <MailOpen className="h-4 w-4 text-[#032C6E] transition-transform duration-300 group-hover:scale-110" />
          <span>Open Invitation</span>
        </motion.button>

        <button
          type="button"
          onClick={onSkip}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#F8F3E8]/58 uppercase transition-colors hover:text-[#EDD89E]"
        >
          <FastForward className="h-3.5 w-3.5" />
          <span>Skip Intro</span>
        </button>
      </motion.div>
    </section>
  );
};
