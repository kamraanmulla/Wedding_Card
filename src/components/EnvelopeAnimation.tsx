import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { EnvelopePhase } from './InvitationEnvelope';
import { IntroScene } from './IntroScene';
import { InvitationReveal } from './InvitationReveal';

/**
 * Orchestrates the 3D envelope opening state machine:
 * idle -> unsealing -> opening-flap -> emerging -> unfolding -> revealed
 * Cleans up all timers safely and honors prefers-reduced-motion.
 */
export const EnvelopeAnimation: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<EnvelopePhase>('idle');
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

    // Smooth, unhurried cinematic timing sequence
    setPhase('unsealing');
    schedule(() => setPhase('opening-flap'), 320);
    schedule(() => setPhase('emerging'), 1050);
    schedule(() => setPhase('unfolding'), 2050);
    schedule(() => setPhase('revealed'), 2850);
  }, [phase, clearTimers, prefersReducedMotion, schedule]);

  const handleSkip = useCallback(() => {
    clearTimers();
    setPhase('revealed');
  }, [clearTimers]);

  const handleReplay = useCallback(() => {
    clearTimers();
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('idle');
  }, [clearTimers]);

  return (
    <main className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#021636]">
      <AnimatePresence mode="wait">
        {phase !== 'revealed' ? (
          <IntroScene
            key="intro"
            phase={phase}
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
