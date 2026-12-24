export type InvitationPhase =
  | 'INTRO'
  | 'ENVELOPE_PRESENTATION'
  | 'SEAL_TRANSITION'
  | 'FLAP_OPENING'
  | 'INVITATION_EMERGING'
  | 'INVITATION_REVEAL'
  | 'FINAL_PRESENTATION';

export interface CardHandoffRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Single source of truth for the physical luxury stationery motion language.
 * Weighted paper physics, calm studio lighting, zero flashy bounce.
 */
export const MOTION_EASE = {
  /** Weighted luxury settle — crisp departure, long poised landing */
  royal: [0.22, 1, 0.36, 1] as const,
  /** Realistic heavy-stock paper hinge curve for the envelope flap */
  hinge: [0.4, 0.04, 0.22, 1] as const,
  /** Calm cinematic camera push */
  camera: [0.32, 0.08, 0.22, 1] as const,
  /** Cotton card sliding smoothly upward out of a folded pocket */
  glide: [0.2, 0.86, 0.26, 1] as const,
} as const;

export const TIMELINE_DURATION = {
  /** Envelope settles into focus and intro header clears */
  envelopePresentation: 0.56,
  /** Ornamental wax medallion lifts and releases cleanly */
  sealTransition: 0.52,
  /** Top-hinged flap swings smoothly from 0deg -> 180deg */
  flapOpening: 1.05,
  /** Poised breath after flap finishes opening before the card glides out */
  postFlapBreathMs: 180,
  /** Card slides upward out of the pocket and clears the envelope mouth */
  invitationEmerging: 1.28,
  /** Brief poised pause once card stands clear above the envelope */
  postEmergeBreathMs: 160,
  /** Unbroken FLIP glide into final hero gilded frame */
  invitationReveal: 0.94,
  /** Empty envelope glides calmly down and away beneath the revealed card */
  envelopeExit: 0.64,
} as const;

export function isSequenceActive(phase: InvitationPhase): boolean {
  return (
    phase === 'ENVELOPE_PRESENTATION' ||
    phase === 'SEAL_TRANSITION' ||
    phase === 'FLAP_OPENING' ||
    phase === 'INVITATION_EMERGING' ||
    phase === 'INVITATION_REVEAL'
  );
}

export function isRevealMounted(phase: InvitationPhase): boolean {
  return phase === 'INVITATION_REVEAL' || phase === 'FINAL_PRESENTATION';
}
