import React, { useEffect, useRef } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import {
  InvitationPhase,
  MOTION_EASE,
  TIMELINE_DURATION,
} from '../animation/timelineConfig';

interface InvitationEnvelopeProps {
  phase: InvitationPhase;
  flapAngle: MotionValue<number>;
  flapBehind: boolean;
  cardEmergeProgress: MotionValue<number>;
  sealReleaseProgress: MotionValue<number>;
  cameraProgress: MotionValue<number>;
  onOpen: () => void;
  registerEmergingCard: (el: HTMLDivElement | null) => void;
  reducedMotion: boolean;
}

/**
 * Physical 3D bespoke royal midnight blue (#032C6E) & champagne-gold (#D0B065) envelope.
 *
 * Strict flat outer stacking with isolated 3D flap hinge prevents WebKit/Blink
 * Z-plane clipping at every angle:
 *   - z-5 / z-40 : Top-hinged flap (flips z-index on the exact frame flapAngle >= 90deg)
 *   - z-10       : Back panel + diamond-patterned champagne-gold liner + inner fold lines
 *   - z-20       : Original unaltered Card.jpeg — slides strictly upward & clears envelope mouth
 *   - z-30       : Folded front pocket (left/right side flaps + crisp overlapping bottom flap)
 *   - z-50       : Bevelled S & S champagne-gold wax medallion anchored at flap apex (50%, 56%)
 */
export const InvitationEnvelope: React.FC<InvitationEnvelopeProps> = ({
  phase,
  flapAngle,
  flapBehind,
  cardEmergeProgress,
  sealReleaseProgress,
  cameraProgress,
  onOpen,
  registerEmergingCard,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const isIntro = phase === 'INTRO';
  const isReveal = phase === 'INVITATION_REVEAL';

  // Subtle pointer-reactive tilt strictly while resting in INTRO
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.75 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.75 });
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  useEffect(() => {
    if (!isIntro) {
      pointerX.set(0);
      pointerY.set(0);
    }
  }, [isIntro, pointerX, pointerY]);

  // Coordinated camera push & two-hand vertical clearance shift (card UP, envelope DOWN)
  const cameraScale = useTransform(cameraProgress, [0, 1], [1, 1.04]);
  const flapEnvelopeShiftPct = useTransform(flapAngle, [0, 180], [0, 10]);
  const emergeEnvelopeShiftPct = useTransform(cardEmergeProgress, [0, 1], [0, 58]);
  const envelopeShiftY = useTransform(
    [flapEnvelopeShiftPct, emergeEnvelopeShiftPct],
    ([a, b]: number[]) => `${a + b}%`,
  );

  // Flap dynamic studio lighting & soft shadow cast onto pocket face
  const flapExteriorShade = useTransform(flapAngle, [0, 88], [0, 0.32]);
  const flapCastShadowOpacity = useTransform(flapAngle, [0, 20, 95], [0.52, 0.36, 0]);
  const flapCastShadowScaleY = useTransform(flapAngle, [0, 95], [1, 0.52]);
  const linerLightOpacity = useTransform(flapAngle, [35, 165], [0.14, 0.92]);
  const throatShadowOpacity = useTransform(flapAngle, [0, 165], [0.62, 0.16]);
  const pocketAuraOpacity = useTransform(
    [flapAngle, cardEmergeProgress],
    ([angle, emerge]: number[]) => {
      const fromFlap = Math.max(0, Math.min(1, (angle - 60) / 120)) * 0.28;
      const fromCard = emerge * 0.24;
      return Math.min(0.48, fromFlap + fromCard);
    },
  );

  // Physical card glide — completely concealed at 0, completely cleared ABOVE top edge at 1!
  const cardY = useTransform(cardEmergeProgress, [0, 1], ['0%', '-65%']);
  const cardScale = useTransform(cardEmergeProgress, [0, 0.65, 1], [0.52, 0.64, 0.72]);
  const cardShadowAlpha = useTransform(cardEmergeProgress, [0, 0.35, 1], [0.22, 0.58, 0.82]);
  const cardBoxShadow = useTransform(
    cardShadowAlpha,
    (a) =>
      `0 28px 66px rgba(1, 6, 20, ${a.toFixed(2)}), 0 4px 18px rgba(2, 8, 22, ${(a * 0.65).toFixed(2)})`,
  );

  // Ornamental wax medallion release mechanics
  const sealScale = useTransform(sealReleaseProgress, [0, 0.3, 1], [1, 1.07, 1.2]);
  const sealOpacity = useTransform(sealReleaseProgress, [0, 0.28, 1], [1, 0.96, 0]);
  const sealY = useTransform(sealReleaseProgress, [0, 1], [0, -10]);
  const ringScale = useTransform(sealReleaseProgress, [0, 1], [0.76, 2.2]);
  const ringOpacity = useTransform(sealReleaseProgress, [0, 0.18, 1], [0, 0.78, 0]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isIntro || reducedMotion || e.pointerType !== 'mouse') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[320px] items-center justify-center px-2 py-3 sm:max-w-[420px] sm:px-0"
      style={{ perspective: '1800px' }}
    >
      {/* Restrained studio golden key light behind the envelope */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[320px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[380px] sm:w-[440px]"
        style={{
          opacity: isReveal ? 0 : pocketAuraOpacity,
          background:
            'radial-gradient(circle, rgba(240,219,164,0.42) 0%, rgba(208,176,101,0.16) 44%, transparent 72%)',
        }}
        transition={{ duration: 0.45 }}
      />

      {/* Receding envelope exit wrapper once the cleared card hands off into hero frame */}
      <motion.div
        className="relative w-full"
        animate={
          isReveal
            ? { opacity: 0, y: 68, scale: 0.94 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: reducedMotion ? 0.01 : TIMELINE_DURATION.envelopeExit,
          ease: MOTION_EASE.royal,
        }}
      >
        {/* Grounded contact shadow beneath the physical envelope */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full blur-xl sm:h-9"
          style={{
            background: 'rgba(1, 5, 16, 0.86)',
            y: envelopeShiftY,
          }}
          animate={{
            opacity: isReveal ? 0 : 0.88,
            scaleX: phase === 'INVITATION_EMERGING' ? 0.9 : 1,
          }}
          transition={{ duration: 0.7, ease: MOTION_EASE.royal }}
        />

        {/* Camera push, smooth pointer tilt & vertical clearance wrapper */}
        <motion.div
          className="relative isolate mx-auto aspect-[10/7] w-full"
          style={{
            scale: cameraScale,
            y: envelopeShiftY,
            rotateX: reducedMotion ? 0 : tiltRotateX,
            rotateY: reducedMotion ? 0 : tiltRotateY,
          }}
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 20, scale: 0.95 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.9, ease: MOTION_EASE.royal }}
        >
          {/* Shared SVG patterns and brushed champagne-gold trims */}
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <pattern
                id="bespoke-liner-pattern"
                width="26"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M13 2 L24 13 L13 24 L2 13 Z"
                  fill="none"
                  stroke="#D0B065"
                  strokeWidth="0.6"
                  strokeOpacity="0.46"
                />
                <path
                  d="M13 7 L19 13 L13 19 L7 13 Z"
                  fill="none"
                  stroke="#E8CF8E"
                  strokeWidth="0.38"
                  strokeOpacity="0.3"
                />
                <circle cx="13" cy="13" r="1.05" fill="#F2E1B3" fillOpacity="0.52" />
              </pattern>
              <linearGradient id="bespoke-gold-seam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#947228" />
                <stop offset="30%" stopColor="#E6CA82" />
                <stop offset="50%" stopColor="#FAF0D2" />
                <stop offset="70%" stopColor="#DFC074" />
                <stop offset="100%" stopColor="#8E6C24" />
              </linearGradient>
              <linearGradient id="bespoke-flap-light" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(248,243,232,0.12)" />
                <stop offset="48%" stopColor="rgba(248,243,232,0)" />
                <stop offset="100%" stopColor="rgba(1,8,24,0.24)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Subtle paper-thickness bevel edge along bottom & sides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[1px] -bottom-[3px] top-[3px] z-[8] rounded-[6px] bg-gradient-to-b from-[#041838] via-[#06152E] to-[#020A18] shadow-[0_26px_62px_rgba(1,5,18,0.86)]"
          />

          {/* LAYER 1 (z-10): Back Panel + Bespoke Diamond-Lined Interior */}
          <div
            className="absolute inset-0 z-10 overflow-hidden rounded-[6px]"
            style={{
              background:
                'linear-gradient(165deg, #052F78 0%, #032460 56%, #06152E 100%)',
            }}
          >
            <svg className="h-full w-full" aria-hidden="true">
              <rect width="100%" height="100%" fill="url(#bespoke-liner-pattern)" />
            </svg>
            {/* Subtle interior mitered crease lines */}
            <svg
              viewBox="0 0 100 70"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M0 0 L50 38 L100 0"
                fill="none"
                stroke="rgba(1,8,24,0.45)"
                strokeWidth="0.6"
              />
            </svg>
            {/* Soft warm liner light revealed once flap opens */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                opacity: linerLightOpacity,
                background:
                  'radial-gradient(ellipse 84% 72% at 50% 24%, rgba(240,219,164,0.28), transparent 72%)',
              }}
            />
            {/* Ambient occlusion inside the envelope throat */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
              style={{
                opacity: throatShadowOpacity,
                background:
                  'linear-gradient(180deg, rgba(2,9,24,0.68) 0%, transparent 100%)',
              }}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[6px] border-x border-b border-[#D0B065]/42" />
          </div>

          {/* LAYER 2 (z-20): Original Card.jpeg inside the envelope pocket.
              Slides straight UP until bottom clears the top edge of the envelope cleanly.
              Hides on the exact frame INVITATION_REVEAL mounts the hero card at this rect. */}
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-[4%]"
            style={{
              clipPath: 'inset(-340% -80% 4% -80%)',
              opacity: isReveal ? 0 : 1,
            }}
            aria-hidden="true"
          >
            <motion.div
              ref={registerEmergingCard}
              className="w-[72%] origin-bottom"
              style={{
                aspectRatio: `${WEDDING_DATA.assets.originalCardWidth} / ${WEDDING_DATA.assets.originalCardHeight}`,
                y: cardY,
                scale: cardScale,
              }}
            >
              <motion.div
                className="relative h-full w-full overflow-hidden rounded-[6px] border-[1.5px] border-[#E8CF8E]/90 bg-[#032C6E]"
                style={{ boxShadow: cardBoxShadow }}
              >
                <img
                  src={WEDDING_DATA.assets.originalCard}
                  alt=""
                  width={WEDDING_DATA.assets.originalCardWidth}
                  height={WEDDING_DATA.assets.originalCardHeight}
                  className="block h-full w-full object-contain"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* LAYER 3 (z-30): Front Folded Pocket */}
          <div
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[6px]"
            aria-hidden="true"
          >
            {/* Left side flap */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                background:
                  'linear-gradient(124deg, #073B90 0%, #032C6E 55%, #061A3E 100%)',
              }}
            />
            {/* Right side flap */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
                background:
                  'linear-gradient(236deg, #073B90 0%, #032A6B 55%, #06193B 100%)',
              }}
            />

            {/* Subtle top-edge fold lines on exposed side flaps */}
            <svg
              viewBox="0 0 100 70"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M0 0 L50 36.4 L100 0"
                fill="none"
                stroke="#D0B065"
                strokeWidth="0.28"
                strokeOpacity="0.38"
              />
            </svg>

            {/* Bottom triangular flap overlapping side flaps cleanly */}
            <div
              className="absolute inset-0"
              style={{
                filter: 'drop-shadow(0 -6px 14px rgba(1, 8, 22, 0.44))',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                  background:
                    'linear-gradient(180deg, #08419B 0%, #032C6E 36%, #051A3E 100%)',
                }}
              />
              <svg
                viewBox="0 0 100 70"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M0 70 L50 31.5 L100 70"
                  fill="none"
                  stroke="url(#bespoke-gold-seam)"
                  strokeWidth="0.52"
                  strokeOpacity="0.92"
                />
              </svg>
            </div>

            {/* Dynamic shadow cast by the closed/lifting top flap onto the front pocket */}
            <motion.div
              className="absolute inset-x-0 top-0 origin-top h-[62%]"
              style={{
                opacity: flapCastShadowOpacity,
                scaleY: flapCastShadowScaleY,
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, rgba(1,6,18,0.45) 0%, rgba(1,6,18,0.34) 68%, rgba(1,6,18,0) 100%)',
              }}
            />

            {/* Subtle cotton-rag surface grain */}
            <div className="paper-grain absolute inset-0 opacity-85" />

            {/* Thin brushed gold outer border along sides and bottom */}
            <div className="absolute inset-0 rounded-[6px] border-x border-b border-[#D0B065]/44" />

            {/* Engraved couple names — appears once inside the opening stage */}
            <div className="absolute inset-x-0 bottom-[10%] flex flex-col items-center justify-center px-3 text-center">
              <div className="mb-1.5 flex items-center gap-2 opacity-65">
                <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#D0B065] sm:w-6" />
                <span className="h-1 w-1 rotate-45 bg-[#E8CF8E]" />
                <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#D0B065] sm:w-6" />
              </div>
              <p className="font-display text-[9px] font-medium tracking-[0.2em] text-[#F8F3E8]/92 uppercase sm:text-[11px]">
                {WEDDING_DATA.couple.bride}
                <span className="mx-1.5 font-serif text-[11px] italic tracking-normal text-[#E2C67E] lowercase sm:text-[13px]">
                  &amp;
                </span>
                {WEDDING_DATA.couple.groom}
              </p>
            </div>
          </div>

          {/* LAYER 4 (z-40 closed -> z-5 past 90deg): Isolated 3D Top-Hinged Flap */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
            style={{
              zIndex: flapBehind ? 5 : 40,
              perspective: '1500px',
            }}
          >
            <motion.div
              className="preserve-3d relative h-full w-full"
              style={{
                transformOrigin: 'top center',
                rotateX: flapAngle,
              }}
            >
              {/* Exterior Face of Flap (Closed View) */}
              <div
                className="backface-hidden absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #0945A2 0%, #042F76 50%, #032156 100%)',
                  filter: 'drop-shadow(0 12px 22px rgba(1, 8, 24, 0.56))',
                }}
              >
                <div className="paper-grain absolute inset-0 opacity-80" />
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-[#020A1A]"
                  style={{ opacity: flapExteriorShade }}
                />
                <svg
                  viewBox="0 0 100 39.2"
                  preserveAspectRatio="none"
                  className="relative h-full w-full"
                >
                  <rect width="100" height="39.2" fill="url(#bespoke-flap-light)" />
                  <path
                    d="M0.5 0.4 L50 38.7 L99.5 0.4"
                    fill="none"
                    stroke="url(#bespoke-gold-seam)"
                    strokeWidth="0.66"
                  />
                  <path
                    d="M6.8 0.4 L50 33.4 L93.2 0.4"
                    fill="none"
                    stroke="#D0B065"
                    strokeOpacity="0.42"
                    strokeWidth="0.3"
                  />
                </svg>
              </div>

              {/* Interior Face of Flap (Open View — Rich Royal Navy & Gold Diamond Liner) */}
              <div
                className="backface-hidden absolute inset-0"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #061A3E 0%, #032968 58%, #073B92 100%)',
                }}
              >
                <svg className="h-full w-full" aria-hidden="true">
                  <rect width="100%" height="100%" fill="url(#bespoke-liner-pattern)" />
                </svg>
                <svg
                  viewBox="0 0 100 39.2"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M0.6 0.4 L50 38.7 L99.4 0.4"
                    fill="none"
                    stroke="url(#bespoke-gold-seam)"
                    strokeWidth="0.54"
                    strokeOpacity="0.88"
                  />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Crisp single gold release ring anchored at flap apex (50%, 56%) */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[56%] z-[48] -translate-x-1/2 -translate-y-1/2"
              style={{
                scale: ringScale,
                opacity: ringOpacity,
              }}
            >
              <div className="h-[66px] w-[66px] rounded-full border border-[#F6EBD0]/85 sm:h-[80px] sm:w-[80px]" />
            </motion.div>
          )}

          {/* LAYER 5 (z-50): Tactile Champagne-Gold S & S Wax Medallion Seal */}
          <div className="absolute left-1/2 top-[56%] z-50 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              onClick={onOpen}
              disabled={!isIntro}
              aria-label="Open wedding invitation envelope"
              className={`flex h-[64px] w-[64px] items-center justify-center rounded-full border-[1.5px] border-[#FAF0D2]/90 transition-transform focus-visible:ring-2 focus-visible:ring-[#F6EBD0] sm:h-[78px] sm:w-[78px] ${
                isIntro
                  ? 'cursor-pointer seal-glow hover:scale-[1.04] active:scale-[0.96]'
                  : 'pointer-events-none'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #FFF8E2 0%, #E7CA7E 26%, #C59D46 60%, #8A671F 88%, #6B4E14 100%)',
                scale: sealScale,
                opacity: sealOpacity,
                y: sealY,
              }}
            >
              <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#6E5015]/55 bg-[#032C6E]/94 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] sm:h-[60px] sm:w-[60px]">
                <span className="gold-text font-script text-[19px] leading-none tracking-tight sm:text-[24px]">
                  {WEDDING_DATA.monogram.left}
                  <span className="mx-[1px] font-serif text-[11px] italic sm:text-[14px]">
                    &amp;
                  </span>
                  {WEDDING_DATA.monogram.right}
                </span>
              </span>
            </motion.button>
          </div>

          {/* Full-envelope accessible click hit area while resting in INTRO */}
          {isIntro && (
            <button
              type="button"
              onClick={onOpen}
              aria-label="Open Nikah Invitation"
              className="absolute inset-0 z-[45] cursor-pointer rounded-[6px] bg-transparent"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
