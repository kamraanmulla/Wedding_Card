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
  onOpen: () => void;
  reducedMotion: boolean;
}

/**
 * Physical 3D layered luxury royal midnight blue envelope with champagne-gold
 * inner liner, beveled triangular flaps, embossed S & S gold medallion seal,
 * and an unfolding royal folio containing the original Card.jpeg.
 */
export const InvitationEnvelope: React.FC<InvitationEnvelopeProps> = ({
  phase,
  onOpen,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Subtle pointer-reactive 3D tilt while idle
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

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
      className="envelope-stage relative mx-auto flex w-full max-w-[440px] items-center justify-center px-3 py-6 sm:px-0"
    >
      {/* Grounded contact shadow beneath the envelope */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-1/2 h-10 w-[82%] -translate-x-1/2 rounded-full blur-2xl"
        style={{ background: 'rgba(0, 8, 22, 0.85)' }}
        animate={{
          scale: isUnfolding ? 0.82 : isEmerging ? 1.06 : 1,
          opacity: isUnfolding ? 0.25 : 0.9,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Tiltable 3D Envelope Assembly */}
      <motion.div
        className="preserve-3d relative w-full aspect-[10/7]"
        style={
          isIdle && !reducedMotion
            ? { rotateX: tiltRotateX, rotateY: tiltRotateY }
            : undefined
        }
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
        animate={{
          opacity: isUnfolding ? 0 : 1,
          y: isUnfolding ? 120 : isEmerging ? 52 : 0,
          scale: isUnfolding ? 0.86 : isEmerging ? 0.96 : 1,
          rotateX: !isIdle && !reducedMotion ? 4 : 0,
        }}
        transition={{
          duration: isUnfolding ? 0.85 : 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* LAYER 1: Envelope Back Panel + Patterned Gold Interior Liner */}
        <div
          className="absolute inset-0 z-10 overflow-hidden rounded-[6px] border border-[#D0B065]/45 shadow-[0_32px_70px_rgba(0,8,22,0.72)]"
          style={{
            background:
              'linear-gradient(160deg, #062F74 0%, #03245C 52%, #02183E 100%)',
          }}
        >
          {/* Decorative gold geometric liner visible once flap opens */}
          <svg
            className="h-full w-full opacity-[0.28]"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="liner-diamond"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M14 2 L26 14 L14 26 L2 14 Z"
                  fill="none"
                  stroke="#EDD89E"
                  strokeWidth="0.6"
                />
                <circle cx="14" cy="14" r="1.4" fill="#D0B065" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#liner-diamond)" />
          </svg>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 50% 25%, rgba(208,176,101,0.16), transparent 70%)',
            }}
          />
        </div>

        {/* LAYER 2: Emerging Royal Invitation Card (masked to pocket bottom) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[6%] top-[-115%] z-20 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="preserve-3d absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2 origin-bottom"
            style={{ aspectRatio: '1051 / 1600' }}
            initial={{ y: '4%', scale: 0.5, opacity: 1 }}
            animate={
              isUnfolding
                ? { y: '-22%', scale: 0.88, opacity: 1 }
                : isEmerging
                  ? { y: '-18%', scale: 0.72, opacity: 1 }
                  : { y: '4%', scale: 0.5, opacity: 1 }
            }
            transition={{
              duration: isUnfolding ? 0.85 : isEmerging ? 1.0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className={`relative h-full w-full overflow-hidden rounded-[4px] border border-[#D0B065]/75 bg-[#032C6E] shadow-[0_24px_55px_rgba(0,10,28,0.65)] ${
                isEmerging ? 'foil-sheen foil-sheen-active' : ''
              }`}
            >
              <img
                src={WEDDING_DATA.assets.originalCard}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
          </motion.div>
        </div>

        {/* LAYER 3: Envelope Front Pocket (Side & Bottom Triangular Flaps) */}
        <div
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[6px]"
          aria-hidden="true"
        >
          {/* Left side flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 54% 52%, 0 100%)',
              background:
                'linear-gradient(115deg, #063580 0%, #032B6B 58%, #021E4F 100%)',
              boxShadow: 'inset -1px 0 0 rgba(208,176,101,0.35)',
            }}
          />
          {/* Right side flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0, 46% 52%, 100% 100%)',
              background:
                'linear-gradient(245deg, #063580 0%, #032A69 58%, #021D4B 100%)',
              boxShadow: 'inset 1px 0 0 rgba(208,176,101,0.35)',
            }}
          />
          {/* Bottom flap overlapping the center seam */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
              background:
                'linear-gradient(180deg, #073B8F 0%, #032C6E 32%, #022053 100%)',
              filter: 'drop-shadow(0 -6px 14px rgba(0, 10, 28, 0.42))',
            }}
          />
          {/* Delicate gold foil piping along pocket seams */}
          <svg
            viewBox="0 0 100 70"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M0 0 L50 38 L100 0"
              fill="none"
              stroke="url(#pocket-gold-line)"
              strokeWidth="0.32"
              strokeOpacity="0.65"
            />
            <path
              d="M0 70 L50 29.4 L100 70"
              fill="none"
              stroke="url(#pocket-gold-line)"
              strokeWidth="0.45"
              strokeOpacity="0.72"
            />
            <defs>
              <linearGradient id="pocket-gold-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8E6E28" />
                <stop offset="50%" stopColor="#F2E1B3" />
                <stop offset="100%" stopColor="#8E6E28" />
              </linearGradient>
            </defs>
          </svg>

          {/* Subtle champagne-gold edge bevel */}
          <div className="absolute inset-0 rounded-[6px] ring-1 ring-inset ring-[#D0B065]/40" />

          {/* Lower front engraved subtle address line */}
          <div className="absolute bottom-[11%] left-1/2 -translate-x-1/2 text-center">
            <p className="font-display text-[9px] tracking-[0.34em] text-[#E6CB88]/75 uppercase sm:text-[10px]">
              Nikah Invitation
            </p>
            <p className="mt-0.5 font-serif text-[11px] italic tracking-[0.06em] text-[#FAF6EE]/65 sm:text-xs">
              16th January 2027
            </p>
          </div>
        </div>

        {/* LAYER 4: 3D Top Triangular Flap */}
        <motion.div
          className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top"
          style={{
            zIndex: isFlapOpen ? 12 : 40,
            transformOrigin: 'top center',
          }}
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isFlapOpen ? 176 : 0 }}
          transition={{
            duration: reducedMotion ? 0.01 : 0.95,
            ease: [0.32, 0.72, 0.24, 1],
          }}
        >
          {/* Exterior Face of Flap (Royal Navy with Gold Trim) */}
          <div
            className="backface-hidden absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(180deg, #09429B 0%, #042E73 48%, #022052 100%)',
              filter: 'drop-shadow(0 10px 18px rgba(0, 10, 26, 0.55))',
            }}
          >
            {/* Outer gold V-border on flap */}
            <svg
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M1 0.5 L50 38.8 L99 0.5"
                fill="none"
                stroke="url(#flap-gold)"
                strokeWidth="0.6"
              />
              <path
                d="M7 0.5 L50 33.8 L93 0.5"
                fill="none"
                stroke="#D0B065"
                strokeOpacity="0.35"
                strokeWidth="0.3"
              />
              <defs>
                <linearGradient id="flap-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9E7B2E" />
                  <stop offset="35%" stopColor="#E6CB88" />
                  <stop offset="50%" stopColor="#FAF0D2" />
                  <stop offset="65%" stopColor="#E6CB88" />
                  <stop offset="100%" stopColor="#9E7B2E" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Interior Face of Flap (Visible when opened) */}
          <div
            className="backface-hidden absolute inset-0"
            style={{
              transform: 'rotateX(180deg)',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(180deg, #021B46 0%, #05317A 58%, #073D94 100%)',
            }}
          >
            <svg
              className="h-full w-full opacity-[0.34]"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect width="100%" height="100%" fill="url(#liner-diamond)" />
            </svg>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#D0B065]/18 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* LAYER 5: Interactive Champagne-Gold S & S Wax Medallion Seal */}
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={!isIdle}
          aria-label="Break seal and open wedding invitation"
          className={`absolute left-1/2 top-[53%] z-50 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF0D2]/85 transition-transform focus-visible:ring-2 focus-visible:ring-[#F6EBD0] sm:h-[84px] sm:w-[84px] ${
            isIdle ? 'cursor-pointer seal-glow hover:scale-105 active:scale-95' : 'pointer-events-none'
          }`}
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #FAF0D2 0%, #E4C678 24%, #C59D46 58%, #89661E 86%, #6B4E14 100%)',
          }}
          animate={
            isUnsealing || isFlapOpen
              ? { scale: 1.25, opacity: 0, y: -10 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Scalloped inner ring */}
          <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#6E5015]/55 bg-[#032C6E]/90 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55)] sm:h-[66px] sm:w-[66px]">
            <span className="flex flex-col items-center leading-none">
              <span className="gold-text font-script text-[22px] leading-none tracking-tight sm:text-[26px]">
                {WEDDING_DATA.monogram.left}
                <span className="mx-[1px] font-serif text-[13px] italic sm:text-[15px]">
                  &amp;
                </span>
                {WEDDING_DATA.monogram.right}
              </span>
            </span>
          </span>
        </motion.button>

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
  );
};
