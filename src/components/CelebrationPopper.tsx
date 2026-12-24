import React, { useEffect, useRef } from 'react';

interface CelebrationPopperProps {
  /** Incremented once by the centralized timeline when the flap completes & card emerges */
  triggerKey: number;
  reducedMotion: boolean;
}

interface FoilPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  color: string;
  shape: 'rect' | 'ribbon' | 'diamond';
  gravity: number;
  drag: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  life: number;
  maxLife: number;
}

const CHAMPAGNE_PALETTE = [
  '#FFF8E4', // Luminous pearl ivory
  '#F8F3E8', // Warm ivory
  '#F6EBD0', // Soft champagne
  '#EDD89E', // Light champagne gold
  '#DFC37C', // Satin gold
  '#D0B065', // Signature antique gold
  '#C49B3E', // Burnished gold
];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Refined, controlled champagne-gold & ivory party-popper celebration effect.
 * Fires once symmetrically from both outer flanks of the envelope at the exact
 * moment the flap finishes opening and the invitation begins to emerge —
 * framing the presentation gracefully without obscuring the card or text.
 */
export const CelebrationPopper: React.FC<CelebrationPopperProps> = ({
  triggerKey,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const piecesRef = useRef<FoilPiece[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear cleanly when idle, reset on replay/skip, or when reduced motion is enabled
    if (triggerKey === 0 || reducedMotion) {
      piecesRef.current = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnFlank = (
      originX: number,
      originY: number,
      baseAngleDeg: number,
      spreadDeg: number,
      count: number,
      speedMin: number,
      speedMax: number,
    ) => {
      for (let i = 0; i < count; i++) {
        const angleRad =
          ((baseAngleDeg + rand(-spreadDeg / 2, spreadDeg / 2)) * Math.PI) / 180;
        const speed = rand(speedMin, speedMax);
        const roll = Math.random();
        const shape: FoilPiece['shape'] =
          roll < 0.45 ? 'rect' : roll < 0.78 ? 'ribbon' : 'diamond';

        const width =
          shape === 'ribbon' ? rand(2.5, 4) : shape === 'diamond' ? rand(5, 7.5) : rand(4.5, 8);
        const height =
          shape === 'ribbon' ? rand(11, 17) : shape === 'diamond' ? width : rand(3.2, 5.2);

        piecesRef.current.push({
          x: originX + rand(-8, 8),
          y: originY + rand(-6, 6),
          vx: Math.cos(angleRad) * speed,
          vy: Math.sin(angleRad) * speed,
          width,
          height,
          rotation: rand(0, Math.PI * 2),
          rotationSpeed: rand(-0.1, 0.1),
          tilt: rand(0, Math.PI * 2),
          tiltSpeed: rand(0.06, 0.15),
          color: CHAMPAGNE_PALETTE[Math.floor(Math.random() * CHAMPAGNE_PALETTE.length)],
          shape,
          gravity: rand(0.14, 0.22),
          drag: rand(0.976, 0.986),
          swayAmp: rand(0.35, 0.95),
          swayFreq: rand(0.032, 0.06),
          swayPhase: rand(0, Math.PI * 2),
          life: 0,
          maxLife: rand(120, 185),
        });
      }
    };

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 640;

    // Symmetrical popper origins flanking the envelope body without blocking card text
    const leftX = isMobile ? vw * 0.08 : Math.max(vw * 0.5 - 245, vw * 0.16);
    const rightX = isMobile ? vw * 0.92 : Math.min(vw * 0.5 + 245, vw * 0.84);
    const originY = vh * 0.5;

    const countPerSide = isMobile ? 22 : 34;
    const speedMin = isMobile ? 6.5 : 8.5;
    const speedMax = isMobile ? 12 : 16.5;

    // Left pops upward & subtly outward-left/soft-arc; Right mirrors symmetrically
    spawnFlank(leftX, originY, -108, 42, countPerSide, speedMin, speedMax);
    spawnFlank(rightX, originY, -72, 42, countPerSide, speedMin, speedMax);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const remaining: FoilPiece[] = [];
      for (const p of piecesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife || p.y > h + 30) continue;

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(p.life * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(1, progress / 0.08);
        const fadeOut = progress > 0.58 ? Math.max(0, 1 - (progress - 0.58) / 0.42) : 1;
        const tumble = Math.cos(p.tilt);

        // Subtle metallic highlight as foil catches the light while tumbling
        const shimmer = 0.72 + 0.28 * Math.abs(tumble);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.max(0.2, Math.abs(tumble)));
        ctx.globalAlpha = fadeIn * fadeOut * shimmer * 0.9;
        ctx.fillStyle = p.color;

        if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.height / 2);
          ctx.lineTo(p.width / 2, 0);
          ctx.lineTo(0, p.height / 2);
          ctx.lineTo(-p.width / 2, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        }

        ctx.restore();
        remaining.push(p);
      }

      piecesRef.current = remaining;
      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, w, h);
        rafRef.current = null;
      }
    };

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [triggerKey, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] h-full w-full"
    />
  );
};
