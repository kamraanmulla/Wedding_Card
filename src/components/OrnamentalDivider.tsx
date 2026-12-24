import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
}

/**
 * Refined gold geometric rule with a centered 8-pointed diamond rosette
 * echoing the original invitation's classical border language.
 */
export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = '',
}) => (
  <div
    className={`flex w-full items-center justify-center gap-3 ${className}`}
    aria-hidden="true"
  >
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D0B065]/60 to-[#D0B065]/85" />
    <svg viewBox="0 0 36 16" className="h-4 w-9 shrink-0 text-[#D0B065]" fill="none">
      <path d="M1 8 H9 M27 8 H35" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.7" />
      <rect
        x="13"
        y="3"
        width="10"
        height="10"
        transform="rotate(45 18 8)"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="18" cy="8" r="2" fill="currentColor" />
      <circle cx="10.5" cy="8" r="1" fill="currentColor" fillOpacity="0.7" />
      <circle cx="25.5" cy="8" r="1" fill="currentColor" fillOpacity="0.7" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D0B065]/60 to-[#D0B065]/85" />
  </div>
);
