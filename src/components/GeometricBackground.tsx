import React from 'react';

interface GeometricBackgroundProps {
  variant?: 'stage' | 'page';
}

/**
 * Refined Islamic 8-pointed star (Rub el Hizb) & arabesque lattice backdrop
 * paired with subtle royal midnight blue depth lighting and corner filigree.
 */
export const GeometricBackground: React.FC<GeometricBackgroundProps> = ({
  variant = 'stage',
}) => {
  const isStage = variant === 'stage';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Rich Royal Midnight Blue gradient canvas */}
      <div
        className="absolute inset-0"
        style={{
          background: isStage
            ? 'radial-gradient(ellipse 85% 65% at 50% 42%, #07388A 0%, #032C6E 40%, #021B46 72%, #010F26 100%)'
            : 'radial-gradient(ellipse 100% 55% at 50% 0%, #063580 0%, #032C6E 36%, #02193F 72%, #010F26 100%)',
        }}
      />

      {/* Warm subtle champagne spotlight behind center focal area */}
      <div
        className="absolute left-1/2 top-[42%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(208,176,101,0.13) 0%, rgba(208,176,101,0.04) 44%, transparent 72%)',
        }}
      />

      {/* Subtle Islamic geometric lattice (SVG tile pattern) */}
      <svg
        className={`absolute inset-0 h-full w-full ${isStage ? 'lattice-ambient' : 'opacity-[0.11]'}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`islamic-star-${variant}`}
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer diamond frame */}
            <path
              d="M48 4 L92 48 L48 92 L4 48 Z"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.65"
              strokeOpacity="0.65"
            />
            {/* Upright square */}
            <rect
              x="22"
              y="22"
              width="52"
              height="52"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.55"
              strokeOpacity="0.5"
            />
            {/* Rotated square forming 8-pointed star */}
            <rect
              x="22"
              y="22"
              width="52"
              height="52"
              transform="rotate(45 48 48)"
              fill="none"
              stroke="#D0B065"
              strokeWidth="0.55"
              strokeOpacity="0.5"
            />
            {/* Inner delicate octagon */}
            <polygon
              points="48,32 59,37 64,48 59,59 48,64 37,59 32,48 37,37"
              fill="none"
              stroke="#EDD89E"
              strokeWidth="0.5"
              strokeOpacity="0.45"
            />
            {/* Center dot */}
            <circle cx="48" cy="48" r="1.4" fill="#D0B065" fillOpacity="0.55" />
            {/* Corner connectors */}
            <circle cx="0" cy="0" r="5" fill="none" stroke="#D0B065" strokeWidth="0.5" strokeOpacity="0.4" />
            <circle cx="96" cy="0" r="5" fill="none" stroke="#D0B065" strokeWidth="0.5" strokeOpacity="0.4" />
            <circle cx="0" cy="96" r="5" fill="none" stroke="#D0B065" strokeWidth="0.5" strokeOpacity="0.4" />
            <circle cx="96" cy="96" r="5" fill="none" stroke="#D0B065" strokeWidth="0.5" strokeOpacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#islamic-star-${variant})`} />
      </svg>

      {/* Fine cotton-paper texture overlay */}
      <div className="paper-grain absolute inset-0 opacity-75" />

      {/* Outer edge vignette for cinematic framing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 45%, rgba(1, 12, 30, 0.72) 100%)',
        }}
      />

      {/* Double champagne-gold ornamental border frame (stage view) */}
      {isStage && (
        <>
          <div className="absolute inset-3 rounded-[2px] border border-[#D0B065]/30 sm:inset-5 md:inset-7" />
          <div className="absolute inset-4 rounded-[2px] border border-[#D0B065]/15 sm:inset-6 md:inset-8" />

          {/* Corner filigree ornaments */}
          <CornerOrnament className="left-3 top-3 sm:left-5 sm:top-5 md:left-7 md:top-7" />
          <CornerOrnament className="right-3 top-3 -scale-x-100 sm:right-5 sm:top-5 md:right-7 md:top-7" />
          <CornerOrnament className="bottom-3 left-3 -scale-y-100 sm:bottom-5 sm:left-5 md:bottom-7 md:left-7" />
          <CornerOrnament className="bottom-3 right-3 -scale-x-100 -scale-y-100 sm:bottom-5 sm:right-5 md:bottom-7 md:right-7" />
        </>
      )}
    </div>
  );
};

const CornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    className={`absolute h-10 w-10 text-[#D0B065]/65 sm:h-14 sm:w-14 md:h-16 md:w-16 ${className}`}
    fill="none"
  >
    <path d="M2 52 V14 Q2 2 14 2 H52" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8 42 V16 Q8 8 16 8 H42" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
    <path
      d="M14 14 C14 24, 24 24, 28 18 C24 14, 18 14, 14 14 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="0.7"
    />
    <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    <circle cx="56" cy="2" r="1.5" fill="currentColor" fillOpacity="0.8" />
    <circle cx="2" cy="56" r="1.5" fill="currentColor" fillOpacity="0.8" />
  </svg>
);
