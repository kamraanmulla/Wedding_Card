import React from 'react';
import { motion } from 'framer-motion';

interface GeometricBackgroundProps {
  /** 1 during opening stage (shows architectural arch frame), 0 in calm reading view */
  stageOpacity?: number;
  reducedMotion?: boolean;
}

/**
 * Refined royal midnight blue (#032C6E) and deep navy (#06152E) backdrop
 * featuring an understated 8-pointed star Islamic geometric lattice and a
 * delicate pointed-arch architectural frame during the opening sequence.
 * Mounted once at the root so background lighting never flashes between scenes.
 */
export const GeometricBackground: React.FC<GeometricBackgroundProps> = ({
  stageOpacity = 1,
  reducedMotion = false,
}) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Royal Midnight Blue -> Deep Navy continuous ambient field */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 72% at 50% 38%, #07398A 0%, #032C6E 36%, #06152E 76%, #040E20 100%)',
        }}
      />

      {/* Soft champagne-gold architectural halo behind center focal area */}
      <motion.div
        className="absolute left-1/2 top-[44%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(208,176,101,0.16) 0%, rgba(208,176,101,0.05) 42%, transparent 72%)',
        }}
        animate={{
          opacity: stageOpacity > 0.5 ? 0.95 : 0.45,
          scale: stageOpacity > 0.5 ? 1 : 1.15,
        }}
        transition={{ duration: reducedMotion ? 0.1 : 1.0, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Subtle Islamic 8-pointed star (Rub el Hizb) geometric lattice */}
      <svg
        className={`absolute inset-0 h-full w-full ${
          stageOpacity > 0.5 && !reducedMotion ? 'lattice-ambient' : 'opacity-[0.09]'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="royal-islamic-star"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M48 4 L92 48 L48 92 L4 48 Z"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
            <rect
              x="22"
              y="22"
              width="52"
              height="52"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
            <rect
              x="22"
              y="22"
              width="52"
              height="52"
              transform="rotate(45 48 48)"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
            <polygon
              points="48,32 59,37 64,48 59,59 48,64 37,59 32,48 37,37"
              fill="none"
              stroke="#EDD89E"
              strokeWidth="0.45"
              strokeOpacity="0.42"
            />
            <circle cx="48" cy="48" r="1.3" fill="#D0B065" fillOpacity="0.55" />
            <circle cx="0" cy="0" r="4.5" fill="none" stroke="#D0B065" strokeWidth="0.45" strokeOpacity="0.38" />
            <circle cx="96" cy="0" r="4.5" fill="none" stroke="#D0B065" strokeWidth="0.45" strokeOpacity="0.38" />
            <circle cx="0" cy="96" r="4.5" fill="none" stroke="#D0B065" strokeWidth="0.45" strokeOpacity="0.38" />
            <circle cx="96" cy="96" r="4.5" fill="none" stroke="#D0B065" strokeWidth="0.45" strokeOpacity="0.38" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#royal-islamic-star)" />
      </svg>

      {/* Subtle cotton-paper surface grain */}
      <div className="paper-grain absolute inset-0 opacity-70" />

      {/* Outer cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 88% 82% at 50% 48%, transparent 44%, rgba(3, 10, 24, 0.72) 100%)',
        }}
      />

      {/* Opening architectural framing: double gold border + subtle Islamic arch + filigree corners */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: stageOpacity }}
        transition={{ duration: reducedMotion ? 0.1 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-3 rounded-[2px] border border-[#D0B065]/26 sm:inset-5 md:inset-7" />
        <div className="absolute inset-4 rounded-[2px] border border-[#D0B065]/12 sm:inset-6 md:inset-8" />

        {/* Subtle centered pointed Islamic arch outline */}
        <div className="absolute inset-0 flex items-center justify-center px-6 py-10 sm:py-12">
          <svg
            viewBox="0 0 420 620"
            className="h-full max-h-[88svh] w-auto max-w-[92vw] text-[#D0B065]"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M28 598 V210 C28 118 116 58 210 18 C304 58 392 118 392 210 V598"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.18"
            />
            <path
              d="M38 598 V214 C38 128 122 72 210 34 C298 72 382 128 382 214 V598"
              stroke="currentColor"
              strokeWidth="0.55"
              strokeOpacity="0.11"
            />
            <circle cx="210" cy="18" r="2.2" fill="currentColor" fillOpacity="0.3" />
          </svg>
        </div>

        <CornerOrnament className="left-3 top-3 sm:left-5 sm:top-5 md:left-7 md:top-7" />
        <CornerOrnament className="right-3 top-3 -scale-x-100 sm:right-5 sm:top-5 md:right-7 md:top-7" />
        <CornerOrnament className="bottom-3 left-3 -scale-y-100 sm:bottom-5 sm:left-5 md:bottom-7 md:left-7" />
        <CornerOrnament className="bottom-3 right-3 -scale-x-100 -scale-y-100 sm:bottom-5 sm:right-5 md:bottom-7 md:right-7" />
      </motion.div>
    </div>
  );
};

const CornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    className={`absolute h-9 w-9 text-[#D0B065]/58 sm:h-12 sm:w-12 md:h-14 md:w-14 ${className}`}
    fill="none"
  >
    <path d="M2 50 V14 Q2 2 14 2 H50" stroke="currentColor" strokeWidth="1.25" />
    <path d="M8 40 V16 Q8 8 16 8 H40" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
    <path
      d="M14 14 C14 24, 24 24, 28 18 C24 14, 18 14, 14 14 Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="0.65"
    />
    <circle cx="14" cy="14" r="2" fill="currentColor" />
    <circle cx="54" cy="2" r="1.4" fill="currentColor" fillOpacity="0.75" />
    <circle cx="2" cy="54" r="1.4" fill="currentColor" fillOpacity="0.75" />
  </svg>
);
