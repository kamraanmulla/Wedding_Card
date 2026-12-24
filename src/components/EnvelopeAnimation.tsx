import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { useInvitationTimeline } from '../animation/useInvitationTimeline';
import { isRevealMounted } from '../animation/timelineConfig';
import { GeometricBackground } from './GeometricBackground';
import { CelebrationPopper } from './CelebrationPopper';
import { IntroScene } from './IntroScene';
import { InvitationReveal } from './InvitationReveal';

/**
 * Root coordinator for the continuous cinematic 3D Islamic wedding invitation.
 * Mounts one persistent royal midnight-blue geometric backdrop, fires the
 * synchronized champagne-gold party popper burst once when the flap opens and
 * the card emerges, and transitions smoothly into the restored hero presentation.
 */
export const EnvelopeAnimation: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const timeline = useInvitationTimeline(prefersReducedMotion);

  const showReveal = isRevealMounted(timeline.phase);
  const showIntroOverlay = timeline.phase !== 'FINAL_PRESENTATION';
  const stageOpacity =
    timeline.phase === 'INVITATION_REVEAL' ||
    timeline.phase === 'FINAL_PRESENTATION'
      ? 0
      : 1;

  return (
    <main className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#06152E]">
      {/* Persistent royal midnight-blue & Islamic geometric backdrop */}
      <GeometricBackground
        stageOpacity={stageOpacity}
        reducedMotion={prefersReducedMotion}
      />

      {/* Synchronized champagne-gold & ivory celebration popper burst */}
      <CelebrationPopper
        triggerKey={timeline.celebrationTrigger}
        reducedMotion={prefersReducedMotion}
      />

      {/* Final invitation mounts seamlessly beneath during INVITATION_REVEAL
          for an unbroken card handoff from envelope directly into the hero frame */}
      {showReveal && (
        <InvitationReveal
          isPresenting={timeline.phase === 'INVITATION_REVEAL'}
          handoffRect={timeline.handoffRect}
          animateHeroHandoff={timeline.animateHeroHandoff}
          onHandoffComplete={timeline.completePresentation}
          onReplay={timeline.replay}
          reducedMotion={prefersReducedMotion}
        />
      )}

      {/* Opening stage overlay remains mounted through INVITATION_REVEAL while
          the empty open envelope lowers calmly out of view */}
      {showIntroOverlay && (
        <IntroScene
          phase={timeline.phase}
          flapAngle={timeline.flapAngle}
          flapBehind={timeline.flapBehind}
          cardEmergeProgress={timeline.cardEmergeProgress}
          sealReleaseProgress={timeline.sealReleaseProgress}
          cameraProgress={timeline.cameraProgress}
          onOpen={timeline.startOpening}
          onSkip={timeline.skipToReveal}
          registerEmergingCard={timeline.registerEmergingCard}
          reducedMotion={prefersReducedMotion}
        />
      )}
    </main>
  );
};
