import { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import {
  CardHandoffRect,
  InvitationPhase,
  MOTION_EASE,
  TIMELINE_DURATION,
} from './timelineConfig';

interface UseInvitationTimelineResult {
  phase: InvitationPhase;
  /** Live 0..180deg rotation of the top envelope flap around its real top hinge */
  flapAngle: MotionValue<number>;
  /** True on the exact rendered frame flapAngle crosses 90deg */
  flapBehind: boolean;
  /** Live 0..1 progress of the card sliding up and clearing the envelope */
  cardEmergeProgress: MotionValue<number>;
  /** Live 0..1 progress of the wax medallion seal releasing */
  sealReleaseProgress: MotionValue<number>;
  /** Live 0..1 progress of the gentle camera push toward the envelope */
  cameraProgress: MotionValue<number>;
  /** Exact screen rect captured once the card clears the envelope */
  handoffRect: CardHandoffRect | null;
  /** True when arriving through the cinematic opening (vs Skip / Reduced Motion) */
  animateHeroHandoff: boolean;
  /** Incremented once when FLAP_OPENING completes & INVITATION_EMERGING begins */
  celebrationTrigger: number;
  /** Starts the deterministic sequence (safe against double-clicks) */
  startOpening: () => void;
  /** Skips immediately to FINAL_PRESENTATION */
  skipToReveal: () => void;
  /** Resets cleanly back to INTRO */
  replay: () => void;
  /** Registers the emerging card DOM node for exact FLIP handoff capture */
  registerEmergingCard: (el: HTMLDivElement | null) => void;
  /** Marks FINAL_PRESENTATION once the hero card settles into its frame */
  completePresentation: () => void;
}

type AnimationControl = ReturnType<typeof animate>;

interface CancelSignal {
  cancelled: boolean;
  timerId?: number;
}

function pause(ms: number, signal: CancelSignal): Promise<boolean> {
  return new Promise((resolve) => {
    signal.timerId = window.setTimeout(() => {
      resolve(!signal.cancelled);
    }, ms);
  });
}

/**
 * Centralized, deterministic animation controller driving:
 * INTRO -> ENVELOPE_PRESENTATION -> SEAL_TRANSITION -> FLAP_OPENING
 * -> INVITATION_EMERGING -> INVITATION_REVEAL -> FINAL_PRESENTATION
 *
 * Each step awaits the real Framer Motion completion callback of the previous
 * step, preventing race conditions, double triggers, and guessed timer drift.
 */
export function useInvitationTimeline(
  reducedMotion: boolean,
): UseInvitationTimelineResult {
  const [phase, setPhase] = useState<InvitationPhase>('INTRO');
  const [flapBehind, setFlapBehind] = useState(false);
  const [handoffRect, setHandoffRect] = useState<CardHandoffRect | null>(null);
  const [animateHeroHandoff, setAnimateHeroHandoff] = useState(false);
  const [celebrationTrigger, setCelebrationTrigger] = useState(0);

  const flapAngle = useMotionValue(0);
  const cardEmergeProgress = useMotionValue(0);
  const sealReleaseProgress = useMotionValue(0);
  const cameraProgress = useMotionValue(0);

  const emergingCardRef = useRef<HTMLDivElement | null>(null);
  const activeRunIdRef = useRef(0);
  const activeControlsRef = useRef<AnimationControl[]>([]);
  const activeSignalRef = useRef<CancelSignal | null>(null);
  const phaseRef = useRef<InvitationPhase>('INTRO');

  phaseRef.current = phase;

  // Deterministic z-index swap driven directly by the live 3D flap rotation angle
  useMotionValueEvent(flapAngle, 'change', (latest) => {
    const shouldBeBehind = latest >= 90;
    setFlapBehind((prev) => (prev === shouldBeBehind ? prev : shouldBeBehind));
  });

  const stopAll = useCallback(() => {
    activeRunIdRef.current += 1;
    if (activeSignalRef.current) {
      activeSignalRef.current.cancelled = true;
      if (activeSignalRef.current.timerId !== undefined) {
        window.clearTimeout(activeSignalRef.current.timerId);
      }
      activeSignalRef.current = null;
    }
    activeControlsRef.current.forEach((ctrl) => ctrl.stop());
    activeControlsRef.current = [];
  }, []);

  const resetMotionValues = useCallback(() => {
    flapAngle.set(0);
    cardEmergeProgress.set(0);
    sealReleaseProgress.set(0);
    cameraProgress.set(0);
    setFlapBehind(false);
  }, [flapAngle, cardEmergeProgress, sealReleaseProgress, cameraProgress]);

  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  const registerEmergingCard = useCallback((el: HTMLDivElement | null) => {
    emergingCardRef.current = el;
  }, []);

  const completePresentation = useCallback(() => {
    if (phaseRef.current !== 'INVITATION_REVEAL') return;
    setPhase('FINAL_PRESENTATION');
    setHandoffRect(null);
  }, []);

  const runAnimate = useCallback(
    async (
      runId: number,
      value: MotionValue<number>,
      target: number,
      duration: number,
      ease: readonly [number, number, number, number],
    ): Promise<boolean> => {
      if (activeRunIdRef.current !== runId) return false;
      const ctrl = animate(value, target, { duration, ease });
      activeControlsRef.current.push(ctrl);
      await ctrl.finished;
      return activeRunIdRef.current === runId;
    },
    [],
  );

  const startOpening = useCallback(() => {
    if (phaseRef.current !== 'INTRO') return;
    stopAll();

    if (reducedMotion) {
      setAnimateHeroHandoff(false);
      setHandoffRect(null);
      setCelebrationTrigger(0);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setPhase('FINAL_PRESENTATION');
      return;
    }

    const runId = activeRunIdRef.current;
    const signal: CancelSignal = { cancelled: false };
    activeSignalRef.current = signal;

    resetMotionValues();
    setHandoffRect(null);
    setAnimateHeroHandoff(false);
    setCelebrationTrigger(0);

    const execute = async () => {
      // 1. ENVELOPE_PRESENTATION — camera approaches, envelope settles level
      setPhase('ENVELOPE_PRESENTATION');
      const presented = await runAnimate(
        runId,
        cameraProgress,
        1,
        TIMELINE_DURATION.envelopePresentation,
        MOTION_EASE.camera,
      );
      if (!presented) return;

      // 2. SEAL_TRANSITION — ornamental medallion lifts and releases cleanly
      setPhase('SEAL_TRANSITION');
      const unsealed = await runAnimate(
        runId,
        sealReleaseProgress,
        1,
        TIMELINE_DURATION.sealTransition,
        MOTION_EASE.royal,
      );
      if (!unsealed) return;

      // 3. FLAP_OPENING — flap swings around real top hinge 0deg -> 180deg
      //    (z-index swaps behind back panel at exact 90deg via MotionValue listener)
      setPhase('FLAP_OPENING');
      const opened = await runAnimate(
        runId,
        flapAngle,
        180,
        TIMELINE_DURATION.flapOpening,
        MOTION_EASE.hinge,
      );
      if (!opened) return;

      // Poised breath revealing the gold-lined interior before the card moves
      const breathed = await pause(TIMELINE_DURATION.postFlapBreathMs, signal);
      if (!breathed || activeRunIdRef.current !== runId) return;

      // 4. INVITATION_EMERGING — fire synchronized champagne-gold popper burst once
      //    and slide the card cleanly out above the open envelope
      setPhase('INVITATION_EMERGING');
      setCelebrationTrigger((prev) => prev + 1);
      const emerged = await runAnimate(
        runId,
        cardEmergeProgress,
        1,
        TIMELINE_DURATION.invitationEmerging,
        MOTION_EASE.glide,
      );
      if (!emerged) return;

      // Brief moment for the guest to admire the cleared card above the open envelope
      const poised = await pause(TIMELINE_DURATION.postEmergeBreathMs, signal);
      if (!poised || activeRunIdRef.current !== runId) return;

      // 5. INVITATION_REVEAL — capture exact viewport rect for seamless FLIP handoff
      const rect = emergingCardRef.current?.getBoundingClientRect();
      window.scrollTo({ top: 0, behavior: 'auto' });

      if (rect && rect.width > 40 && rect.height > 40) {
        setHandoffRect({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        });
        setAnimateHeroHandoff(true);
      } else {
        setHandoffRect(null);
        setAnimateHeroHandoff(false);
      }

      setPhase('INVITATION_REVEAL');
    };

    void execute();
  }, [
    stopAll,
    reducedMotion,
    resetMotionValues,
    runAnimate,
    cameraProgress,
    sealReleaseProgress,
    flapAngle,
    cardEmergeProgress,
  ]);

  const skipToReveal = useCallback(() => {
    stopAll();
    resetMotionValues();
    setHandoffRect(null);
    setAnimateHeroHandoff(false);
    setCelebrationTrigger(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('FINAL_PRESENTATION');
  }, [stopAll, resetMotionValues]);

  const replay = useCallback(() => {
    stopAll();
    resetMotionValues();
    setHandoffRect(null);
    setAnimateHeroHandoff(false);
    setCelebrationTrigger(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('INTRO');
  }, [stopAll, resetMotionValues]);

  return {
    phase,
    flapAngle,
    flapBehind,
    cardEmergeProgress,
    sealReleaseProgress,
    cameraProgress,
    handoffRect,
    animateHeroHandoff,
    celebrationTrigger,
    startOpening,
    skipToReveal,
    replay,
    registerEmergingCard,
    completePresentation,
  };
}
