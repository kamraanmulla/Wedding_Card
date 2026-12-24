import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { EnvelopePhase } from './InvitationEnvelope';
import { IntroScene } from './IntroScene';
import { InvitationReveal } from './InvitationReveal';
import { PartyCrackerEffect } from './PartyCrackerEffect';

/**
 * Orchestrates the 3D envelope opening state machine & party cracker celebration:
 * idle -> unsealing -> opening-flap -> emerging -> unfolding -> revealed
 * Cleans up all timers safely and honors prefers-reduced-motion.
 */
export const EnvelopeAnimation: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<EnvelopePhase>('idle');
  const [flapBehind, setFlapBehind] = useState(false);
  const [crackerTrigger, setCrackerTrigger] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const schedule = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  const handleOpen = useCallback(() => {
    if (phase !== 'idle') return;
    clearTimers();

    if (prefersReducedMotion) {
      setPhase('revealed');
      return;
    }

    // Smooth, precision-aligned opening sequence with celebratory party cracker bursts
    setFlapBehind(false);
    setPhase('unsealing');
    schedule(() => setPhase('opening-flap'), 320);
    // Flap flips from z-40 -> z-5 cleanly at vertical 90° midpoint (~390ms into 850ms rotateX)
    schedule(() => setFlapBehind(true), 710);
    schedule(() => {
      setPhase('emerging');
      setCrackerTrigger((prev) => prev + 1);
    }, 1020);
    schedule(() => setPhase('unfolding'), 2150);
    schedule(() => setPhase('revealed'), 2980);
  }, [phase, clearTimers, prefersReducedMotion, schedule]);

  const handleSkip = useCallback(() => {
    clearTimers();
    setFlapBehind(false);
    setPhase('revealed');
  }, [clearTimers]);

  const handleReplay = useCallback(() => {
    clearTimers();
    setFlapBehind(false);
    setCrackerTrigger(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('idle');
  }, [clearTimers]);

  return (
    <main className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#021636]">
      {/* Seamless party cracker confetti burst spanning envelope -> card reveal */}
      <PartyCrackerEffect
        triggerKey={crackerTrigger}
        reducedMotion={prefersReducedMotion}
      />
      <AnimatePresence mode="wait">
        {phase !== 'revealed' ? (
          <IntroScene
            key="intro"
            phase={phase}
            flapBehind={flapBehind}
            onOpen={handleOpen}
            onSkip={handleSkip}
            reducedMotion={prefersReducedMotion}
          />
        ) : (
          <InvitationReveal
            key="revealed"
            onReplay={handleReplay}
            reducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
    </main>
  );
};
