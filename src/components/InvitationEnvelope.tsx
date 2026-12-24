import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';

export type EnvelopePhase =
  | 'idle'
  | 'unsealing'
  | 'opening-flap'
  | 'emerging'
  | 'unfolding'
  | 'revealed';

interface InvitationEnvelopeProps {
  phase: EnvelopePhase;
  flapBehind: boolean;
  onOpen: () => void;
  reducedMotion: boolean;
}

/**
 * Precision-layered 3D royal midnight blue envelope.
 *
 * CRITICAL 3D FIX:
 * - Outer envelope uses FLAT CSS stacking (NO shared preserve-3d on parent!),
 *   so strict CSS z-index ALWAYS wins in Chrome, Safari, Edge, and Firefox:
 *     z-5 / z-40 : Top flap (isolated perspective; flips from z-40 to z-5 at 90° midpoint)
 *     z-10       : Back panel + patterned gold liner (NEVER slices across card)
 *     z-20       : Emerging Card.jpeg (ALWAYS 100% in front of back panel & opened flap,
 *                  NO negative rotateX that pushes top half behind z=0!)
 *     z-30       : Front pocket (left & right flaps underneath, bottom flap cleanly on top
 *                  so NO crossed diamond notch ever appears in the center!)
 *     z-50       : Champagne-gold S & S medallion seal anchored at exact flap apex (50%, 56%)
 */
export const InvitationEnvelope: React.FC<InvitationEnvelopeProps> = ({
  phase,
  flapBehind,
  onOpen,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Subtle pointer-reactive tilt strictly while idle
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const isIdle = phase === 'idle';
  const isUnsealing = phase === 'unsealing';
  const isFlapOpen =
    phase === 'opening-flap' || phase === 'emerging' || phase === 'unfolding';
  const isEmerging = phase === 'emerging' || phase === 'unfolding';
  const isUnfolding = phase === 'unfolding';

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isIdle || reducedMotion || e.pointerType !== 'mouse') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[420px] items-center justify-center px-2 py-6 sm:px-0"
      style={{ perspective: '1600px' }}
    >
      {/* Warm golden glow bloom behind the opened envelope */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] h-[360px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(246,235,208,0.42) 0%, rgba(208,176,101,0.2) 40%, transparent 72%)',
        }}
        initial={{ opacity: 0, scale: 0.65 }}
        animate={{
          opacity: isUnfolding ? 0.85 : isEmerging ? 0.72 : isFlapOpen ? 0.45 : 0,
          scale: isUnfolding ? 1.25 : isEmerging ? 1.1 : isFlapOpen ? 0.9 : 0.65,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Grounded symmetrical contact shadow beneath envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1/2 flex w-[84%] -translate-x-1/2 justify-center"
      >
        <motion.div
          className={`h-9 w-full rounded-full blur-2xl ${
            isIdle && !reducedMotion ? 'shadow-breathe' : ''
          }`}
          style={{ background: 'rgba(0, 6, 20, 0.88)' }}
          animate={{
            scale: isUnfolding ? 0.68 : isEmerging ? 1.04 : 1,
            opacity: isUnfolding ? 0.12 : isEmerging ? 0.8 : 0.9,
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Idle gentle floating wrapper */}
      <div className={`relative w-full ${isIdle && !reducedMotion ? 'envelope-float' : ''}`}>
        {/* Flat-stacked Envelope Container — strict z-index isolation! */}
        <motion.div
          className="relative isolate mx-auto w-full aspect-[10/7]"
          style={
            isIdle && !reducedMotion
              ? { rotateX: tiltRotateX, rotateY: tiltRotateY }
              : undefined
          }
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 24, scale: 0.94 }
          }
          animate={{
            opacity: isUnfolding ? 0.15 : 1,
            y: isUnfolding ? 112 : isEmerging ? 68 : isFlapOpen ? 34 : 0,
            scale: isUnfolding ? 0.88 : isEmerging ? 0.96 : 1,
          }}
          transition={{
            duration: isUnfolding ? 0.82 : isEmerging ? 0.88 : isFlapOpen ? 0.65 : 0.85,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {/* Shared SVG pattern definition for rich navy & gold diamond liner */}
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <pattern
                id="royal-liner-pattern"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M12 2 L22 12 L12 22 L2 12 Z"
                  fill="none"
                  stroke="#D0B065"
                  strokeWidth="0.65"
                  strokeOpacity="0.45"
                />
                <circle cx="12" cy="12" r="1.2" fill="#E8CF8E" fillOpacity="0.55" />
              </pattern>
              <linearGradient id="env-gold-seam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9B792D" />
                <stop offset="50%" stopColor="#F6EBD0" />
                <stop offset="100%" stopColor="#9B792D" />
              </linearGradient>
            </defs>
          </svg>

          {/* LAYER 1 (z-10): Back Panel & Rich Gold Diamond Interior Liner */}
          <div
            className="absolute inset-0 z-10 overflow-hidden rounded-[6px] shadow-[0_34px_76px_rgba(0,6,20,0.78)]"
            style={{
              background:
                'linear-gradient(160deg, #052D74 0%, #032158 55%, #02163B 100%)',
            }}
          >
            <svg className="h-full w-full" aria-hidden="true">
              <rect width="100%" height="100%" fill="url(#royal-liner-pattern)" />
            </svg>
            {/* Subtle warm golden ambient liner wash */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 65% at 50% 25%, rgba(232,207,142,0.22), transparent 72%)',
              }}
              animate={{ opacity: isFlapOpen ? 1 : 0.25 }}
              transition={{ duration: 0.6 }}
            />
            {/* Soft dark pocket throat shadow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[36%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(1,10,28,0.34) 0%, transparent 100%)',
              }}
            />
            {/* Clean outer border ONLY around left, right, bottom (no top line!) */}
            <div className="pointer-events-none absolute inset-0 rounded-[6px] border-x border-b border-[#D0B065]/45" />
          </div>

          {/* LAYER 2 (z-20): Emerging Original Card — ALWAYS flat in front of z-10 & z-5!
              Strictly NO rotateX here so Chromium NEVER clips top half behind z=0 plane! */}
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-[3%]"
            style={{ clipPath: 'inset(-260% -60% 3% -60%)' }}
            aria-hidden="true"
          >
            <motion.div
              className="w-[74%] origin-bottom"
              style={{ aspectRatio: '1051 / 1600' }}
              initial={{ y: '6%', scale: 0.5, opacity: 1 }}
              animate={
                isUnfolding
                  ? { y: '-22%', scale: 0.96, opacity: 1 }
                  : isEmerging
                    ? { y: '-14%', scale: 0.78, opacity: 1 }
                    : isFlapOpen
                      ? { y: '-4%', scale: 0.56, opacity: 1 }
                      : { y: '6%', scale: 0.5, opacity: 1 }
              }
              transition={{
                duration: isUnfolding
                  ? 0.85
                  : isEmerging
                    ? 0.92
                    : isFlapOpen
                      ? 0.6
                      : 0.35,
                delay: isFlapOpen && !isEmerging ? 0.3 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div
                className={`relative h-full w-full overflow-hidden rounded-[6px] border-2 border-[#E8CF8E]/90 bg-[#032C6E] shadow-[0_28px_68px_rgba(0,6,22,0.78),0_0_28px_rgba(208,176,101,0.28)] ${
                  isEmerging ? 'foil-sheen foil-sheen-active' : ''
                }`}
              >
                <img
                  src={WEDDING_DATA.assets.originalCard}
                  alt=""
                  className="block h-full w-full object-contain"
                />
              </div>
            </motion.div>
          </div>

          {/* LAYER 3 (z-30): Envelope Front Pocket — Clean Overlapping Paper Flaps!
              Bottom flap covers side flaps cleanly with ZERO crossed gold diamond notch. */}
          <div
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[6px]"
            aria-hidden="true"
          >
            {/* 3a. Left side flap */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                background:
                  'linear-gradient(122deg, #07398C 0%, #032B6B 58%, #021E4F 100%)',
              }}
            />
            {/* 3b. Right side flap */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
                background:
                  'linear-gradient(238deg, #07398C 0%, #032A69 58%, #021D4B 100%)',
              }}
            />

            {/* Subtle top-edge fold lines ONLY on upper exposed side-flap edges */}
            <svg
              viewBox="0 0 100 70"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M0 0 L50 36.4 L100 0"
                fill="none"
                stroke="#D0B065"
                strokeWidth="0.32"
                strokeOpacity="0.45"
              />
            </svg>

            {/* 3c. Bottom triangular flap (solidly on TOP of side flaps -> clean fold!) */}
            <div
              className="absolute inset-0"
              style={{
                filter: 'drop-shadow(0 -5px 12px rgba(0, 8, 24, 0.42))',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                  background:
                    'linear-gradient(180deg, #083E96 0%, #032C6E 32%, #021E4F 100%)',
                }}
              />
              {/* Single razor-sharp gold V-seam strictly along the bottom flap's top edges */}
              <svg
                viewBox="0 0 100 70"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M0 70 L50 31.5 L100 70"
                  fill="none"
                  stroke="url(#env-gold-seam)"
                  strokeWidth="0.52"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>

            {/* Clean outer gold hairline around left, right, bottom of pocket */}
            <div className="absolute inset-0 rounded-[6px] border-x border-b border-[#D0B065]/45" />

            {/* Centered front engraved label */}
            <div className="absolute inset-x-0 bottom-[10.5%] flex flex-col items-center justify-center text-center">
              <p className="font-display text-[9px] tracking-[0.36em] text-[#EDD89E]/85 uppercase sm:text-[10px]">
                Nikah Invitation
              </p>
              <p className="mt-0.5 font-serif text-[11px] italic tracking-[0.06em] text-[#FAF6EE]/75 sm:text-xs">
                16th January 2027
              </p>
            </div>
          </div>

          {/* LAYER 4 (z-40 closed -> z-5 once past 90° open):
              Isolated 3D perspective strictly on THIS flap wrapper so it flips
              cleanly behind the back panel (z-10) and rising card (z-20)! */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
            style={{
              zIndex: flapBehind ? 5 : 40,
              perspective: '1400px',
            }}
          >
            <motion.div
              className="preserve-3d relative h-full w-full origin-top"
              style={{ transformOrigin: 'top center' }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isFlapOpen ? 180 : 0 }}
              transition={{
                duration: reducedMotion ? 0.01 : 0.85,
                ease: [0.36, 0.08, 0.22, 1],
              }}
            >
              {/* Exterior Face of Flap (Closed View) */}
              <div
                className="backface-hidden absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #0945A0 0%, #042F75 48%, #022052 100%)',
                  filter: 'drop-shadow(0 10px 20px rgba(0, 8, 24, 0.55))',
                }}
              >
                <svg
                  viewBox="0 0 100 39.2"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <path
                    d="M0.5 0.4 L50 38.7 L99.5 0.4"
                    fill="none"
                    stroke="url(#env-gold-seam)"
                    strokeWidth="0.65"
                  />
                  <path
                    d="M6.5 0.4 L50 33.8 L93.5 0.4"
                    fill="none"
                    stroke="#D0B065"
                    strokeOpacity="0.42"
                    strokeWidth="0.32"
                  />
                </svg>
              </div>

              {/* Interior Face of Flap (Open View — Rich Royal Navy & Crisp Gold Diamond Liner) */}
              <div
                className="backface-hidden absolute inset-0"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #021C4D 0%, #042D74 58%, #063A92 100%)',
                }}
              >
                <svg className="h-full w-full" aria-hidden="true">
                  <rect width="100%" height="100%" fill="url(#royal-liner-pattern)" />
                </svg>
                <svg
                  viewBox="0 0 100 39.2"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M0.6 0.4 L50 38.7 L99.4 0.4"
                    fill="none"
                    stroke="url(#env-gold-seam)"
                    strokeWidth="0.55"
                    strokeOpacity="0.85"
                  />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Expanding golden release ripple anchored dead-center at flap apex (50%, 56%) */}
          {(isUnsealing || isFlapOpen) && !reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[56%] z-[48] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="seal-ripple-ring h-[76px] w-[76px] rounded-full border-2 border-[#FAF0D2]/85 shadow-[0_0_24px_rgba(246,235,208,0.55)] sm:h-[86px] sm:w-[86px]" />
            </div>
          )}

          {/* LAYER 5 (z-50): Interactive Champagne-Gold S & S Wax Medallion Seal */}
          <div className="absolute left-1/2 top-[56%] z-50 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              onClick={onOpen}
              disabled={!isIdle}
              aria-label="Break seal and open wedding invitation"
              className={`flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-[#FAF0D2]/90 transition-transform focus-visible:ring-2 focus-visible:ring-[#F6EBD0] sm:h-[84px] sm:w-[84px] ${
                isIdle
                  ? 'cursor-pointer seal-glow hover:scale-105 active:scale-95'
                  : 'pointer-events-none'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #FFF7DF 0%, #E6C97D 24%, #C59D46 58%, #89661E 86%, #6B4E14 100%)',
              }}
              animate={
                isUnsealing || isFlapOpen
                  ? { scale: [1, 1.12, 1.28], opacity: [1, 1, 0], y: -10, rotateZ: -6 }
                  : { scale: 1, opacity: 1, y: 0, rotateZ: 0 }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[#6E5015]/55 bg-[#032C6E]/92 shadow-[inset_0_2px_6px_rgba(0,0,0,0.58)] sm:h-[66px] sm:w-[66px]">
                <span className="gold-text font-script text-[22px] leading-none tracking-tight sm:text-[26px]">
                  {WEDDING_DATA.monogram.left}
                  <span className="mx-[1px] font-serif text-[13px] italic sm:text-[15px]">
                    &amp;
                  </span>
                  {WEDDING_DATA.monogram.right}
                </span>
              </span>
            </motion.button>
          </div>

          {/* Accessible transparent click surface across envelope while idle */}
          {isIdle && (
            <button
              type="button"
              onClick={onOpen}
              aria-label="Open Nikah Invitation"
              className="absolute inset-0 z-[45] cursor-pointer rounded-[6px] bg-transparent"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};
